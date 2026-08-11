//Using THREE.js code from
//https://github.com/gjmolter/web-3dmodel-threejs/blob/main/js/main.js

//will be messing with it a lot to fit the goal for the website
//which is to have the thu

//Import the THREE.js library
import * as THREE from "https://cdn.skypack.dev/three@0.129.0/build/three.module.js";
// To allow for the camera to move around the scene
import { OrbitControls } from "https://cdn.skypack.dev/three@0.129.0/examples/jsm/controls/OrbitControls.js";
// To allow for importing the .gltf file
import { GLTFLoader } from "https://cdn.skypack.dev/three@0.129.0/examples/jsm/loaders/GLTFLoader.js";

//get pics from models using three.js

const loader = new GLTFLoader();

const projects = [
    {
        name: "cube",
        model: "3D_models/cube.gltf",
        description: "....."
    },
     {
        name: "cone",
        model: "3D_models/cone.gltf",
        description: "....."
    },
     {
        name: "sphere",
        model: "3D_models/sphere.gltf",
        description: "....."
    },
     {
        name: "cylinder",
        model: "3D_models/cylinder.gltf",
        description: "....."
    }
];

//create a new camera with positions and angles
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

//Instantiate a new renderer and set its size
const renderer = new THREE.WebGLRenderer({ alpha: true }); //Alpha: true allows for the transparent background
renderer.setSize(window.innerWidth, window.innerHeight);

const grid = document.getElementById("grid");

projects.forEach(({name, model, description}) => {
 const scene = new THREE.Scene();

    const loader = new GLTFLoader();

    loader.load(
        model,

        function (gltf) {

            const object = gltf.scene;
            scene.add(object);


            //Add lights to the scene, so we can actually see the 3D model
            const topLight = new THREE.DirectionalLight(0xffffff, 2); // (color, intensity)
            topLight.position.set(500, 500, 500) //top-left-ish
            topLight.castShadow = true;
            scene.add(topLight);

            //const pos = object.getWorldDirection(new THREE.Vector3());


            camera.position.set(2, 0, 2);
            // Rotate 45 degrees onthe Y axis (convert degrees to radians)
            camera.rotation.y = 45 * (Math.PI / 180);

            renderer.render(scene, camera);

            const thumbnail = document.createElement("img");
            thumbnail.src = renderer.domElement.toDataURL("image/png");

            const li = document.createElement("li");
            li.appendChild(thumbnail);

            grid.appendChild(li);
        },

        function (xhr) {
            console.log(
                (xhr.loaded / xhr.total * 100) + '% loaded'
            );
        },

        function (error) {
            console.error(error);
        }
    );
});


