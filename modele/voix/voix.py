"""Narration en français : python3 voix.py lignes.json dossier_sortie
lignes.json = liste de textes. Voix Kokoro v1.0 « ff_siwis » (Apache 2.0, données SIWIS CC BY 4.0).
Prérequis : pip install kokoro-onnx soundfile, puis kokoro-v1.0.onnx et voices-v1.0.bin depuis
https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0 dans le dossier courant."""
import json,sys,os,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin');os.makedirs(sys.argv[2],exist_ok=True)
for i,l in enumerate(json.load(open(sys.argv[1]))):
    ph=k.tokenizer.phonemize(l,'fr-fr');a,sr=k.create(l,voice='ff_siwis',speed=.9,lang='fr-fr')
    sf.write(f'{sys.argv[2]}/{i:02d}.wav',a,sr);print(i,round(len(a)/sr,2),l,'|',ph)
