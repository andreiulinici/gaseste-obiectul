# Componente pentru pronunțarea offline

Jocul folosește următoarele resurse, încărcate la prima utilizare a jocului cu alfabetul:

- [`@mintplex-labs/piper-tts-web` 1.0.5](https://www.npmjs.com/package/@mintplex-labs/piper-tts-web) — licență MIT.
- [`onnxruntime-web` 1.18.0](https://www.npmjs.com/package/onnxruntime-web) — licență MIT.
- [`@diffusionstudio/piper-wasm` 1.0.0](https://www.npmjs.com/package/@diffusionstudio/piper-wasm) — licență MIT.
- [`three.js` 0.180.0](https://github.com/mrdoob/three.js) — licență MIT; folosit pentru jocul de condus 3D.
- Modelul auto [Car Concept](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept), creat de Eric Chadwick, este distribuit sub [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Modelul este recolorat pentru joc, iar emblemele și plăcuța cu marcaje au fost ascunse. Licența inclusă: [assets/car-concept/LICENSE.md](./assets/car-concept/LICENSE.md).
- Vocea română [`ro_RO-mihai-medium`](https://huggingface.co/diffusionstudio/piper-voices/tree/main/ro/ro_RO/mihai/medium) — înregistrările folosite la antrenare sunt publicate sub CC0.

Modelul vocal și componentele necesare sunt păstrate local de browser după descărcarea inițială (aproximativ 90 MB). După pregătire, pronunțarea rulează pe dispozitiv și funcționează fără internet. Pentru ca aplicația însăși să se poată redeschide offline, trebuie accesată prin HTTPS cel puțin o dată.
