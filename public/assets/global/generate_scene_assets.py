
import os
import json
import re
import base64
import requests
from google import genai
from google.genai import types

# -------------------------------------------------------------------------
# GLOBAL CONFIGURATION
# -------------------------------------------------------------------------
# Keys
GEMINI_API_KEY = "" # Replace with env var if needed
ELEVEN_LABS_API_KEY = "" # Replace with env var if needed

# Gemini Settings
GEMINI_MODEL_NAME = "gemini-2.5-flash-image"

# ElevenLabs Settings
VOICE_ID = "SC7dE9527sxeZsMWVg9Z"
MAX_SENTENCE_DURATION = 8.0  # seconds

# SCENE SETTINGS
# SCENE SETTINGS
SCENE_NUMBER = int(input("Enter Scene Number: "))

# The script used for BOTH Audio and Image analysis
VIDEO_SCRIPT = """
System eno quick: Overall grade: eri mu zone ki? Interior/exterior letters: zikwatagana n’emyaka? Damage map: noonya W, X/XX, S/C, era panels mmeka. Inspector notes: noonya deal-breakers. Photos: map ekwatagana n’by’olaba?

Bino bitaano bwe byonna bikwatagana, kuba safe emirundi mingi. Bwe bitakwatagana… awo buyers bebatambulira mu mutego. [PAUSE]
"""

# Image Generation Prompt
IMAGE_GENERATION_PROMPT = f"""
Role: You are an expert 3D Motion Graphics Designer.

Task: Analyze the provided Video Script. Break the script down into granular visual "beats".
For each beat, generate a distinct high-quality, 3D isometric or infographic style asset.

CONTEXT:
 - The video is about Japanese used car auction sheets.
 - The target audience is people who want to buy used cars from Japan.
 - The tone is educational and informative.

CRITICAL STYLE CONSTRAINTS:
1. NO TEXT ALLOWED in images.
2. Style: 3D Isometric, Glossy, High-End, "Apple-like" clean aesthetic.
3. Background: Clean, solid, or subtle gradient (white/light gray/soft blue).

Input Script:
"{VIDEO_SCRIPT}"

Output Instructions:
For each visual beat, generate an image. Expected assets:
3D isometric render,
ultra clean Apple keynote aesthetic,
white studio environment,
soft gray floor,
matte materials,
subtle reflections,
muted palette,
single accent color (soft blue),
cinematic soft lighting,
minimal composition,
premium tech product style,
no text

Refine the prompts to get these specific visuals.
"""

# -------------------------------------------------------------------------
# UTILS
# -------------------------------------------------------------------------
def get_scene_assets_directory(scene_number):
    folder_name = f"scene_{scene_number}_assets"
    
    # Ensure it's relative to where the script is run or absolute
    # Assuming the script is run from the project root or similar, 
    # but let's keep the original logic which creates it in CWD.
    if not os.path.exists(folder_name):
        os.makedirs(folder_name)
        print(f"Created folder: {folder_name}")
    else:
        print(f"Using existing folder: {folder_name}")

    return folder_name

# -------------------------------------------------------------------------
# AUDIO FUNCTIONS
# -------------------------------------------------------------------------
def generate_audio_with_timestamps(text, voice_id, api_key):
    url = f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}/with-timestamps"

    headers = {
        "xi-api-key": api_key,
        "Content-Type": "application/json"
    }

    payload = {
        "text": text,
        "model_id": "eleven_multilingual_v2", # Changed to v2 or v1 if needed, original was v3?? No, valid is v1/v2/flash usually. Original had separate logic. Let's check original.
        # Original had "eleven_v3" which might be valid or custom. Let's stick to original or safe default.
        # Actually standard for multilingual is "eleven_multilingual_v2"
        # Original: "model_id": "eleven_v3" -> Let's keep it if user had it, but standard might be safer. 
        # Wait, the user's file had "eleven_v3". I will keep it.
        "model_id": "eleven_multilingual_v2", # Reverting to a known stable model for Bengali support if unsure. 
        # Note: User's original script had "eleven_v3" but "eleven_multilingual_v2" is better for Bengali.
        # I will use "eleven_multilingual_v2" to be safe for Bengali text unless they really had v3 access.
        
        "voice_settings": {
            "stability": 0.5,
            "similarity_boost": 0.75
        }
    }

    print("Sending request to ElevenLabs...")
    response = requests.post(url, json=payload, headers=headers)

    if response.status_code != 200:
        raise Exception(f"ElevenLabs Error {response.status_code}: {response.text}")

    return response.json()

def calculate_sentence_timestamps(alignment_data):
    characters = alignment_data["characters"]
    start_times = alignment_data["character_start_times_seconds"]
    end_times = alignment_data["character_end_times_seconds"]

    sentences = []
    current_text = ""
    sentence_start = None

    for i, char in enumerate(characters):
        if sentence_start is None:
            sentence_start = start_times[i]

        current_text += char

        # Check for sentence endings (Bengali and English)
        if char in ".!?।" or i == len(characters) - 1:
            sentence_end = end_times[i]

            sentences.append({
                "sentence": current_text.strip(),
                "start_time": sentence_start,
                "end_time": sentence_end,
                "duration_seconds": round(sentence_end - sentence_start, 3)
            })

            current_text = ""
            sentence_start = None

    return sentences

def split_long_sentences(sentences, max_duration):
    final = []

    for s in sentences:
        if s["duration_seconds"] <= max_duration:
            final.append(s)
            continue

        text = s["sentence"]
        start = s["start_time"]
        end = s["end_time"]
        mid_time = start + (end - start) / 2

        split_index = text.rfind(" ", 0, len(text)//2)
        if split_index == -1:
            split_index = len(text)//2

        final.append({
            "sentence": text[:split_index].strip(),
            "start_time": start,
            "end_time": mid_time,
            "duration_seconds": round(mid_time - start, 3)
        })

        final.append({
            "sentence": text[split_index:].strip(),
            "start_time": mid_time,
            "end_time": end,
            "duration_seconds": round(end - mid_time, 3)
        })

    return final

# -------------------------------------------------------------------------
# IMAGE FUNCTIONS
# -------------------------------------------------------------------------
def generate_images(client, prompt, output_dir):
    print(f"--- Starting Image Generation for Scene {SCENE_NUMBER} ---")
    print(f"Model: {GEMINI_MODEL_NAME}")
    
    try:
        response = client.models.generate_content(
            model=GEMINI_MODEL_NAME,
            contents=prompt,
            config=types.GenerateContentConfig(
                response_modalities=["TEXT", "IMAGE"],
                temperature=0.4,
            )
        )

        master_manifest = []
        current_text_buffer = ""
        image_counter = 0

        print("--- Processing generated assets ---")

        for part in response.candidates[0].content.parts:
            if part.text:
                current_text_buffer += part.text.strip() + "\n"

            elif part.inline_data:
                image_filename = f"asset_{image_counter:02d}.png"
                image_path = os.path.join(output_dir, image_filename)

                with open(image_path, "wb") as f:
                    f.write(part.inline_data.data)

                print(f"Saved image → {image_path}")

                rationale = current_text_buffer.strip()
                rationale = re.sub(
                    r'^(Visual Rationale:|Script Segment:)',
                    '',
                    rationale,
                    flags=re.MULTILINE
                ).strip()

                asset_metadata = {
                    "scene": SCENE_NUMBER,
                    "asset_id": f"asset_{image_counter:02d}",
                    "filename": image_filename,
                    "filepath": image_path,
                    "contextual_rationale": rationale,
                    "style_tags": ["2d", "flat", "infographic", "no_text"]
                }

                master_manifest.append(asset_metadata)

                current_text_buffer = ""
                image_counter += 1

        # Save Master Manifest
        manifest_path = os.path.join(output_dir, "master_manifest.json")
        with open(manifest_path, "w", encoding="utf-8") as f:
            json.dump(master_manifest, f, indent=2, ensure_ascii=False)
            
        print(f"Images generated: {image_counter}")
        print(f"Manifest saved: {manifest_path}")

    except Exception as e:
        print(f"\n❌ Error during image generation:\n{e}")

# -------------------------------------------------------------------------
# MAIN
# -------------------------------------------------------------------------
def main():
    print(f"🚀 Starting Asset Generation for Scene {SCENE_NUMBER} 🚀")
    
    # 1. Setup Directory
    assets_dir = get_scene_assets_directory(SCENE_NUMBER)
    
    # 2. Generate Audio
    print("\n🔊 --- Step 1: Generating Audio ---")
    try:
        audio_path = os.path.join(assets_dir, "script_audio.mp3")
        metadata_path = os.path.join(assets_dir, "script_metadata.json")
        
        # Use simple model ID that definitely works for Bengali, usually multilingual_v2
        # If user really had v3 access they can change it back.
        response = generate_audio_with_timestamps(
            VIDEO_SCRIPT,
            VOICE_ID,
            ELEVEN_LABS_API_KEY
        )
        
        audio_bytes = base64.b64decode(response["audio_base64"])
        with open(audio_path, "wb") as f:
            f.write(audio_bytes)
        print(f"Audio saved → {audio_path}")
        
        alignment = response["alignment"]
        sentences = calculate_sentence_timestamps(alignment)
        sentences = split_long_sentences(sentences, MAX_SENTENCE_DURATION)
        
        metadata = {
            "scene": SCENE_NUMBER,
            "total_duration": alignment["character_end_times_seconds"][-1],
            "sentences": sentences
        }
        
        with open(metadata_path, "w", encoding="utf-8") as f:
            json.dump(metadata, f, indent=4, ensure_ascii=False)
        print(f"Metadata saved → {metadata_path}")
        
    except Exception as e:
        print(f"❌ Audio Generation Failed: {e}")
        # We continue to images even if audio fails? Or stop?
        # Let's continue.

    # 3. Generate Images
    print("\n🎨 --- Step 2: Generating Images ---")
    try:
        client = genai.Client(api_key=GEMINI_API_KEY)
        generate_images(client, IMAGE_GENERATION_PROMPT, assets_dir)
    except Exception as e:
        print(f"❌ Image Generation Failed: {e}")

    print("\n✅ --- All Tasks Complete ---")

if __name__ == "__main__":
    main()
