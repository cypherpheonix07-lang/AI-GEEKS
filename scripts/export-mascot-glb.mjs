import fs from "node:fs";
import path from "node:path";
import * as THREE from "three";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import { buildDigitalExplorerModel } from "../src/components/mascot/DigitalExplorerModel.ts";

if (typeof globalThis.FileReader === "undefined") {
  globalThis.FileReader = class NodeFileReader {
    onloadend = null;
    result = null;
    readAsArrayBuffer(blob) {
      blob.arrayBuffer().then((buf) => {
        this.result = buf;
        this.onloadend?.({ target: this });
      });
    }
  };
}

const outPath = path.resolve(process.cwd(), "public/mascot/models/ai-geeks-mascot.glb");
fs.mkdirSync(path.dirname(outPath), { recursive: true });

const rig = buildDigitalExplorerModel(THREE);
const clips = Object.values(rig.clips);
const exporter = new GLTFExporter();

exporter.parse(
  rig.root,
  (result) => {
    const buffer = result instanceof ArrayBuffer ? Buffer.from(result) : Buffer.from(JSON.stringify(result, null, 2));
    fs.writeFileSync(outPath, buffer);
    rig.dispose();
    const magic = buffer.subarray(0, 4).toString("ascii");
    console.log(`Exported ${outPath} (${buffer.byteLength} bytes, magic=${magic}, clips=${clips.length})`);
  },
  (err) => {
    rig.dispose();
    console.error("GLTF export failed:", err);
    process.exit(1);
  },
  { binary: true, animations: clips },
);
