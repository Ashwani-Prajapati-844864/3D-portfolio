import React, { useRef, useState, useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

const RubiksCube = () => {
  const groupRef = useRef();
  const [rotationTask, setRotationTask] = useState(null);
  
  // Create 27 cubies
  const cubies = useMemo(() => {
    const items = [];
    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          items.push({
            id: `${x}-${y}-${z}`,
            initialPos: [x, y, z],
            pos: new THREE.Vector3(x, y, z),
            rot: new THREE.Euler(0, 0, 0),
          });
        }
      }
    }
    return items;
  }, []);

  const [cubieStates, setCubieStates] = useState(cubies);

  // Function to pick a random move
  const pickRandomMove = () => {
    const axes = ["x", "y", "z"];
    const layers = [-1, 0, 1];
    const axis = axes[Math.floor(Math.random() * axes.length)];
    const layer = layers[Math.floor(Math.random() * layers.length)];
    const angle = (Math.random() > 0.5 ? 1 : -1) * Math.PI / 2;
    
    return { axis, layer, angle, progress: 0 };
  };

  useEffect(() => {
    const timer = setInterval(() => {
      if (!rotationTask) {
        setRotationTask(pickRandomMove());
      }
    }, 2000);
    return () => clearInterval(timer);
  }, [rotationTask]);

  useFrame((state, delta) => {
    if (rotationTask) {
      const speed = 4; // Animation speed
      const newProgress = rotationTask.progress + delta * speed;
      
      if (newProgress >= 1) {
        // Finalize rotation
        const finalAngle = rotationTask.angle;
        const axis = rotationTask.axis;
        const layer = rotationTask.layer;

        const nextStates = cubieStates.map((cubie) => {
          if (Math.round(cubie.pos[axis]) === layer) {
            // Update position
            const newPos = cubie.pos.clone();
            const rotMatrix = new THREE.Matrix4();
            const vecAxis = new THREE.Vector3();
            vecAxis[axis] = 1;
            rotMatrix.makeRotationAxis(vecAxis, finalAngle);
            newPos.applyMatrix4(rotMatrix);
            
            // Update rotation
            const cubieGroup = new THREE.Group();
            cubieGroup.position.copy(cubie.pos);
            cubieGroup.rotation.copy(cubie.rot);
            
            const pivot = new THREE.Group();
            pivot.add(cubieGroup);
            pivot.rotateOnAxis(vecAxis, finalAngle);
            
            const worldPos = new THREE.Vector3();
            const worldQuat = new THREE.Quaternion();
            cubieGroup.getWorldPosition(worldPos);
            cubieGroup.getWorldQuaternion(worldQuat);
            
            return {
              ...cubie,
              pos: worldPos.round(),
              rot: new THREE.Euler().setFromQuaternion(worldQuat),
            };
          }
          return cubie;
        });

        setCubieStates(nextStates);
        setRotationTask(null);
      } else {
        setRotationTask({ ...rotationTask, progress: newProgress });
      }
    }

    // Gentle overall rotation
    if (groupRef.current && !rotationTask) {
      groupRef.current.rotation.y += delta * 0.2;
      groupRef.current.rotation.x += delta * 0.1;
    }
  });

  const cubieSize = 0.35; // Smaller size as requested
  const gap = 0.4; // Spacing

  return (
    <group ref={groupRef}>
      {cubieStates.map((cubie, index) => {
        const isRotating = rotationTask && Math.round(cubie.pos[rotationTask.axis]) === rotationTask.layer;
        
        let displayPos = cubie.pos.clone().multiplyScalar(gap);
        let displayRot = cubie.rot.clone();

        if (isRotating) {
          const axis = new THREE.Vector3();
          axis[rotationTask.axis] = 1;
          const currentAngle = rotationTask.angle * rotationTask.progress;
          
          const pivot = new THREE.Matrix4().makeRotationAxis(axis, currentAngle);
          displayPos.applyMatrix4(pivot);
          
          // Combine rotations
          const m1 = new THREE.Matrix4().makeRotationFromEuler(cubie.rot);
          const m2 = new THREE.Matrix4().makeRotationAxis(axis, currentAngle);
          m2.multiply(m1);
          displayRot.setFromRotationMatrix(m2);
        }

        const x = cubie.initialPos[0];
        const y = cubie.initialPos[1];
        const z = cubie.initialPos[2];

        const colors = [
          x === 1 ? "#ff003c" : "#050816", // Right
          x === -1 ? "#ff7b00" : "#050816", // Left
          y === 1 ? "#00f3ff" : "#050816", // Top
          y === -1 ? "#e5ff00" : "#050816", // Bottom
          z === 1 ? "#ffffff" : "#050816", // Front
          z === -1 ? "#4d00ff" : "#050816", // Back
        ];

        return (
          <RoundedBox
            key={cubie.id}
            position={[displayPos.x, displayPos.y, displayPos.z]}
            rotation={[displayRot.x, displayRot.y, displayRot.z]}
            args={[cubieSize, cubieSize, cubieSize]}
            radius={0.05}
            smoothness={4}
          >
            {colors.map((color, i) => (
              <meshStandardMaterial
                key={i}
                attach={`material-${i}`}
                color={color}
                metalness={0.9}
                roughness={0.1}
                emissive={color !== "#050816" ? color : "#000000"}
                emissiveIntensity={color !== "#050816" ? 0.8 : 0}
              />
            ))}
          </RoundedBox>
        );
      })}
    </group>
  );
};

export default RubiksCube;
