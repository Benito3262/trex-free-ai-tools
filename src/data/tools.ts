import "server-only";

export type Tool = {
  n: number;
  name: string;
  url: string;
  domain: string;
  group: string;
  kind: string;
  desc: string;
  badges: string[];
  tags: string[];
};

export const TOOLS: Tool[] = [
  {
    "n": 1,
    "name": "Moss Image NSFW Uncensored",
    "url": "https://huggingface.co/axiomofmind/Moss-image-nsfw-uncensored-lora",
    "domain": "huggingface.co",
    "group": "New from Hugging Face",
    "kind": "Local model",
    "desc": "New adult photo LoRA for MOSS-Image. Explicit portraits and nude poses, about 1,000 likes on Hugging Face.",
    "badges": [
      "New",
      "Image",
      "Free"
    ],
    "tags": [
      "model",
      "local",
      "image",
      "free"
    ]
  },
  {
    "n": 2,
    "name": "Noct Q Uncensored",
    "url": "https://huggingface.co/Noctaluna/Noct-Q-Uncensored-Qwen-Image-2.1",
    "domain": "huggingface.co",
    "group": "New from Hugging Face",
    "kind": "Local model",
    "desc": "Qwen Image 2.1 made uncensored. Nudes and explicit scenes with no LoRA, runs on 8 to 12 GB.",
    "badges": [
      "New",
      "Image",
      "Free"
    ],
    "tags": [
      "model",
      "local",
      "image",
      "free"
    ]
  },
  {
    "n": 3,
    "name": "ChatR Uncensored Omni",
    "url": "https://huggingface.co/chatrlabs/Qwen-Image-2.1-Uncensored-Omni-Quantized",
    "domain": "huggingface.co",
    "group": "New from Hugging Face",
    "kind": "Local model",
    "desc": "Most liked uncensored Qwen Image 2.1 build on Hugging Face. GGUF files from 4.5 GB and fast Turbo LoRAs.",
    "badges": [
      "New",
      "Image",
      "Free"
    ],
    "tags": [
      "model",
      "local",
      "image",
      "free"
    ]
  },
  {
    "n": 4,
    "name": "Krea Noct Uncensored",
    "url": "https://huggingface.co/Noctaluna/Krea2-Noct-Uncensored",
    "domain": "huggingface.co",
    "group": "New from Hugging Face",
    "kind": "Local model",
    "desc": "Photoreal Krea 2 Turbo merge for NSFW. Explicit prompts work in 8 steps with no bypass LoRA.",
    "badges": [
      "New",
      "Image",
      "Free"
    ],
    "tags": [
      "model",
      "local",
      "image",
      "free"
    ]
  },
  {
    "n": 5,
    "name": "Pony V7",
    "url": "https://huggingface.co/purplesmartai/pony-v7-base",
    "domain": "huggingface.co",
    "group": "Image models",
    "kind": "Local model",
    "desc": "Newest Pony base. Anime, furry and realistic, trained without a nudity filter.",
    "badges": [
      "Image",
      "Free"
    ],
    "tags": [
      "model",
      "local",
      "image",
      "free"
    ]
  },
  {
    "n": 6,
    "name": "Pony Diffusion V6 XL",
    "url": "https://civitai.com/models/257749",
    "domain": "civitai.com",
    "group": "Image models",
    "kind": "Local model",
    "desc": "The classic SDXL checkpoint behind thousands of adult LoRAs.",
    "badges": [
      "Image",
      "Free"
    ],
    "tags": [
      "model",
      "local",
      "image",
      "free"
    ]
  },
  {
    "n": 7,
    "name": "Illustrious XL",
    "url": "https://civitai.com/models/795765",
    "domain": "civitai.com",
    "group": "Image models",
    "kind": "Local model",
    "desc": "Top anime SDXL base. Huge tag knowledge, adult tags work out of the box.",
    "badges": [
      "Image",
      "Free"
    ],
    "tags": [
      "model",
      "local",
      "image",
      "free"
    ]
  },
  {
    "n": 8,
    "name": "NoobAI XL",
    "url": "https://civitai.com/models/833294",
    "domain": "civitai.com",
    "group": "Image models",
    "kind": "Local model",
    "desc": "Illustrious finetune on a bigger dataset. Sharp anime with full tag control.",
    "badges": [
      "Image",
      "Free"
    ],
    "tags": [
      "model",
      "local",
      "image",
      "free"
    ]
  },
  {
    "n": 9,
    "name": "WAI Illustrious SDXL",
    "url": "https://civitai.com/models/827184",
    "domain": "civitai.com",
    "group": "Image models",
    "kind": "Local model",
    "desc": "One of the most downloaded Illustrious mixes. Clean anime, no filter.",
    "badges": [
      "Image",
      "Free"
    ],
    "tags": [
      "model",
      "local",
      "image",
      "free"
    ]
  },
  {
    "n": 10,
    "name": "Chroma1 HD",
    "url": "https://huggingface.co/lodestones/Chroma1-HD",
    "domain": "huggingface.co",
    "group": "Image models",
    "kind": "Local model",
    "desc": "Open Flux based model trained uncensored. Apache 2.0 license.",
    "badges": [
      "Image",
      "Free"
    ],
    "tags": [
      "model",
      "local",
      "image",
      "free"
    ]
  },
  {
    "n": 11,
    "name": "Juggernaut XL",
    "url": "https://civitai.com/models/133005",
    "domain": "civitai.com",
    "group": "Image models",
    "kind": "Local model",
    "desc": "Go to SDXL realism checkpoint. Handles nudity well with the right prompt.",
    "badges": [
      "Image",
      "Free"
    ],
    "tags": [
      "model",
      "local",
      "image",
      "free"
    ]
  },
  {
    "n": 12,
    "name": "RealVisXL V5",
    "url": "https://civitai.com/models/139562",
    "domain": "civitai.com",
    "group": "Image models",
    "kind": "Local model",
    "desc": "Photoreal SDXL people and skin. Popular base for adult LoRAs.",
    "badges": [
      "Image",
      "Free"
    ],
    "tags": [
      "model",
      "local",
      "image",
      "free"
    ]
  },
  {
    "n": 13,
    "name": "Lustify SDXL",
    "url": "https://civitai.com/models/573152",
    "domain": "civitai.com",
    "group": "Image models",
    "kind": "Local model",
    "desc": "Realistic SDXL checkpoint made for NSFW from the start.",
    "badges": [
      "Image",
      "Free"
    ],
    "tags": [
      "model",
      "local",
      "image",
      "free"
    ]
  },
  {
    "n": 14,
    "name": "Z Image Turbo",
    "url": "https://huggingface.co/Tongyi-MAI/Z-Image-Turbo",
    "domain": "huggingface.co",
    "group": "Image models",
    "kind": "Local model",
    "desc": "Fast 6B photoreal model. Light filtering, runs on 12 GB.",
    "badges": [
      "Image",
      "Free"
    ],
    "tags": [
      "model",
      "local",
      "image",
      "free"
    ]
  },
  {
    "n": 15,
    "name": "Pony Realism",
    "url": "https://civitai.com/models/372465",
    "domain": "civitai.com",
    "group": "Image models",
    "kind": "Local model",
    "desc": "Realistic Pony finetune. Real skin and light with all the Pony tags and LoRAs.",
    "badges": [
      "Image",
      "Free"
    ],
    "tags": [
      "model",
      "local",
      "image",
      "free"
    ]
  },
  {
    "n": 16,
    "name": "CyberRealistic Pony",
    "url": "https://civitai.com/models/443821",
    "domain": "civitai.com",
    "group": "Image models",
    "kind": "Local model",
    "desc": "Photoreal Pony mix with clean faces. Huge favourite for adult realism.",
    "badges": [
      "Image",
      "Free"
    ],
    "tags": [
      "model",
      "local",
      "image",
      "free"
    ]
  },
  {
    "n": 17,
    "name": "CyberRealistic CyberIllustrious",
    "url": "https://civitai.com/models/1125067",
    "domain": "civitai.com",
    "group": "Image models",
    "kind": "Local model",
    "desc": "Illustrious finetune that looks like a real photo, with Illustrious tag control.",
    "badges": [
      "Image",
      "Free"
    ],
    "tags": [
      "model",
      "local",
      "image",
      "free"
    ]
  },
  {
    "n": 18,
    "name": "UnCanny Chroma",
    "url": "https://civitai.com/models/2086389",
    "domain": "civitai.com",
    "group": "Image models",
    "kind": "Local model",
    "desc": "Photoreal Chroma finetune. Natural sentences, real looking people, no filter.",
    "badges": [
      "Image",
      "Free"
    ],
    "tags": [
      "model",
      "local",
      "image",
      "free"
    ]
  },
  {
    "n": 19,
    "name": "Qwen models",
    "url": "https://huggingface.co/Qwen",
    "domain": "huggingface.co",
    "group": "Image models",
    "kind": "Local model",
    "desc": "Qwen Image 2.1 and Qwen Image Edit. Open weights, light filter, NSFW LoRAs on Civitai.",
    "badges": [
      "Image",
      "Free"
    ],
    "tags": [
      "model",
      "local",
      "image",
      "free"
    ]
  },
  {
    "n": 20,
    "name": "Flux finetunes",
    "url": "https://civitai.com/models/618692",
    "domain": "civitai.com",
    "group": "Image models",
    "kind": "Local model",
    "desc": "Base Flux is SFW. The adult finetunes and LoRAs live on Civitai.",
    "badges": [
      "Image",
      "Free"
    ],
    "tags": [
      "model",
      "local",
      "image",
      "free"
    ]
  },
  {
    "n": 21,
    "name": "Smooth Mix Wan 2.2",
    "url": "https://civitai.com/models/1995784",
    "domain": "civitai.com",
    "group": "Video models",
    "kind": "Local model",
    "desc": "Wan 2.2 NSFW finetune with the speed LoRA baked in. 4 to 6 steps.",
    "badges": [
      "Video",
      "Free"
    ],
    "tags": [
      "model",
      "local",
      "video",
      "free"
    ]
  },
  {
    "n": 22,
    "name": "Wan 2.2",
    "url": "https://github.com/Wan-Video",
    "domain": "github.com",
    "group": "Video models",
    "kind": "Local model",
    "desc": "Best open video model. Huge NSFW LoRA scene on Civitai.",
    "badges": [
      "Video",
      "Free"
    ],
    "tags": [
      "model",
      "local",
      "video",
      "free"
    ]
  },
  {
    "n": 23,
    "name": "HunyuanVideo 1.5",
    "url": "https://huggingface.co/tencent/HunyuanVideo-1.5",
    "domain": "huggingface.co",
    "group": "Video models",
    "kind": "Local model",
    "desc": "Tencent open video model, no built in filter, strong motion.",
    "badges": [
      "Video",
      "Free"
    ],
    "tags": [
      "model",
      "local",
      "video",
      "free"
    ]
  },
  {
    "n": 24,
    "name": "LTX 2.5",
    "url": "https://huggingface.co/Lightricks/LTX-2.5",
    "domain": "huggingface.co",
    "group": "Video models",
    "kind": "Local model",
    "desc": "Fast open video with audio. Runs on mid range GPUs.",
    "badges": [
      "Video",
      "Free"
    ],
    "tags": [
      "model",
      "local",
      "video",
      "free"
    ]
  },
  {
    "n": 25,
    "name": "FramePack",
    "url": "https://github.com/lllyasviel/FramePack",
    "domain": "github.com",
    "group": "Video models",
    "kind": "Local model",
    "desc": "Turn one image into a long clip on just 6 GB VRAM.",
    "badges": [
      "Video",
      "Free"
    ],
    "tags": [
      "model",
      "local",
      "video",
      "free"
    ]
  },
  {
    "n": 26,
    "name": "Civitai",
    "url": "https://civitai.com",
    "domain": "civitai.com",
    "group": "Model hubs & web generators",
    "kind": "Model hub",
    "desc": "Biggest hub for adult checkpoints and LoRAs. Turn on mature content in settings.",
    "badges": [
      "Image + video",
      "Freemium"
    ],
    "tags": [
      "hub",
      "online",
      "image",
      "video",
      "free"
    ]
  },
  {
    "n": 27,
    "name": "Civitai Generate",
    "url": "https://civitai.com/generate",
    "domain": "civitai.com",
    "group": "Model hubs & web generators",
    "kind": "Web generator",
    "desc": "Run Civitai models in your browser with Buzz credits. Turn on mature content first.",
    "badges": [
      "Image + video",
      "Freemium"
    ],
    "tags": [
      "web",
      "online",
      "image",
      "video",
      "free"
    ]
  },
  {
    "n": 28,
    "name": "TensorHub",
    "url": "https://tensorhub.art",
    "domain": "tensorhub.art",
    "group": "Model hubs & web generators",
    "kind": "Model hub",
    "desc": "Tensor.art went SFW, so its adult models moved here.",
    "badges": [
      "Image + video",
      "Freemium"
    ],
    "tags": [
      "hub",
      "online",
      "image",
      "video",
      "free"
    ]
  },
  {
    "n": 29,
    "name": "SeaArt",
    "url": "https://www.seaart.ai",
    "domain": "seaart.ai",
    "group": "Model hubs & web generators",
    "kind": "Model hub",
    "desc": "Massive LoRA library. Adult gens in private mode after age check.",
    "badges": [
      "Image + video",
      "Freemium"
    ],
    "tags": [
      "hub",
      "online",
      "image",
      "video",
      "free"
    ]
  },
  {
    "n": 30,
    "name": "Unstable Diffusion",
    "url": "https://www.unstability.ai",
    "domain": "unstability.ai",
    "group": "Model hubs & web generators",
    "kind": "Web generator",
    "desc": "Built for unfiltered art from day one. Free daily gens.",
    "badges": [
      "Image",
      "Freemium"
    ],
    "tags": [
      "web",
      "online",
      "image",
      "free"
    ]
  },
  {
    "n": 31,
    "name": "Perchance",
    "url": "https://perchance.org/ai-text-to-image-generator",
    "domain": "perchance.org",
    "group": "Model hubs & web generators",
    "kind": "Web generator",
    "desc": "No sign up, no limit. Adult prompts work, ads pay for it.",
    "badges": [
      "Image",
      "Free"
    ],
    "tags": [
      "web",
      "online",
      "image",
      "free"
    ]
  },
  {
    "n": 32,
    "name": "Venice",
    "url": "https://venice.ai",
    "domain": "venice.ai",
    "group": "Model hubs & web generators",
    "kind": "Web generator",
    "desc": "Private uncensored chat, image and video. Turn off Safe Mode.",
    "badges": [
      "Image + video",
      "Freemium"
    ],
    "tags": [
      "web",
      "online",
      "image",
      "video",
      "free"
    ]
  },
  {
    "n": 33,
    "name": "Pollinations",
    "url": "https://pollinations.ai",
    "domain": "pollinations.ai",
    "group": "Model hubs & web generators",
    "kind": "Web generator",
    "desc": "Free image API with open models. Safe filter is optional.",
    "badges": [
      "Image",
      "Free"
    ],
    "tags": [
      "web",
      "online",
      "image",
      "free"
    ]
  },
  {
    "n": 34,
    "name": "Mage",
    "url": "https://www.mage.space",
    "domain": "mage.space",
    "group": "Model hubs & web generators",
    "kind": "Web generator",
    "desc": "Huge model menu for image and video. Adult mode for 18+ users.",
    "badges": [
      "Image + video",
      "Freemium"
    ],
    "tags": [
      "web",
      "online",
      "image",
      "video",
      "free"
    ]
  },
  {
    "n": 35,
    "name": "Dezgo",
    "url": "https://dezgo.com",
    "domain": "dezgo.com",
    "group": "Model hubs & web generators",
    "kind": "Web generator",
    "desc": "Free online generator with an explicit content switch.",
    "badges": [
      "Image + video",
      "Freemium"
    ],
    "tags": [
      "web",
      "online",
      "image",
      "video",
      "free"
    ]
  },
  {
    "n": 36,
    "name": "AI Horde",
    "url": "https://aihorde.net",
    "domain": "aihorde.net",
    "group": "Model hubs & web generators",
    "kind": "Web generator",
    "desc": "Volunteer GPUs, no account. NSFW allowed on opted in workers.",
    "badges": [
      "Image",
      "Free"
    ],
    "tags": [
      "web",
      "online",
      "image",
      "free"
    ]
  },
  {
    "n": 37,
    "name": "ArtBot",
    "url": "https://artbot.site",
    "domain": "artbot.site",
    "group": "Model hubs & web generators",
    "kind": "Web generator",
    "desc": "Easy web app on top of AI Horde. Toggle NSFW, pick any model.",
    "badges": [
      "Image",
      "Free"
    ],
    "tags": [
      "web",
      "online",
      "image",
      "free"
    ]
  },
  {
    "n": 38,
    "name": "Frosting",
    "url": "https://frosting.ai",
    "domain": "frosting.ai",
    "group": "Model hubs & web generators",
    "kind": "Web generator",
    "desc": "100 free gens. Adult anime, furry and photo styles, private by default.",
    "badges": [
      "Image",
      "Freemium"
    ],
    "tags": [
      "web",
      "online",
      "image",
      "free"
    ]
  },
  {
    "n": 39,
    "name": "PixAI",
    "url": "https://pixai.art",
    "domain": "pixai.art",
    "group": "Model hubs & web generators",
    "kind": "Web generator",
    "desc": "Best for anime. Adult anime is allowed, realistic NSFW is not.",
    "badges": [
      "Image + video",
      "Freemium"
    ],
    "tags": [
      "web",
      "online",
      "image",
      "video",
      "free"
    ]
  },
  {
    "n": 40,
    "name": "Moescape",
    "url": "https://moescape.ai",
    "domain": "moescape.ai",
    "group": "Model hubs & web generators",
    "kind": "Web generator",
    "desc": "Yodayo's new home. Anime art with an 18+ mode for verified adults.",
    "badges": [
      "Image",
      "Freemium"
    ],
    "tags": [
      "web",
      "online",
      "image",
      "free"
    ]
  },
  {
    "n": 41,
    "name": "Promptchan",
    "url": "https://www.promptchan.com",
    "domain": "promptchan.com",
    "group": "Model hubs & web generators",
    "kind": "Web generator",
    "desc": "Adult image and video maker with a free tier.",
    "badges": [
      "Image + video",
      "Freemium"
    ],
    "tags": [
      "web",
      "online",
      "image",
      "video",
      "free"
    ]
  },
  {
    "n": 42,
    "name": "PornWorks",
    "url": "https://www.pornworks.com",
    "domain": "pornworks.com",
    "group": "Model hubs & web generators",
    "kind": "Web generator",
    "desc": "Adult generator with presets for image and short video.",
    "badges": [
      "Image + video",
      "Freemium"
    ],
    "tags": [
      "web",
      "online",
      "image",
      "video",
      "free"
    ]
  },
  {
    "n": 43,
    "name": "Seduced",
    "url": "https://www.seduced.com",
    "domain": "seduced.com",
    "group": "Model hubs & web generators",
    "kind": "Web generator",
    "desc": "Pro adult generator with video, extend and custom models.",
    "badges": [
      "Image + video",
      "Paid"
    ],
    "tags": [
      "web",
      "online",
      "image",
      "video"
    ]
  },
  {
    "n": 44,
    "name": "NSFW Generator",
    "url": "https://nsfwgenerator.ai",
    "domain": "nsfwgenerator.ai",
    "group": "Model hubs & web generators",
    "kind": "Web generator",
    "desc": "Simple adult prompt to image with a public gallery.",
    "badges": [
      "Image",
      "Freemium"
    ],
    "tags": [
      "web",
      "online",
      "image",
      "free"
    ]
  },
  {
    "n": 45,
    "name": "Aitubo",
    "url": "https://aitubo.ai",
    "domain": "aitubo.ai",
    "group": "Model hubs & web generators",
    "kind": "Web generator",
    "desc": "Mixed image and video platform with an NSFW option.",
    "badges": [
      "Image + video",
      "Freemium"
    ],
    "tags": [
      "web",
      "online",
      "image",
      "video",
      "free"
    ]
  },
  {
    "n": 46,
    "name": "NSFW Wan",
    "url": "https://www.nsfwwan.video/en",
    "domain": "nsfwwan.video",
    "group": "Model hubs & web generators",
    "kind": "Web generator",
    "desc": "Wan 2.1 to 2.7 NSFW finetunes in the browser. Image or text to video, no install.",
    "badges": [
      "Video",
      "Freemium"
    ],
    "tags": [
      "web",
      "online",
      "video",
      "free"
    ]
  },
  {
    "n": 47,
    "name": "BoredSexy Studio",
    "url": "https://boredsexy.studio",
    "domain": "boredsexy.studio",
    "group": "Model hubs & web generators",
    "kind": "Web generator",
    "desc": "Private adult image and video studio. Free credits when you sign up.",
    "badges": [
      "Image + video",
      "Freemium"
    ],
    "tags": [
      "web",
      "online",
      "image",
      "video",
      "free"
    ]
  },
  {
    "n": 48,
    "name": "ComfyUI",
    "url": "https://github.com/comfyanonymous/ComfyUI",
    "domain": "github.com",
    "group": "Local apps & UIs",
    "kind": "Local UI",
    "desc": "Node based UI. Runs every model here, image and video.",
    "badges": [
      "Image + video",
      "Free"
    ],
    "tags": [
      "ui",
      "local",
      "image",
      "video",
      "free"
    ]
  },
  {
    "n": 49,
    "name": "Forge Neo",
    "url": "https://github.com/Haoming02/sd-webui-forge-classic",
    "domain": "github.com",
    "group": "Local apps & UIs",
    "kind": "Local UI",
    "desc": "A1111 style UI, faster, supports Flux, Chroma and Wan.",
    "badges": [
      "Image",
      "Free"
    ],
    "tags": [
      "ui",
      "local",
      "image",
      "free"
    ]
  },
  {
    "n": 50,
    "name": "SwarmUI",
    "url": "https://github.com/mcmonkeyprojects/SwarmUI",
    "domain": "github.com",
    "group": "Local apps & UIs",
    "kind": "Local UI",
    "desc": "Simple tabs up front, ComfyUI power underneath.",
    "badges": [
      "Image + video",
      "Free"
    ],
    "tags": [
      "ui",
      "local",
      "image",
      "video",
      "free"
    ]
  },
  {
    "n": 51,
    "name": "Fooocus",
    "url": "https://github.com/lllyasviel/Fooocus",
    "domain": "github.com",
    "group": "Local apps & UIs",
    "kind": "Local UI",
    "desc": "Type a prompt and go. Easiest start for SDXL.",
    "badges": [
      "Image",
      "Free"
    ],
    "tags": [
      "ui",
      "local",
      "image",
      "free"
    ]
  },
  {
    "n": 52,
    "name": "InvokeAI",
    "url": "https://github.com/invoke-ai/InvokeAI",
    "domain": "github.com",
    "group": "Local apps & UIs",
    "kind": "Local UI",
    "desc": "Polished canvas for inpaint and outpaint. Free local version.",
    "badges": [
      "Image",
      "Free"
    ],
    "tags": [
      "ui",
      "local",
      "image",
      "free"
    ]
  },
  {
    "n": 53,
    "name": "Draw Things",
    "url": "https://drawthings.ai",
    "domain": "drawthings.ai",
    "group": "Local apps & UIs",
    "kind": "Local UI",
    "desc": "Local app for Mac, iPhone and iPad. No filter, offline.",
    "badges": [
      "Image + video",
      "Free"
    ],
    "tags": [
      "ui",
      "local",
      "image",
      "video",
      "free"
    ]
  },
  {
    "n": 54,
    "name": "Locally Uncensored",
    "url": "https://locallyuncensored.com",
    "domain": "locallyuncensored.com",
    "group": "Local apps & UIs",
    "kind": "Local UI",
    "desc": "One installer for uncensored chat, Flux images and Wan video. Open source, or online with no GPU.",
    "badges": [
      "Image + video",
      "Free"
    ],
    "tags": [
      "ui",
      "local",
      "image",
      "video",
      "free"
    ]
  },
  {
    "n": 55,
    "name": "AnimateDiff Evolved",
    "url": "https://github.com/Kosinkadink/ComfyUI-AnimateDiff-Evolved",
    "domain": "github.com",
    "group": "Local apps & UIs",
    "kind": "Local UI",
    "desc": "ComfyUI nodes that animate any SD 1.5 or SDXL checkpoint, so your NSFW models move.",
    "badges": [
      "Video",
      "Free"
    ],
    "tags": [
      "ui",
      "local",
      "video",
      "free"
    ]
  },
  {
    "n": 56,
    "name": "Stability Matrix",
    "url": "https://github.com/LykosAI/StabilityMatrix",
    "domain": "github.com",
    "group": "Local apps & UIs",
    "kind": "Local UI",
    "desc": "One click installer for all the UIs and models above.",
    "badges": [
      "Image + video",
      "Free"
    ],
    "tags": [
      "ui",
      "local",
      "image",
      "video",
      "free"
    ]
  },
  {
    "n": 57,
    "name": "Pinokio",
    "url": "https://pinokio.co",
    "domain": "pinokio.co",
    "group": "Local apps & UIs",
    "kind": "Local UI",
    "desc": "One click launcher for local AI apps, including video.",
    "badges": [
      "Image + video",
      "Free"
    ],
    "tags": [
      "ui",
      "local",
      "image",
      "video",
      "free"
    ]
  },
  {
    "n": 58,
    "name": "GLM 5.3 Uncensored",
    "url": "https://huggingface.co/Infatoshi/GLM-5.3-UNCENSORED-EXL3-3.0bpw",
    "domain": "huggingface.co",
    "group": "Uncensored LLM",
    "kind": "Uncensored LLM",
    "desc": "146B GLM 5.3 with refusals removed. EXL3 3.0bpw quant for ExLlamaV3, needs about 64 GB VRAM.",
    "badges": [
      "Text",
      "Free"
    ],
    "tags": [
      "llm",
      "local",
      "free"
    ]
  }
];

export const TOOL_STATS = {
  tools: TOOLS.length,
  local: TOOLS.filter((tool) => tool.tags.includes("local")).length,
  video: TOOLS.filter((tool) => tool.tags.includes("video")).length,
  free: TOOLS.filter((tool) => tool.badges.includes("Free")).length,
} as const;

export const TOOL_GROUPS = [
  "New from Hugging Face",
  "Image models",
  "Video models",
  "Model hubs & web generators",
  "Local apps & UIs",
  "Uncensored LLM",
] as const;
