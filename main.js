const THREE= window.MINDAR.IMAGE.THREE;
import {loadGLTF} from "./libs/loader.js";

document.addEventListener('DOMContentLoaded', () => {
    const start = async() => {
       const mindarThree = new window.MINDAR.IMAGE.MindARThree({
        container: document.body,
        imageTargetSrc: './RST.mind',
        maxTrack: 3,
       });

       const {renderer, scene, camera} = mindarThree;

       const light = new THREE.HemisphereLight(0xffffbb, 0x080820,1);
       scene.add(light);

       const rabbit = await loadGLTF("./rabbit/scene.gltf");
       rabbit.scene.scale.set(0.5,0.5,0.5);

       const rabbitMixer = new THREE.AnimationMixer(rabbit.scene);
       const rabbitAction = rabbitMixer.clipAction(rabbit.animations[0]);
       rabbitAction.play();
       
       const snake = await loadGLTF("./snake/scene.gltf");
       snake.scene.scale.set(0.1,0.1,0.1);

       const snakeMixer = new THREE.AnimationMixer(snake.scene);
       const snakeAction = snakeMixer.clipAction(snake.animations[0]);
       snakeAction.play();

       const tiger = await loadGLTF("./tiger/scene.gltf");
       tiger.scene.scale.set(0.1,0.1,0.1);

       const tigerMixer = new THREE.AnimationMixer(tiger.scene);
       const tigerAction = tigerMixer.clipAction(tiger.animations[0]);
       tigerAction.play();

       const rabbitAnchor = mindarThree.addAnchor(0);
       rabbitAnchor.group.add(rabbit.scene);

       const snakeAnchor = mindarThree.addAnchor(1);
       snakeAnchor.group.add(snake.scene);

       const tigerAnchor = mindarThree.addAnchor(2);
       tigerAnchor.group.add(tiger.scene);

       const clock = new THREE.Clock();
       

       await mindarThree.start();

       renderer.setAnimationLoop(() => {
        const delta = clock.getDelta();
        rabbitMixer.update(delta);
        snakeMixer.update(delta);
        tigerMixer.update(delta);
        renderer.render(scene, camera);
       });
    }
    start();
});