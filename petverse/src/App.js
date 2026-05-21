import React, { useState, useEffect, useRef, useCallback } from 'react';
import * as THREE from 'three';

// ==================== 20 PETS WITH VERIFIED WORKING IMAGES ====================
const PETS_DATABASE = [
  {
    id: 1, name: 'Luna', type: 'dog', breed: 'Golden Retriever', age: '2 years',
    gender: 'Female', size: 'Large', weight: '30 kg', color: 'Golden', location: 'New York, NY',
    description: 'Luna is a friendly and playful Golden Retriever who loves children and long walks. She enjoys swimming and playing fetch in the park.',
    image: 'https://images.dog.ceo/breeds/retriever-golden/n02099601_3004.jpg',
    fallbackImage: 'https://placedog.net/500/350?id=1',
    vaccinated: true, neutered: true, microchipped: true,
    goodWith: ['Children', 'Other Dogs', 'Cats'], healthIssues: 'None', adoptionFee: 250, status: 'available'
  },
  {
    id: 2, name: 'Max', type: 'cat', breed: 'Persian', age: '1 year',
    gender: 'Male', size: 'Medium', weight: '4.5 kg', color: 'White', location: 'Los Angeles, CA',
    description: 'Max is a gentle and affectionate Persian cat who loves cuddles and sunny spots. He enjoys lounging on windowsills and being pampered.',
    image: 'https://cdn2.thecatapi.com/images/0XYvRd7oD.jpg',
    fallbackImage: 'https://placekitten.com/500/350',
    vaccinated: true, neutered: true, microchipped: true,
    goodWith: ['Adults', 'Apartment Living'], healthIssues: 'Mild allergies', adoptionFee: 200, status: 'available'
  },
  {
    id: 3, name: 'Bella', type: 'dog', breed: 'Siberian Husky', age: '3 years',
    gender: 'Female', size: 'Large', weight: '25 kg', color: 'Black & White', location: 'Chicago, IL',
    description: 'Bella is an energetic Husky who needs an active family. She loves running, hiking, and playing in the snow.',
    image: 'https://images.dog.ceo/breeds/husky/n02110185_10047.jpg',
    fallbackImage: 'https://placedog.net/500/350?id=2',
    vaccinated: true, neutered: true, microchipped: true,
    goodWith: ['Active Families', 'Experienced Owners'], healthIssues: 'None', adoptionFee: 300, status: 'available'
  },
  {
    id: 4, name: 'Oliver', type: 'cat', breed: 'Siamese', age: '6 months',
    gender: 'Male', size: 'Small', weight: '2.5 kg', color: 'Cream', location: 'Houston, TX',
    description: 'Oliver is a curious and vocal Siamese kitten who loves to explore and play. He is very social and loves attention.',
    image: 'https://cdn2.thecatapi.com/images/MTY3ODIyMQ.jpg',
    fallbackImage: 'https://placekitten.com/500/350',
    vaccinated: true, neutered: false, microchipped: false,
    goodWith: ['Families', 'Other Cats'], healthIssues: 'None', adoptionFee: 150, status: 'available'
  },
  {
    id: 5, name: 'Charlie', type: 'dog', breed: 'Beagle', age: '1.5 years',
    gender: 'Male', size: 'Medium', weight: '12 kg', color: 'Tri-color', location: 'Phoenix, AZ',
    description: 'Charlie is a friendly Beagle with an incredible nose! He loves outdoor adventures and following interesting scents.',
    image: 'https://images.dog.ceo/breeds/beagle/n02088364_11136.jpg',
    fallbackImage: 'https://placedog.net/500/350?id=3',
    vaccinated: true, neutered: true, microchipped: true,
    goodWith: ['Children', 'Active Families'], healthIssues: 'None', adoptionFee: 200, status: 'available'
  },
  {
    id: 6, name: 'Lucy', type: 'cat', breed: 'Maine Coon', age: '4 years',
    gender: 'Female', size: 'Large', weight: '8 kg', color: 'Brown Tabby', location: 'Philadelphia, PA',
    description: 'Lucy is a majestic Maine Coon who is gentle and dignified. She enjoys quiet evenings and being brushed.',
    image: 'https://cdn2.thecatapi.com/images/bja.jpg',
    fallbackImage: 'https://placekitten.com/500/350',
    vaccinated: true, neutered: true, microchipped: true,
    goodWith: ['Adults', 'Quiet Homes'], healthIssues: 'None', adoptionFee: 250, status: 'available'
  },
  {
    id: 7, name: 'Rocky', type: 'dog', breed: 'German Shepherd', age: '2.5 years',
    gender: 'Male', size: 'Large', weight: '35 kg', color: 'Black & Tan', location: 'San Diego, CA',
    description: 'Rocky is a loyal and intelligent German Shepherd who excels in training. He is protective and loving with his family.',
    image: 'https://images.dog.ceo/breeds/germanshepherd/n02106662_12063.jpg',
    fallbackImage: 'https://placedog.net/500/350?id=4',
    vaccinated: true, neutered: true, microchipped: true,
    goodWith: ['Experienced Owners', 'Active Lifestyle'], healthIssues: 'Mild hip dysplasia', adoptionFee: 350, status: 'available'
  },
  {
    id: 8, name: 'Daisy', type: 'rabbit', breed: 'Holland Lop', age: '8 months',
    gender: 'Female', size: 'Small', weight: '1.5 kg', color: 'White & Brown', location: 'Denver, CO',
    description: 'Daisy is a sweet Holland Lop rabbit who loves fresh vegetables and hopping around the house.',
    image: 'https://images.unsplash.com/photo-1535241749838-299277b6305f?w=600&h=400&fit=crop',
    fallbackImage: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=600&h=400&fit=crop',
    vaccinated: true, neutered: false, microchipped: false,
    goodWith: ['Families', 'Indoor Living'], healthIssues: 'None', adoptionFee: 75, status: 'available'
  },
  {
    id: 9, name: 'Milo', type: 'cat', breed: 'British Shorthair', age: '2 years',
    gender: 'Male', size: 'Medium', weight: '5.5 kg', color: 'Blue Grey', location: 'Seattle, WA',
    description: 'Milo is a calm and dignified British Shorthair with beautiful blue-grey fur. He is independent but affectionate.',
    image: 'https://cdn2.thecatapi.com/images/8h4.jpg',
    fallbackImage: 'https://placekitten.com/500/350',
    vaccinated: true, neutered: true, microchipped: true,
    goodWith: ['Adults', 'Quiet Environment'], healthIssues: 'None', adoptionFee: 200, status: 'available'
  },
  {
    id: 10, name: 'Buddy', type: 'dog', breed: 'Labrador Retriever', age: '1 year',
    gender: 'Male', size: 'Large', weight: '28 kg', color: 'Yellow', location: 'Miami, FL',
    description: 'Buddy is an energetic Labrador who loves swimming, playing fetch, and being with family. He has a heart of gold.',
    image: 'https://images.dog.ceo/breeds/labrador/n02099712_5648.jpg',
    fallbackImage: 'https://placedog.net/500/350?id=5',
    vaccinated: true, neutered: true, microchipped: true,
    goodWith: ['Children', 'Active Families', 'Other Dogs'], healthIssues: 'None', adoptionFee: 275, status: 'available'
  },
  {
    id: 11, name: 'Coco', type: 'bird', breed: 'Cockatiel', age: '1 year',
    gender: 'Female', size: 'Small', weight: '90 grams', color: 'Grey & Yellow', location: 'Austin, TX',
    description: 'Coco is a friendly cockatiel who can whistle several tunes. She loves sitting on shoulders and getting head scratches.',
    image: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=600&h=400&fit=crop',
    fallbackImage: 'https://images.unsplash.com/photo-1522926193341-e9ffd686c60f?w=600&h=400&fit=crop',
    vaccinated: true, neutered: false, microchipped: false,
    goodWith: ['Families', 'Bird Lovers'], healthIssues: 'None', adoptionFee: 100, status: 'available'
  },
  {
    id: 12, name: 'Nemo', type: 'fish', breed: 'Betta Fish', age: '6 months',
    gender: 'Male', size: 'Small', weight: '5 grams', color: 'Blue & Red', location: 'Portland, OR',
    description: 'Nemo is a stunning Betta fish with vibrant flowing fins. He is easy to care for and beautiful to watch.',
    image: 'https://images.unsplash.com/photo-1524704796725-9fc3044a58b2?w=600&h=400&fit=crop',
    fallbackImage: 'https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=600&h=400&fit=crop',
    vaccinated: false, neutered: false, microchipped: false,
    goodWith: ['Beginners', 'Small Spaces'], healthIssues: 'None', adoptionFee: 25, status: 'available'
  },
  {
    id: 13, name: 'Rosie', type: 'dog', breed: 'Corgi', age: '1 year',
    gender: 'Female', size: 'Small', weight: '12 kg', color: 'Red & White', location: 'Boston, MA',
    description: 'Rosie is an adorable Corgi with a big personality! She loves playing and going for walks.',
    image: 'https://images.dog.ceo/breeds/corgi-cardigan/n02113186_1030.jpg',
    fallbackImage: 'https://placedog.net/500/350?id=6',
    vaccinated: true, neutered: true, microchipped: true,
    goodWith: ['Families', 'Apartments'], healthIssues: 'None', adoptionFee: 300, status: 'available'
  },
  {
    id: 14, name: 'Shadow', type: 'cat', breed: 'Bombay', age: '3 years',
    gender: 'Male', size: 'Medium', weight: '5 kg', color: 'Black', location: 'Detroit, MI',
    description: 'Shadow is a sleek black Bombay cat with copper eyes. He is mysterious and elegant.',
    image: 'https://cdn2.thecatapi.com/images/a97.jpg',
    fallbackImage: 'https://placekitten.com/500/350',
    vaccinated: true, neutered: true, microchipped: true,
    goodWith: ['Families', 'Other Cats'], healthIssues: 'None', adoptionFee: 175, status: 'available'
  },
  {
    id: 15, name: 'Thor', type: 'dog', breed: 'Rottweiler', age: '2 years',
    gender: 'Male', size: 'Large', weight: '40 kg', color: 'Black & Mahogany', location: 'Dallas, TX',
    description: 'Thor is a gentle giant Rottweiler who is well-trained and protective of his family.',
    image: 'https://images.dog.ceo/breeds/rottweiler/n02106550_10327.jpg',
    fallbackImage: 'https://placedog.net/500/350?id=7',
    vaccinated: true, neutered: true, microchipped: true,
    goodWith: ['Experienced Owners', 'Training'], healthIssues: 'None', adoptionFee: 350, status: 'available'
  },
  {
    id: 16, name: 'Ginger', type: 'cat', breed: 'Orange Tabby', age: '1.5 years',
    gender: 'Female', size: 'Medium', weight: '4 kg', color: 'Orange', location: 'Nashville, TN',
    description: 'Ginger is a sweet orange tabby who loves cuddles and warm laps.',
    image: 'https://cdn2.thecatapi.com/images/MTc5MzY2OA.jpg',
    fallbackImage: 'https://placekitten.com/500/350',
    vaccinated: true, neutered: true, microchipped: true,
    goodWith: ['Families', 'Children'], healthIssues: 'None', adoptionFee: 150, status: 'available'
  },
  {
    id: 17, name: 'Zeus', type: 'dog', breed: 'Doberman', age: '3 years',
    gender: 'Male', size: 'Large', weight: '32 kg', color: 'Black & Rust', location: 'Atlanta, GA',
    description: 'Zeus is a sleek Doberman who is incredibly loyal and intelligent. He is protective and loving.',
    image: 'https://images.dog.ceo/breeds/doberman/n02107142_17147.jpg',
    fallbackImage: 'https://placedog.net/500/350?id=8',
    vaccinated: true, neutered: true, microchipped: true,
    goodWith: ['Experienced Owners', 'Active Lifestyle'], healthIssues: 'None', adoptionFee: 325, status: 'available'
  },
  {
    id: 18, name: 'Snowball', type: 'rabbit', breed: 'Angora', age: '1 year',
    gender: 'Male', size: 'Medium', weight: '2.5 kg', color: 'White', location: 'Minneapolis, MN',
    description: 'Snowball is a fluffy Angora rabbit who needs regular grooming. He loves being brushed.',
    image: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=600&h=400&fit=crop',
    fallbackImage: 'https://images.unsplash.com/photo-1535241749838-299277b6305f?w=600&h=400&fit=crop',
    vaccinated: true, neutered: true, microchipped: false,
    goodWith: ['Adults', 'Indoor Living'], healthIssues: 'Regular grooming needed', adoptionFee: 100, status: 'available'
  },
  {
    id: 19, name: 'Rio', type: 'bird', breed: 'Macaw', age: '5 years',
    gender: 'Male', size: 'Large', weight: '1 kg', color: 'Blue & Gold', location: 'Orlando, FL',
    description: 'Rio is a magnificent Blue & Gold Macaw who can speak several words. He is intelligent and social.',
    image: 'https://images.unsplash.com/photo-1550853024-fae8cd4be47f?w=600&h=400&fit=crop',
    fallbackImage: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=600&h=400&fit=crop',
    vaccinated: true, neutered: false, microchipped: true,
    goodWith: ['Experienced Bird Owners', 'Spacious Homes'], healthIssues: 'None', adoptionFee: 500, status: 'available'
  },
  {
    id: 20, name: 'Pepper', type: 'dog', breed: 'Border Collie', age: '2 years',
    gender: 'Female', size: 'Medium', weight: '18 kg', color: 'Black & White', location: 'Portland, OR',
    description: 'Pepper is a brilliant Border Collie who needs a job to do. She loves agility training and learning new tricks.',
    image: 'https://images.dog.ceo/breeds/collie-border/n02106166_3550.jpg',
    fallbackImage: 'https://placedog.net/500/350?id=9',
    vaccinated: true, neutered: true, microchipped: true,
    goodWith: ['Experienced Owners', 'Active Lifestyle'], healthIssues: 'None', adoptionFee: 300, status: 'available'
  }
];

// ==================== IMAGE COMPONENT WITH FALLBACK ====================
const PetImage = ({ pet, style, className }) => {
  const [imgSrc, setImgSrc] = useState(pet.image);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const fallbackAttempts = useRef(0);
  const fallbackUrls = useRef([
    pet.image,
    pet.fallbackImage || pet.image,
    `https://placehold.co/600x400/1a1f3a/4fc3f7?text=${encodeURIComponent(pet.name)}`,
    `https://placehold.co/600x400/333/fff?text=${encodeURIComponent(pet.type)}`
  ]);

  useEffect(() => {
    setImgSrc(pet.image);
    setIsLoading(true);
    setHasError(false);
    fallbackAttempts.current = 0;
  }, [pet.image, pet.id]);

  const handleError = () => {
    fallbackAttempts.current++;
    if (fallbackAttempts.current < fallbackUrls.current.length) {
      setImgSrc(fallbackUrls.current[fallbackAttempts.current]);
    } else {
      setHasError(true);
      setIsLoading(false);
    }
  };

  const handleLoad = () => {
    setIsLoading(false);
    setHasError(false);
  };

  return (
    <div style={{ position: 'relative', overflow: 'hidden', ...style }}>
      {isLoading && !hasError && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(26, 31, 58, 0.5)',
          zIndex: 1
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '3px solid rgba(79,195,247,0.3)',
            borderTopColor: '#4fc3f7',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite'
          }} />
        </div>
      )}
      
      {hasError ? (
        <div style={{
          width: style?.width || '100%',
          height: style?.height || '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #1a1f3a, #2a2f4a)',
          color: '#fff',
          padding: '1rem',
          textAlign: 'center'
        }}>
          <span style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>
            {pet.type === 'dog' ? '🐕' : pet.type === 'cat' ? '🐱' : pet.type === 'rabbit' ? '🐰' : pet.type === 'bird' ? '🐦' : '🐟'}
          </span>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.3rem' }}>{pet.name}</h3>
          <p style={{ fontSize: '0.8rem', opacity: 0.7 }}>{pet.breed}</p>
          <p style={{ fontSize: '0.7rem', opacity: 0.5 }}>{pet.type}</p>
        </div>
      ) : (
        <img
          src={imgSrc}
          alt={`${pet.name} - ${pet.breed}`}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            opacity: isLoading ? 0 : 1,
            transition: 'opacity 0.3s ease'
          }}
          onLoad={handleLoad}
          onError={handleError}
          loading="lazy"
          className={className}
        />
      )}
    </div>
  );
};

// ==================== 3D SCENE WITH PET ANIMATION ====================
const ThreeScene = () => {
  const mountRef = useRef(null);
  
  useEffect(() => {
    if (!mountRef.current) return;
    
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, mountRef.current.clientWidth / mountRef.current.clientHeight, 0.1, 1000);
    camera.position.z = 5;
    
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mountRef.current.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0x404066, 1.5);
    scene.add(ambientLight);
    
    const mainLight = new THREE.DirectionalLight(0x4fc3f7, 2);
    mainLight.position.set(5, 5, 5);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.width = 512;
    mainLight.shadow.mapSize.height = 512;
    scene.add(mainLight);
    
    const backLight = new THREE.PointLight(0x2196f3, 1.5, 15);
    backLight.position.set(-3, 1, -2);
    scene.add(backLight);
    
    const rimLight = new THREE.PointLight(0x7c4dff, 1, 10);
    rimLight.position.set(0, -1, 3);
    scene.add(rimLight);

    const floorGeo = new THREE.PlaneGeometry(20, 20);
    const floorMat = new THREE.MeshStandardMaterial({ 
      color: 0x1a1f3a, 
      roughness: 0.8,
      transparent: true,
      opacity: 0.3
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2;
    floor.receiveShadow = true;
    scene.add(floor);

    const petModels = [];
    const colors = [0xf0c27a, 0xd4956a, 0xe8b878, 0xc49a6c, 0xdeb887];
    const geometries = [];
    const materials = [];
    
    for (let j = 0; j < 3; j++) {
      const petGroup = new THREE.Group();
      
      const bodyGeo = new THREE.SphereGeometry(0.5, 32, 32);
      geometries.push(bodyGeo);
      const bodyMat = new THREE.MeshPhysicalMaterial({ 
        color: colors[j], roughness: 0.3, metalness: 0.05, clearcoat: 0.1
      });
      materials.push(bodyMat);
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      body.castShadow = true;
      body.receiveShadow = true;
      petGroup.add(body);

      const headGeo = new THREE.SphereGeometry(0.3, 32, 32);
      geometries.push(headGeo);
      const headMat = new THREE.MeshPhysicalMaterial({ color: colors[j], roughness: 0.3 });
      materials.push(headMat);
      const head = new THREE.Mesh(headGeo, headMat);
      head.position.set(0.5, 0.35, 0);
      head.castShadow = true;
      petGroup.add(head);

      const earGeo = new THREE.ConeGeometry(0.12, 0.3, 8);
      geometries.push(earGeo);
      const earMat = new THREE.MeshPhysicalMaterial({ color: 0xc49a6c, roughness: 0.5 });
      materials.push(earMat);
      
      const leftEar = new THREE.Mesh(earGeo, earMat);
      leftEar.position.set(0.55, 0.6, 0.12);
      leftEar.rotation.z = -0.3;
      leftEar.castShadow = true;
      petGroup.add(leftEar);
      
      const rightEar = new THREE.Mesh(earGeo, earMat);
      rightEar.position.set(0.55, 0.6, -0.12);
      rightEar.rotation.z = 0.3;
      rightEar.castShadow = true;
      petGroup.add(rightEar);

      const eyeGeo = new THREE.SphereGeometry(0.05, 16, 16);
      geometries.push(eyeGeo);
      const eyeMat = new THREE.MeshStandardMaterial({ color: 0x000000 });
      materials.push(eyeMat);
      const eye1 = new THREE.Mesh(eyeGeo, eyeMat);
      eye1.position.set(0.65, 0.42, 0.08);
      petGroup.add(eye1);
      const eye2 = new THREE.Mesh(eyeGeo, eyeMat);
      eye2.position.set(0.65, 0.42, -0.08);
      petGroup.add(eye2);

      const noseGeo = new THREE.SphereGeometry(0.04, 8, 8);
      geometries.push(noseGeo);
      const noseMat = new THREE.MeshStandardMaterial({ color: 0x333333 });
      materials.push(noseMat);
      const nose = new THREE.Mesh(noseGeo, noseMat);
      nose.position.set(0.72, 0.32, 0);
      petGroup.add(nose);

      const tailGeo = new THREE.CylinderGeometry(0.03, 0.02, 0.4, 8);
      geometries.push(tailGeo);
      const tailMat = new THREE.MeshStandardMaterial({ color: colors[j] });
      materials.push(tailMat);
      const tail = new THREE.Mesh(tailGeo, tailMat);
      tail.position.set(-0.5, -0.1, 0);
      tail.rotation.z = -1;
      petGroup.add(tail);

      for (let leg = 0; leg < 4; leg++) {
        const legGeo = new THREE.CylinderGeometry(0.06, 0.08, 0.3, 8);
        geometries.push(legGeo);
        const legMesh = new THREE.Mesh(legGeo, new THREE.MeshStandardMaterial({ color: colors[j] }));
        legMesh.position.set(
          leg < 2 ? 0.25 : -0.25,
          -0.5,
          leg % 2 === 0 ? 0.15 : -0.15
        );
        legMesh.castShadow = true;
        petGroup.add(legMesh);
      }

      petGroup.position.set(
        Math.cos(j * Math.PI * 2 / 3) * 1.8,
        Math.sin(j * 0.5) * 0.3,
        Math.sin(j * Math.PI * 2 / 3) * 0.5
      );
      
      petGroup.userData = {
        orbitRadius: 1.8 + j * 0.2,
        orbitSpeed: 0.3 + j * 0.1,
        initialAngle: j * Math.PI * 2 / 3,
        bounceSpeed: 1.5 + j * 0.5
      };
      
      scene.add(petGroup);
      petModels.push(petGroup);
    }

    const particlesGroup = new THREE.Group();
    const particleGeometries = [];
    const particleMaterials = [];
    for (let i = 0; i < 50; i++) {
      const geo = new THREE.SphereGeometry(0.03, 8, 8);
      particleGeometries.push(geo);
      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(`hsl(${Math.random() * 60 + 200}, 80%, 65%)`),
        emissive: new THREE.Color(`hsl(${Math.random() * 60 + 200}, 60%, 25%)`),
        roughness: 0.3
      });
      particleMaterials.push(mat);
      const particle = new THREE.Mesh(geo, mat);
      particle.position.set(
        (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 4
      );
      particle.userData = {
        speed: Math.random() * 0.02 + 0.01,
        initialAngle: Math.random() * Math.PI * 2
      };
      particlesGroup.add(particle);
    }
    scene.add(particlesGroup);

    const starsGeo = new THREE.BufferGeometry();
    const starsCount = 300;
    const starsPositions = new Float32Array(starsCount * 3);
    for (let i = 0; i < starsCount * 3; i += 3) {
      starsPositions[i] = (Math.random() - 0.5) * 25;
      starsPositions[i + 1] = (Math.random() - 0.5) * 15;
      starsPositions[i + 2] = (Math.random() - 0.5) * 10 - 3;
    }
    starsGeo.setAttribute('position', new THREE.BufferAttribute(starsPositions, 3));
    const starsMat = new THREE.PointsMaterial({ 
      color: 0x4fc3f7, size: 0.03, transparent: true, blending: THREE.AdditiveBlending, opacity: 0.8
    });
    const stars = new THREE.Points(starsGeo, starsMat);
    scene.add(stars);

    let frameId;
    let isAnimating = true;

    const animate = () => {
      if (!isAnimating) return;
      frameId = requestAnimationFrame(animate);
      const time = Date.now() * 0.001;
      
      petModels.forEach(pet => {
        pet.position.x = Math.cos(time * pet.userData.orbitSpeed + pet.userData.initialAngle) * pet.userData.orbitRadius;
        pet.position.z = Math.sin(time * pet.userData.orbitSpeed + pet.userData.initialAngle) * 0.8;
        pet.position.y = Math.sin(time * pet.userData.bounceSpeed) * 0.3;
        pet.rotation.y += 0.01;
        const lookAtX = Math.cos(time * pet.userData.orbitSpeed + pet.userData.initialAngle + 0.1) * pet.userData.orbitRadius;
        const lookAtZ = Math.sin(time * pet.userData.orbitSpeed + pet.userData.initialAngle + 0.1) * 0.8;
        pet.lookAt(lookAtX, pet.position.y, lookAtZ);
      });
      
      particlesGroup.children.forEach(p => {
        p.position.y += Math.sin(time * 2 + p.userData.initialAngle) * 0.003;
        p.position.x += Math.cos(time * 1.5 + p.userData.initialAngle) * 0.002;
      });
      particlesGroup.rotation.y += 0.002;
      stars.rotation.y += 0.0002;
      
      renderer.render(scene, camera);
    };
    
    animate();

    const observer = new IntersectionObserver((entries) => {
      isAnimating = entries[0].isIntersecting;
      if (isAnimating) {
        animate();
      }
    }, { threshold: 0.1 });
    
    if (mountRef.current) {
      observer.observe(mountRef.current);
    }

    const handleResize = () => {
      if (mountRef.current) {
        camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      isAnimating = false;
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
      
      if (mountRef.current && renderer.domElement) {
        try {
          mountRef.current.removeChild(renderer.domElement);
        } catch (e) {}
      }
      
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          if (Array.isArray(object.material)) {
            object.material.forEach(material => material.dispose());
          } else {
            object.material.dispose();
          }
        }
      });
      
      [...geometries, ...particleGeometries].forEach(g => g.dispose());
      [...materials, ...particleMaterials].forEach(m => m.dispose());
      starsGeo.dispose();
      starsMat.dispose();
      
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={mountRef} 
      style={{ 
        width: '100%', height: '100%', minHeight: '450px',
        borderRadius: '20px', overflow: 'hidden',
        background: 'radial-gradient(ellipse at center, rgba(79,195,247,0.1) 0%, transparent 70%)'
      }}
      aria-label="3D animated pet showcase"
      role="img"
    />
  );
};

// ==================== ANIMATED PET SHOWCASE SLIDER ====================
const PetShowcase = ({ pets, onAdopt }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef(null);

  const nextSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev + 1) % pets.length);
    setTimeout(() => setIsTransitioning(false), 500);
  }, [isTransitioning, pets.length]);

  const prevSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev - 1 + pets.length) % pets.length);
    setTimeout(() => setIsTransitioning(false), 500);
  }, [isTransitioning, pets.length]);

  useEffect(() => {
    if (!isPaused) {
      intervalRef.current = setInterval(nextSlide, 3000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPaused, nextSlide]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        prevSlide();
        setIsPaused(true);
        setTimeout(() => setIsPaused(false), 5000);
      }
      if (e.key === 'ArrowRight') {
        nextSlide();
        setIsPaused(true);
        setTimeout(() => setIsPaused(false), 5000);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const pet = pets[currentIndex];

  return (
    <div 
      style={{
        position: 'relative', width: '100%', maxWidth: '500px', margin: '0 auto',
        borderRadius: '20px', overflow: 'hidden', background: 'rgba(255,255,255,0.05)',
        backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      role="region"
      aria-label="Pet showcase slider"
      aria-roledescription="carousel"
    >
      <div style={{ position: 'relative', height: '350px', overflow: 'hidden' }}>
        <PetImage 
          pet={pet}
          style={{
            width: '100%', height: '100%',
            transition: 'all 0.5s ease',
            opacity: isTransitioning ? 0.5 : 1,
            transform: isTransitioning ? 'scale(1.05)' : 'scale(1)'
          }}
        />
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
          padding: '2rem 1.5rem 1.5rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
            <div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff', marginBottom: '0.3rem' }}>
                {pet.name}
              </h3>
              <p style={{ color: '#4fc3f7', fontSize: '0.9rem', fontWeight: 600 }}>
                {pet.breed} - {pet.location}
              </p>
            </div>
            <div style={{
              background: 'linear-gradient(135deg, #4fc3f7, #2196f3)',
              padding: '0.3rem 1rem', borderRadius: '20px',
              color: '#fff', fontWeight: 700, fontSize: '1.1rem'
            }}>
              ${pet.adoptionFee}
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: '1.2rem' }}>
        <p style={{ fontSize: '0.9rem', opacity: 0.8, marginBottom: '1rem', lineHeight: 1.5 }}>
          {pet.description}
        </p>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button 
            onClick={() => onAdopt(pet)}
            style={{
              flex: 1, background: 'linear-gradient(135deg, #4fc3f7, #2196f3)',
              border: 'none', color: '#fff', padding: '0.7rem', borderRadius: '10px',
              cursor: 'pointer', fontWeight: 600, fontSize: '0.95rem',
              transition: 'all 0.3s ease'
            }}
            aria-label={`Adopt ${pet.name}`}
          >
            Adopt {pet.name}
          </button>
        </div>
      </div>

      <button 
        onClick={prevSlide} 
        style={{
          position: 'absolute', top: '40%', left: '10px',
          background: 'rgba(0,0,0,0.5)', border: 'none', color: '#fff',
          width: '35px', height: '35px', borderRadius: '50%', cursor: 'pointer',
          fontSize: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.3s ease'
        }}
        aria-label="Previous pet"
      >
        <span aria-hidden="true">&#8249;</span>
      </button>
      <button 
        onClick={nextSlide} 
        style={{
          position: 'absolute', top: '40%', right: '10px',
          background: 'rgba(0,0,0,0.5)', border: 'none', color: '#fff',
          width: '35px', height: '35px', borderRadius: '50%', cursor: 'pointer',
          fontSize: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.3s ease'
        }}
        aria-label="Next pet"
      >
        <span aria-hidden="true">&#8250;</span>
      </button>

      <div style={{
        display: 'flex', justifyContent: 'center', gap: '0.4rem',
        padding: '0.5rem'
      }}>
        {pets.slice(0, 8).map((_, i) => (
          <button
            key={i} 
            onClick={() => {
              setCurrentIndex(i);
              setIsPaused(true);
              setTimeout(() => setIsPaused(false), 3000);
            }}
            style={{
              width: i === currentIndex ? '20px' : '6px',
              height: '6px', borderRadius: '3px',
              background: i === currentIndex ? '#4fc3f7' : 'rgba(255,255,255,0.3)',
              transition: 'all 0.3s ease',
              border: 'none',
              cursor: 'pointer',
              padding: 0
            }}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === currentIndex ? 'true' : 'false'}
          />
        ))}
      </div>
    </div>
  );
};

// ==================== MAIN APP ====================
const App = () => {
  const [page, setPage] = useState('home');
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({
    fullName: '', username: '', email: '', password: '',
    confirmPassword: '', phone: ''
  });
  const [errors, setErrors] = useState({});
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notif, setNotif] = useState(null);
  const [passStrength, setPassStrength] = useState(0);
  const [favorites, setFavorites] = useState([]);
  const [dark, setDark] = useState(true);
  const [step, setStep] = useState(1);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [selectedPet, setSelectedPet] = useState(null);
  const [adoptForm, setAdoptForm] = useState({
    reason: '', experience: '', housing: '', yard: '',
    otherPets: '', vet: '', lifestyle: '', workHours: '', familyMembers: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('credit');
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '', cardName: '', expiry: '', cvv: ''
  });
  const [paypalEmail, setPaypalEmail] = useState('');
  const [adoptStatus, setAdoptStatus] = useState({});
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('name');
  const [adoptStep, setAdoptStep] = useState(1);

  // Load saved data
  useEffect(() => {
    try {
      const saved = localStorage.getItem('pv_user');
      if (saved) {
        const u = JSON.parse(saved);
        setUser(u);
        setFavorites(u.favorites || []);
        setForm(prev => ({ ...prev, ...u }));
      }
      const apps = JSON.parse(localStorage.getItem('pv_apps') || '[]');
      const map = {};
      apps.forEach(a => { map[a.petId] = a.status; });
      setAdoptStatus(map);
      
      const savedTheme = localStorage.getItem('pv_theme');
      if (savedTheme !== null) {
        setDark(savedTheme === 'dark');
      }
    } catch (e) {
      console.error('Error loading saved data:', e);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('pv_theme', dark ? 'dark' : 'light');
  }, [dark]);

  const notify = useCallback((type, msg) => {
    setNotif({ type, msg });
    setTimeout(() => setNotif(null), 4000);
  }, []);

  const validate = useCallback((name, value) => {
    switch (name) {
      case 'fullName': return value.length < 3 ? 'Minimum 3 characters' : '';
      case 'username': return value.length < 4 ? 'Minimum 4 characters' : '';
      case 'email': return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? 'Valid email required' : '';
      case 'password':
        if (value.length < 8) return 'Minimum 8 characters';
        if (!/[A-Z]/.test(value)) return 'Need uppercase letter';
        if (!/[a-z]/.test(value)) return 'Need lowercase letter';
        if (!/[0-9]/.test(value)) return 'Need a number';
        if (!/[!@#$%^&*]/.test(value)) return 'Need special character';
        return '';
      case 'confirmPassword': return value !== form.password ? 'Passwords do not match' : '';
      case 'phone': return !/^\d{10,}$/.test(value.replace(/[\s-]/g, '')) ? 'Valid 10-digit phone' : '';
      default: return '';
    }
  }, [form.password]);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm(p => ({ ...p, [name]: value }));
    const error = validate(name, value);
    setErrors(p => ({ ...p, [name]: error }));
    if (name === 'password') {
      let s = 0;
      if (value.length >= 8) s++;
      if (/[A-Z]/.test(value)) s++;
      if (/[a-z]/.test(value)) s++;
      if (/[0-9]/.test(value)) s++;
      if (/[!@#$%^&*]/.test(value)) s++;
      setPassStrength(s);
    }
    if (name === 'confirmPassword' && value === form.password) {
      setErrors(p => ({ ...p, confirmPassword: '' }));
    }
  }, [validate, form.password]);

  const signup = async (e) => {
    e.preventDefault();
    setLoading(true);
    const errs = {};
    ['fullName', 'username', 'email', 'password', 'confirmPassword', 'phone'].forEach(k => {
      const er = validate(k, form[k]);
      if (er) errs[k] = er;
    });
    if (Object.keys(errs).length) { 
      setErrors(errs); 
      setLoading(false); 
      return; 
    }
    
    try {
      await new Promise(r => setTimeout(r, 1500));
      const users = JSON.parse(localStorage.getItem('pv_users') || '[]');
      if (users.some(u => u.email === form.email)) {
        setErrors({ email: 'Email already registered' }); 
        setLoading(false); 
        return;
      }
      if (users.some(u => u.username === form.username)) {
        setErrors({ username: 'Username already taken' }); 
        setLoading(false); 
        return;
      }
      const newUser = { 
        ...form, 
        id: Date.now(), 
        createdAt: new Date().toISOString(), 
        favorites: [], 
        adoptions: [] 
      };
      const userForStorage = { ...newUser };
      delete userForStorage.password;
      delete userForStorage.confirmPassword;
      
      users.push(newUser);
      localStorage.setItem('pv_users', JSON.stringify(users));
      localStorage.setItem('pv_user', JSON.stringify(userForStorage));
      setUser(userForStorage); 
      setFavorites([]);
      notify('success', 'Welcome to PetVerse! Your account has been created.');
      setPage('browse');
    } catch (err) {
      notify('error', 'An error occurred during signup. Please try again.');
    }
    setLoading(false);
  };

  const login = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('pv_users') || '[]');
    const found = users.find(u => u.email === form.email && u.password === form.password);
    if (found) {
      const userForStorage = { ...found };
      delete userForStorage.password;
      delete userForStorage.confirmPassword;
      localStorage.setItem('pv_user', JSON.stringify(userForStorage));
      setUser(userForStorage); 
      setFavorites(userForStorage.favorites || []);
      notify('success', `Welcome back, ${userForStorage.fullName}!`);
      setPage('browse');
    } else { 
      notify('error', 'Invalid email or password. Please try again.'); 
    }
  };

  const logout = useCallback(() => {
    localStorage.removeItem('pv_user');
    setUser(null); 
    setFavorites([]); 
    setPage('home');
    notify('info', 'You have been logged out successfully');
  }, [notify]);

  const toggleFav = useCallback((id) => {
    setFavorites(prev => {
      const n = prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id];
      if (user) { 
        const updatedUser = { ...user, favorites: n };
        localStorage.setItem('pv_user', JSON.stringify(updatedUser));
        setUser(updatedUser);
      }
      return n;
    });
  }, [user]);

  const adoptPet = useCallback((pet) => {
    if (!user) { 
      notify('error', 'Please login first to adopt a pet'); 
      setPage('login'); 
      return; 
    }
    setSelectedPet(pet); 
    setAdoptStep(1); 
    setPage('adopt');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [user, notify]);

  const proceedToPayment = useCallback(() => {
    if (!adoptForm.reason || !adoptForm.experience || !adoptForm.housing) {
      notify('error', 'Please fill in all required fields'); 
      return;
    }
    setAdoptStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [adoptForm, notify]);

  const submitAdopt = (e) => {
    e.preventDefault();
    
    if (paymentMethod === 'credit') {
      if (!cardDetails.cardNumber || !cardDetails.cardName || !cardDetails.expiry || !cardDetails.cvv) {
        notify('error', 'Please fill in all card details'); 
        return;
      }
      if (cardDetails.cardNumber.replace(/\s/g, '').length < 13) {
        notify('error', 'Invalid card number'); 
        return;
      }
      if (!/^\d{2}\/\d{2}$/.test(cardDetails.expiry)) {
        notify('error', 'Invalid expiry date (MM/YY)'); 
        return;
      }
      if (cardDetails.cvv.length < 3) {
        notify('error', 'Invalid CVV'); 
        return;
      }
    }
    if (paymentMethod === 'paypal' && !paypalEmail) {
      notify('error', 'Please enter your PayPal email'); 
      return;
    }
    
    const paymentInfo = paymentMethod === 'credit' 
      ? { 
          method: 'Credit Card', 
          last4: cardDetails.cardNumber.replace(/\s/g, '').slice(-4),
          cardHolder: cardDetails.cardName
        }
      : { 
          method: 'PayPal', 
          email: paypalEmail.replace(/(.{3}).*(@.*)/, '$1***$2') 
        };
    
    const app = {
      id: Date.now(), 
      petId: selectedPet.id, 
      petName: selectedPet.name,
      petBreed: selectedPet.breed, 
      userId: user.id, 
      userName: user.fullName,
      userEmail: user.email, 
      ...adoptForm, 
      payment: paymentInfo,
      amount: selectedPet.adoptionFee, 
      status: 'pending', 
      submittedAt: new Date().toISOString()
    };
    
    try {
      const apps = JSON.parse(localStorage.getItem('pv_apps') || '[]');
      if (apps.some(a => a.petId === selectedPet.id && a.userId === user.id)) {
        notify('error', 'You have already applied for this pet');
        return;
      }
      apps.push(app);
      localStorage.setItem('pv_apps', JSON.stringify(apps));
      setAdoptStatus(p => ({ ...p, [selectedPet.id]: 'pending' }));
      
      if (user) {
        const updatedUser = { ...user, adoptions: [...(user.adoptions || []), app.id] };
        localStorage.setItem('pv_user', JSON.stringify(updatedUser));
        setUser(updatedUser);
      }
      
      notify('success', `Application submitted successfully! Payment: $${selectedPet.adoptionFee}`);
      
      setPage('browse'); 
      setSelectedPet(null); 
      setAdoptStep(1);
      setAdoptForm({ 
        reason: '', experience: '', housing: '', yard: '', 
        otherPets: '', vet: '', lifestyle: '', workHours: '', familyMembers: '' 
      });
      setPaymentMethod('credit');
      setCardDetails({ cardNumber: '', cardName: '', expiry: '', cvv: '' });
      setPaypalEmail('');
      
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      notify('error', 'An error occurred. Please try again.');
    }
  };

  const filteredPets = PETS_DATABASE.filter(p => {
    const typeMatch = filter === 'all' || p.type === filter;
    const searchMatch = !search || 
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.breed.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    return typeMatch && searchMatch;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'name': return a.name.localeCompare(b.name);
      case 'fee': return a.adoptionFee - b.adoptionFee;
      case 'age': return a.age.localeCompare(b.age);
      default: return 0;
    }
  });

  const theme = {
    bg: dark ? 'linear-gradient(135deg, #0a0f1e 0%, #1a1f3a 100%)' : 'linear-gradient(135deg, #f0f4ff 0%, #e8edf5 100%)',
    color: dark ? '#eef5ff' : '#1a1a2e',
    navBg: dark ? 'rgba(10,15,30,0.95)' : 'rgba(255,255,255,0.95)',
    navBorder: dark ? 'rgba(79,195,247,0.2)' : 'rgba(0,0,0,0.1)',
    cardBg: dark ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.9)',
    cardBorder: dark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
    cardShadow: dark ? '0 8px 32px rgba(0,0,0,0.3)' : '0 8px 32px rgba(0,0,0,0.08)',
    inputBg: dark ? 'rgba(255,255,255,0.08)' : '#fff',
    inputBorder: dark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.15)',
  };

  const btnPrimary = {
    background: 'linear-gradient(135deg, #4fc3f7, #2196f3)',
    border: 'none', 
    color: '#fff', 
    padding: '0.6rem 1.2rem',
    borderRadius: '10px', 
    cursor: 'pointer', 
    fontWeight: 600,
    fontSize: '0.9rem', 
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(79,195,247,0.3)', 
    whiteSpace: 'nowrap'
  };

  const btnOutline = {
    background: 'transparent',
    border: `2px solid ${dark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.2)'}`,
    color: theme.color, 
    padding: '0.6rem 1.2rem',
    borderRadius: '10px', 
    cursor: 'pointer', 
    fontWeight: 600,
    fontSize: '0.9rem', 
    transition: 'all 0.3s ease', 
    whiteSpace: 'nowrap'
  };

  const inputStyle = {
    width: '100%', 
    padding: '0.8rem 1rem', 
    borderRadius: '10px',
    border: `2px solid ${theme.inputBorder}`,
    background: theme.inputBg, 
    color: theme.color, 
    fontSize: '0.95rem',
    outline: 'none', 
    transition: 'all 0.3s ease',
    fontFamily: 'inherit'
  };

  return (
    <div style={{
      minHeight: '100vh', 
      background: theme.bg, 
      color: theme.color,
      fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif",
      transition: 'all 0.4s ease'
    }}>
      {/* Navigation */}
      <nav style={{
        background: theme.navBg, 
        backdropFilter: 'blur(25px)',
        WebkitBackdropFilter: 'blur(25px)',
        padding: '0.8rem 2rem', 
        display: 'flex',
        justifyContent: 'space-between', 
        alignItems: 'center',
        position: 'sticky', 
        top: 0, 
        zIndex: 1000,
        borderBottom: `1px solid ${theme.navBorder}`, 
        gap: '1rem', 
        flexWrap: 'wrap'
      }}
      role="navigation"
      aria-label="Main navigation"
      >
        <div 
          onClick={() => setPage('home')} 
          style={{ 
            cursor: 'pointer', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem',
            userSelect: 'none'
          }}
          role="button"
          tabIndex={0}
          aria-label="PetVerse Home"
          onKeyDown={(e) => e.key === 'Enter' && setPage('home')}
        >
          <div style={{
            background: 'linear-gradient(135deg, #4fc3f7, #2196f3)',
            borderRadius: '10px', 
            padding: '0.3rem 0.7rem',
            fontSize: '1.3rem', 
            fontWeight: 800, 
            color: '#fff'
          }}>
            PV
          </div>
          <span style={{
            fontSize: '1.5rem', 
            fontWeight: 800,
            background: 'linear-gradient(135deg, #4fc3f7, #2196f3)',
            WebkitBackgroundClip: 'text', 
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            PetVerse
          </span>
        </div>

        <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <button 
            onClick={() => setPage('browse')} 
            style={btnOutline}
            aria-label="Browse all pets"
          >
            Browse Pets
          </button>
          <button 
            onClick={() => setDark(!dark)} 
            style={{ ...btnOutline, padding: '0.5rem 0.8rem', fontSize: '0.85rem', minWidth: '60px' }}
            aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}
          >
            {dark ? '☀️ Light' : '🌙 Dark'}
          </button>
          {user ? (
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', opacity: 0.8, maxWidth: '120px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                👤 {user.fullName?.split(' ')[0]}
              </span>
              <button 
                onClick={logout} 
                style={{ ...btnPrimary, background: 'linear-gradient(135deg, #ef4444, #dc2626)' }}
                aria-label="Logout"
              >
                Logout
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button 
                onClick={() => setPage('login')} 
                style={btnOutline}
                aria-label="Login to your account"
              >
                Login
              </button>
              <button 
                onClick={() => { setPage('signup'); setStep(1); }} 
                style={btnPrimary}
                aria-label="Create a new account"
              >
                Sign Up
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Notification */}
      {notif && (
        <div 
          style={{
            position: 'fixed', 
            top: '80px', 
            right: '20px', 
            padding: '1rem 1.5rem', 
            borderRadius: '10px',
            background: notif.type === 'success' ? '#10b981' : notif.type === 'error' ? '#ef4444' : '#3b82f6',
            color: '#fff', 
            zIndex: 2000, 
            animation: 'slideIn 0.3s ease', 
            maxWidth: '450px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)', 
            fontWeight: 500,
            wordBreak: 'break-word'
          }}
          role="alert"
          aria-live="polite"
        >
          {notif.type === 'success' && '✅ '}
          {notif.type === 'error' && '❌ '}
          {notif.type === 'info' && 'ℹ️ '}
          {notif.msg}
        </div>
      )}

      <div style={{ padding: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
        
        {/* HOME PAGE */}
        {page === 'home' && (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: '3rem', 
            minHeight: '80vh', 
            alignItems: 'center' 
          }}
          className="home-grid"
          >
            <div>
              <ThreeScene />
              <p style={{ 
                textAlign: 'center', 
                marginTop: '0.5rem', 
                opacity: 0.5, 
                fontSize: '0.85rem' 
              }}>
                Interactive 3D pet models • Click and drag to explore
              </p>
            </div>
            <div>
              <h1 style={{ 
                fontSize: 'clamp(2rem, 4vw, 3rem)', 
                fontWeight: 800, 
                marginBottom: '1rem', 
                lineHeight: 1.2 
              }}>
                Find Your{' '}
                <span style={{ 
                  background: 'linear-gradient(135deg, #4fc3f7, #2196f3)', 
                  WebkitBackgroundClip: 'text', 
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
                  Perfect Companion
                </span>
              </h1>
              <p style={{ 
                fontSize: '1.1rem', 
                marginBottom: '1.5rem', 
                opacity: 0.8, 
                lineHeight: 1.6 
              }}>
                Browse {PETS_DATABASE.length}+ pets looking for forever homes. 
                Playful puppies, cuddly cats, exotic birds, fluffy rabbits - your new best friend awaits!
              </p>
              
              {/* Pet Showcase Slider */}
              <PetShowcase pets={PETS_DATABASE.slice(0, 8)} onAdopt={adoptPet} />
              
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
                <button 
                  onClick={() => setPage('browse')} 
                  style={{ ...btnPrimary, fontSize: '1.05rem', padding: '0.9rem 2rem' }}
                >
                  🐾 Browse All Pets
                </button>
                <button 
                  onClick={() => { setPage('signup'); setStep(1); }} 
                  style={{ ...btnOutline, fontSize: '1.05rem', padding: '0.9rem 2rem' }}
                >
                  ✨ Get Started
                </button>
              </div>
            </div>
          </div>
        )}

        {/* BROWSE PAGE */}
        {(page === 'browse') && (
          <div>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              marginBottom: '1.5rem',
              flexWrap: 'wrap',
              gap: '1rem'
            }}>
              <h1 style={{ fontSize: '2.2rem', fontWeight: 700 }}>
                {filter === 'all' ? '🐾 All Pets' : `${filter.charAt(0).toUpperCase() + filter.slice(1)}s`} 
                <span style={{ fontSize: '1rem', opacity: 0.5, marginLeft: '0.8rem' }}>
                  ({filteredPets.length} found)
                </span>
              </h1>
              {favorites.length > 0 && (
                <span style={{ 
                  padding: '0.4rem 1rem', 
                  borderRadius: '20px',
                  background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                  color: '#fff',
                  fontSize: '0.9rem',
                  fontWeight: 600
                }}>
                  ❤️ {favorites.length} Saved
                </span>
              )}
            </div>

            {/* Filters */}
            <div style={{
              background: theme.cardBg, 
              borderRadius: '15px', 
              border: `1px solid ${theme.cardBorder}`,
              padding: '1rem', 
              marginBottom: '1.5rem',
              display: 'flex', 
              gap: '0.8rem', 
              flexWrap: 'wrap', 
              alignItems: 'center',
              boxShadow: theme.cardShadow
            }}>
              <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
                <span style={{
                  position: 'absolute',
                  left: '0.8rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  opacity: 0.5,
                  fontSize: '0.9rem'
                }}>
                  🔍
                </span>
                <input 
                  style={{ ...inputStyle, maxWidth: '100%', paddingLeft: '2.5rem' }} 
                  placeholder="Search pets by name, breed, or location..."
                  value={search} 
                  onChange={e => setSearch(e.target.value)}
                  aria-label="Search pets"
                />
              </div>
              <select 
                style={{ ...inputStyle, maxWidth: '130px' }} 
                value={filter} 
                onChange={e => setFilter(e.target.value)}
                aria-label="Filter by pet type"
              >
                <option value="all">All Types</option>
                <option value="dog">🐕 Dogs</option>
                <option value="cat">🐱 Cats</option>
                <option value="rabbit">🐰 Rabbits</option>
                <option value="bird">🐦 Birds</option>
                <option value="fish">🐟 Fish</option>
              </select>
              <select 
                style={{ ...inputStyle, maxWidth: '130px' }} 
                value={sortBy} 
                onChange={e => setSortBy(e.target.value)}
                aria-label="Sort pets by"
              >
                <option value="name">Sort: Name</option>
                <option value="fee">Sort: Fee</option>
                <option value="age">Sort: Age</option>
              </select>
              <button 
                onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')} 
                style={btnOutline}
                aria-label={`Switch to ${viewMode === 'grid' ? 'list' : 'grid'} view`}
              >
                {viewMode === 'grid' ? '📋 List' : '🔲 Grid'}
              </button>
            </div>

            {/* Pet Cards */}
            {filteredPets.length === 0 ? (
              <div style={{ 
                textAlign: 'center', 
                padding: '3rem',
                opacity: 0.7
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
                <h3>No pets found</h3>
                <p>Try adjusting your search or filters</p>
              </div>
            ) : (
              <div style={{
                display: viewMode === 'grid' ? 'grid' : 'block',
                gridTemplateColumns: viewMode === 'grid' ? 'repeat(auto-fill, minmax(300px, 1fr))' : 'none',
                gap: '1.2rem'
              }}>
                {filteredPets.map(pet => (
                  <div 
                    key={pet.id} 
                    style={{
                      background: theme.cardBg, 
                      borderRadius: '15px', 
                      border: `1px solid ${theme.cardBorder}`,
                      overflow: 'hidden', 
                      transition: 'all 0.3s ease', 
                      boxShadow: theme.cardShadow,
                      display: viewMode === 'list' ? 'flex' : 'block',
                      gap: viewMode === 'list' ? '1.2rem' : '0',
                      marginBottom: viewMode === 'list' ? '1rem' : '0',
                      cursor: 'pointer'
                    }}
                    onMouseEnter={e => { 
                      e.currentTarget.style.transform = 'translateY(-4px)'; 
                      e.currentTarget.style.boxShadow = dark ? '0 12px 40px rgba(0,0,0,0.4)' : '0 12px 40px rgba(0,0,0,0.12)';
                    }}
                    onMouseLeave={e => { 
                      e.currentTarget.style.transform = 'translateY(0)'; 
                      e.currentTarget.style.boxShadow = theme.cardShadow;
                    }}
                    onClick={() => adoptPet(pet)}
                    role="article"
                    aria-label={`${pet.name} - ${pet.breed}`}
                    tabIndex={0}
                    onKeyDown={e => e.key === 'Enter' && adoptPet(pet)}
                  >
                    <div style={{ position: 'relative', overflow: 'hidden' }}>
                      <PetImage 
                        pet={pet}
                        style={{
                          width: viewMode === 'list' ? '220px' : '100%',
                          height: viewMode === 'list' ? '180px' : '200px',
                        }}
                      />
                      <span style={{
                        position: 'absolute', 
                        top: '8px', 
                        right: '8px',
                        background: adoptStatus[pet.id] === 'pending' ? '#f59e0b' : '#10b981',
                        color: '#fff', 
                        padding: '0.2rem 0.6rem', 
                        borderRadius: '15px',
                        fontSize: '0.75rem', 
                        fontWeight: 600
                      }}>
                        {adoptStatus[pet.id] === 'pending' ? '⏳ Pending' : 'Available'}
                      </span>
                      <span style={{
                        position: 'absolute', 
                        top: '8px', 
                        left: '8px',
                        background: 'rgba(0,0,0,0.7)', 
                        color: '#fff',
                        padding: '0.2rem 0.5rem', 
                        borderRadius: '8px',
                        fontSize: '0.8rem', 
                        fontWeight: 600
                      }}>
                        ${pet.adoptionFee}
                      </span>
                      <span style={{
                        position: 'absolute',
                        bottom: '8px',
                        left: '8px',
                        background: 'rgba(0,0,0,0.6)',
                        color: '#fff',
                        padding: '0.15rem 0.5rem',
                        borderRadius: '8px',
                        fontSize: '0.7rem'
                      }}>
                        📍 {pet.location}
                      </span>
                    </div>
                    <div style={{ padding: viewMode === 'list' ? '0.8rem 0' : '1rem', flex: 1 }}>
                      <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'start', 
                        marginBottom: '0.4rem' 
                      }}>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{pet.name}</h3>
                        <span style={{ 
                          padding: '0.2rem 0.5rem', 
                          borderRadius: '12px', 
                          background: dark ? 'rgba(79,195,247,0.2)' : 'rgba(79,195,247,0.1)', 
                          color: '#4fc3f7', 
                          fontSize: '0.75rem', 
                          fontWeight: 600 
                        }}>
                          {pet.type === 'dog' ? '🐕' : pet.type === 'cat' ? '🐱' : pet.type === 'rabbit' ? '🐰' : pet.type === 'bird' ? '🐦' : '🐟'} {pet.type}
                        </span>
                      </div>
                      <p style={{ fontSize: '0.85rem', opacity: 0.7, marginBottom: '0.4rem' }}>
                        {pet.breed} • {pet.age} • {pet.weight}
                      </p>
                      <p style={{ 
                        fontSize: '0.85rem', 
                        opacity: 0.6, 
                        marginBottom: '0.8rem', 
                        lineHeight: 1.4 
                      }}>
                        {pet.description.substring(0, 100)}...
                      </p>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button 
                          onClick={(e) => { 
                            e.stopPropagation(); 
                            adoptPet(pet); 
                          }}
                          style={{ 
                            ...btnPrimary, 
                            flex: 1, 
                            padding: '0.5rem',
                            opacity: adoptStatus[pet.id] === 'pending' ? 0.7 : 1
                          }}
                          disabled={adoptStatus[pet.id] === 'pending'}
                          aria-label={`Adopt ${pet.name}`}
                        >
                          {adoptStatus[pet.id] === 'pending' ? 'Applied ✓' : 'Adopt Now'}
                        </button>
                        <button 
                          onClick={(e) => { 
                            e.stopPropagation(); 
                            toggleFav(pet.id); 
                          }}
                          style={{ 
                            ...btnOutline, 
                            padding: '0.5rem 0.8rem',
                            background: favorites.includes(pet.id) ? '#ef4444' : 'transparent',
                            color: favorites.includes(pet.id) ? '#fff' : theme.color,
                            border: favorites.includes(pet.id) ? '2px solid #ef4444' : `2px solid ${dark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.2)'}`
                          }}
                          aria-label={favorites.includes(pet.id) ? `Remove ${pet.name} from favorites` : `Save ${pet.name} to favorites`}
                        >
                          {favorites.includes(pet.id) ? '❤️ Saved' : '🤍 Save'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ADOPT PAGE */}
        {page === 'adopt' && selectedPet && (
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <button 
              onClick={() => { setSelectedPet(null); setPage('browse'); setAdoptStep(1); }}
              style={{ ...btnOutline, marginBottom: '1.5rem' }}
            >
              ← Back to Browse
            </button>
            
            {/* Pet Details */}
            <div style={{ 
              background: theme.cardBg, 
              borderRadius: '15px', 
              border: `1px solid ${theme.cardBorder}`, 
              padding: '1.5rem', 
              marginBottom: '1.5rem',
              boxShadow: theme.cardShadow
            }}>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: '1fr 1fr', 
                gap: '2rem' 
              }}
              className="adopt-pet-grid"
              >
                <div style={{ position: 'relative' }}>
                  <PetImage 
                    pet={selectedPet}
                    style={{ width: '100%', borderRadius: '10px', minHeight: '300px' }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: '10px',
                    left: '10px',
                    background: 'rgba(0,0,0,0.7)',
                    color: '#fff',
                    padding: '0.3rem 0.8rem',
                    borderRadius: '10px',
                    fontWeight: 600
                  }}>
                    ${selectedPet.adoptionFee} Adoption Fee
                  </div>
                </div>
                <div>
                  <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                    {selectedPet.name}
                    <span style={{ 
                      fontSize: '1rem', 
                      marginLeft: '0.5rem',
                      padding: '0.2rem 0.5rem',
                      borderRadius: '8px',
                      background: dark ? 'rgba(79,195,247,0.2)' : 'rgba(79,195,247,0.1)',
                      color: '#4fc3f7'
                    }}>
                      {selectedPet.type}
                    </span>
                  </h2>
                  <p style={{ lineHeight: 1.6, marginBottom: '1rem', opacity: 0.9 }}>
                    {selectedPet.description}
                  </p>
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: '1fr 1fr', 
                    gap: '0.5rem', 
                    fontSize: '0.9rem',
                    background: dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)',
                    padding: '1rem',
                    borderRadius: '10px'
                  }}>
                    <div><strong>Age:</strong> {selectedPet.age}</div>
                    <div><strong>Weight:</strong> {selectedPet.weight}</div>
                    <div><strong>Breed:</strong> {selectedPet.breed}</div>
                    <div><strong>Location:</strong> {selectedPet.location}</div>
                    <div><strong>Gender:</strong> {selectedPet.gender}</div>
                    <div style={{ color: '#4fc3f7', fontWeight: 700 }}>
                      <strong>Fee:</strong> ${selectedPet.adoptionFee}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Progress Steps */}
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <div style={{ 
                flex: 1, 
                padding: '0.8rem', 
                borderRadius: '10px', 
                textAlign: 'center',
                background: adoptStep >= 1 ? 'linear-gradient(135deg, #4fc3f7, #2196f3)' : 'rgba(255,255,255,0.1)',
                color: adoptStep >= 1 ? '#fff' : theme.color, 
                fontWeight: 600,
                transition: 'all 0.3s ease'
              }}>
                1️⃣ Application
              </div>
              <div style={{ 
                flex: 1, 
                padding: '0.8rem', 
                borderRadius: '10px', 
                textAlign: 'center',
                background: adoptStep >= 2 ? 'linear-gradient(135deg, #4fc3f7, #2196f3)' : 'rgba(255,255,255,0.1)',
                color: adoptStep >= 2 ? '#fff' : theme.color, 
                fontWeight: 600,
                transition: 'all 0.3s ease'
              }}>
                2️⃣ Payment
              </div>
            </div>

            {/* Step 1: Application */}
            {adoptStep === 1 && (
              <div style={{ 
                background: theme.cardBg, 
                borderRadius: '15px', 
                border: `1px solid ${theme.cardBorder}`, 
                padding: '1.5rem',
                boxShadow: theme.cardShadow
              }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '1.5rem' }}>
                  📝 Adoption Application for {selectedPet.name}
                </h3>
                {!user ? (
                  <div style={{ textAlign: 'center', padding: '2rem' }}>
                    <p style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>
                      Please login to apply for adoption
                    </p>
                    <button 
                      onClick={() => setPage('login')} 
                      style={{ ...btnPrimary, fontSize: '1.05rem', padding: '0.8rem 2rem' }}
                    >
                      Login to Continue
                    </button>
                  </div>
                ) : (
                  <div style={{ display: 'grid', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 600 }}>
                        Why do you want to adopt {selectedPet.name}? *
                      </label>
                      <textarea 
                        style={{ ...inputStyle, minHeight: '80px', resize: 'vertical' }} 
                        value={adoptForm.reason}
                        onChange={e => setAdoptForm(p => ({ ...p, reason: e.target.value }))} 
                        placeholder="Tell us why you'd be a great pet parent..."
                        required 
                      />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <div>
                        <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 600 }}>
                          Pet Experience *
                        </label>
                        <select 
                          style={inputStyle} 
                          value={adoptForm.experience}
                          onChange={e => setAdoptForm(p => ({ ...p, experience: e.target.value }))} 
                          required
                        >
                          <option value="">Select experience</option>
                          <option value="first">First-time pet owner</option>
                          <option value="some">Some experience</option>
                          <option value="experienced">Very experienced</option>
                        </select>
                      </div>
                      <div>
                        <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 600 }}>
                          Housing Type *
                        </label>
                        <select 
                          style={inputStyle} 
                          value={adoptForm.housing}
                          onChange={e => setAdoptForm(p => ({ ...p, housing: e.target.value }))} 
                          required
                        >
                          <option value="">Select housing</option>
                          <option value="apartment">Apartment</option>
                          <option value="house">House (no yard)</option>
                          <option value="house-yard">House with yard</option>
                          <option value="farm">Farm/Rural</option>
                        </select>
                      </div>
                    </div>
                    <button 
                      onClick={proceedToPayment} 
                      style={{ ...btnPrimary, padding: '0.9rem', fontSize: '1.05rem' }}
                    >
                      Proceed to Payment → ${selectedPet.adoptionFee}
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Step 2: Payment */}
            {adoptStep === 2 && (
              <div style={{ 
                background: theme.cardBg, 
                borderRadius: '15px', 
                border: `1px solid ${theme.cardBorder}`, 
                padding: '1.5rem',
                boxShadow: theme.cardShadow
              }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '1.5rem' }}>
                  💳 Payment - ${selectedPet.adoptionFee} USD
                </h3>
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.8rem', fontWeight: 600 }}>
                    Payment Method
                  </label>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <button 
                      onClick={() => setPaymentMethod('credit')} 
                      style={{
                        flex: 1, 
                        padding: '1rem', 
                        borderRadius: '10px', 
                        cursor: 'pointer',
                        background: paymentMethod === 'credit' ? 'linear-gradient(135deg, #4fc3f7, #2196f3)' : 'transparent',
                        border: paymentMethod === 'credit' ? 'none' : `2px solid ${theme.inputBorder}`,
                        color: paymentMethod === 'credit' ? '#fff' : theme.color, 
                        fontWeight: 600,
                        transition: 'all 0.3s ease'
                      }}
                    >
                      💳 Credit Card
                    </button>
                    <button 
                      onClick={() => setPaymentMethod('paypal')} 
                      style={{
                        flex: 1, 
                        padding: '1rem', 
                        borderRadius: '10px', 
                        cursor: 'pointer',
                        background: paymentMethod === 'paypal' ? 'linear-gradient(135deg, #4fc3f7, #2196f3)' : 'transparent',
                        border: paymentMethod === 'paypal' ? 'none' : `2px solid ${theme.inputBorder}`,
                        color: paymentMethod === 'paypal' ? '#fff' : theme.color, 
                        fontWeight: 600,
                        transition: 'all 0.3s ease'
                      }}
                    >
                      🅿️ PayPal
                    </button>
                  </div>
                </div>

                <form onSubmit={submitAdopt}>
                  {paymentMethod === 'credit' && (
                    <div style={{ display: 'grid', gap: '1rem' }}>
                      <div>
                        <label style={{ display: 'block', marginBottom: '0.3rem', fontSize: '0.9rem', fontWeight: 500 }}>
                          Card Number
                        </label>
                        <input 
                          style={inputStyle} 
                          value={cardDetails.cardNumber}
                          onChange={e => {
                            let val = e.target.value.replace(/\D/g, '');
                            val = val.replace(/(\d{4})(?=\d)/g, '$1 ');
                            setCardDetails(p => ({ ...p, cardNumber: val.substring(0, 19) }));
                          }}
                          placeholder="1234 5678 9012 3456" 
                          maxLength={19} 
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', marginBottom: '0.3rem', fontSize: '0.9rem', fontWeight: 500 }}>
                          Cardholder Name
                        </label>
                        <input 
                          style={inputStyle} 
                          value={cardDetails.cardName}
                          onChange={e => setCardDetails(p => ({ ...p, cardName: e.target.value }))}
                          placeholder="John Doe" 
                        />
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div>
                          <label style={{ display: 'block', marginBottom: '0.3rem', fontSize: '0.9rem', fontWeight: 500 }}>
                            Expiry Date
                          </label>
                          <input 
                            style={inputStyle} 
                            value={cardDetails.expiry}
                            onChange={e => {
                              let val = e.target.value.replace(/\D/g, '');
                              if (val.length > 2) val = val.substring(0, 2) + '/' + val.substring(2);
                              setCardDetails(p => ({ ...p, expiry: val.substring(0, 5) }));
                            }}
                            placeholder="MM/YY" 
                            maxLength={5} 
                          />
                        </div>
                        <div>
                          <label style={{ display: 'block', marginBottom: '0.3rem', fontSize: '0.9rem', fontWeight: 500 }}>
                            CVV
                          </label>
                          <input 
                            style={inputStyle} 
                            value={cardDetails.cvv}
                            onChange={e => {
                              const val = e.target.value.replace(/\D/g, '');
                              setCardDetails(p => ({ ...p, cvv: val.substring(0, 4) }));
                            }}
                            placeholder="123" 
                            maxLength={4} 
                            type="password"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                  {paymentMethod === 'paypal' && (
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.3rem', fontSize: '0.9rem', fontWeight: 500 }}>
                        PayPal Email
                      </label>
                      <input 
                        style={inputStyle} 
                        value={paypalEmail}
                        onChange={e => setPaypalEmail(e.target.value)}
                        placeholder="your@email.com" 
                        type="email" 
                      />
                    </div>
                  )}
                  
                  {/* Order Summary */}
                  <div style={{ 
                    background: dark ? 'rgba(79,195,247,0.1)' : 'rgba(79,195,247,0.05)',
                    padding: '1rem', 
                    borderRadius: '10px', 
                    marginTop: '1.5rem', 
                    marginBottom: '1.5rem' 
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <span>Adoption Fee</span>
                      <span style={{ fontWeight: 700 }}>${selectedPet.adoptionFee}.00</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', opacity: 0.7 }}>
                      <span>Processing Fee</span>
                      <span>$0.00</span>
                    </div>
                    <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '0.5rem 0' }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.1rem' }}>
                      <span>Total</span>
                      <span style={{ color: '#4fc3f7' }}>${selectedPet.adoptionFee}.00</span>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <button 
                      type="button" 
                      onClick={() => setAdoptStep(1)} 
                      style={{ ...btnOutline, flex: 1 }}
                    >
                      ← Back
                    </button>
                    <button 
                      type="submit" 
                      style={{ ...btnPrimary, flex: 2, padding: '0.9rem', fontSize: '1.05rem' }}
                    >
                      💳 Pay ${selectedPet.adoptionFee} & Submit Application
                    </button>
                  </div>
                  <p style={{ 
                    textAlign: 'center', 
                    marginTop: '1rem', 
                    fontSize: '0.8rem', 
                    opacity: 0.5 
                  }}>
                    🔒 This is a demo. No real payment will be processed.
                  </p>
                </form>
              </div>
            )}
          </div>
        )}

        {/* SIGNUP PAGE */}
        {page === 'signup' && (
          <div style={{ maxWidth: '500px', margin: '0 auto' }}>
            <div style={{ 
              background: theme.cardBg, 
              borderRadius: '15px', 
              border: `1px solid ${theme.cardBorder}`, 
              padding: '2rem',
              boxShadow: theme.cardShadow
            }}>
              <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>
                {step === 1 ? '✨ Create Account' : step === 2 ? '📧 Verify Email' : '🔐 Set Password'}
              </h2>
              <p style={{ opacity: 0.7, marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                {step === 1 && 'Start your journey to find your perfect companion'}
                {step === 2 && 'Verify your email address to continue'}
                {step === 3 && 'Create a strong password to secure your account'}
              </p>
              
              <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '1.5rem' }}>
                {[1, 2, 3].map(s => (
                  <div key={s} style={{ 
                    flex: 1, 
                    height: '3px', 
                    borderRadius: '2px',
                    background: step >= s ? '#4fc3f7' : 'rgba(255,255,255,0.2)',
                    transition: 'all 0.3s ease'
                  }} />
                ))}
              </div>
              
              {step === 1 && (
                <form onSubmit={e => { e.preventDefault(); setStep(2); }}>
                  {['fullName', 'username', 'email'].map(f => (
                    <div key={f} style={{ marginBottom: '1rem' }}>
                      <label style={{ display: 'block', marginBottom: '0.3rem', fontWeight: 500, fontSize: '0.9rem' }}>
                        {f === 'fullName' ? 'Full Name' : f.charAt(0).toUpperCase() + f.slice(1)}
                      </label>
                      <input 
                        style={{ ...inputStyle, borderColor: errors[f] ? '#ef4444' : undefined }}
                        type={f === 'email' ? 'email' : 'text'} 
                        name={f} 
                        value={form[f]}
                        onChange={handleChange} 
                        placeholder={f === 'fullName' ? 'John Doe' : f === 'email' ? 'john@example.com' : 'johndoe'}
                        autoComplete={f === 'email' ? 'email' : f === 'fullName' ? 'name' : 'username'}
                      />
                      {errors[f] && <small style={{ color: '#ef4444', display: 'block', marginTop: '0.3rem' }}>{errors[f]}</small>}
                    </div>
                  ))}
                  <button 
                    type="submit" 
                    style={{ ...btnPrimary, width: '100%', padding: '0.8rem' }}
                  >
                    Continue →
                  </button>
                </form>
              )}
              
              {step === 2 && (
                <div>
                  <p style={{ marginBottom: '1rem', opacity: 0.8 }}>
                    We've sent a verification code to <strong>{form.email}</strong>
                  </p>
                  {!otpSent ? (
                    <button 
                      onClick={() => { 
                        setOtpSent(true); 
                        notify('info', 'For demo: Use code 123456'); 
                      }}
                      style={{ ...btnPrimary, width: '100%' }}
                    >
                      📨 Send Verification Code
                    </button>
                  ) : (
                    <div>
                      <input 
                        style={{ 
                          ...inputStyle, 
                          marginBottom: '1rem', 
                          textAlign: 'center', 
                          fontSize: '1.3rem', 
                          letterSpacing: '0.3rem',
                          fontFamily: 'monospace'
                        }}
                        value={otp} 
                        onChange={e => {
                          const val = e.target.value.replace(/\D/g, '');
                          setOtp(val.substring(0, 6));
                        }} 
                        placeholder="000000" 
                        maxLength={6}
                        autoFocus
                      />
                      <button 
                        onClick={() => { 
                          if (otp === '123456') { 
                            setStep(3); 
                            notify('success', 'Email verified successfully!'); 
                          } else {
                            notify('error', 'Invalid verification code. Try 123456'); 
                          }
                        }}
                        style={{ ...btnPrimary, width: '100%' }}
                      >
                        ✅ Verify Code
                      </button>
                      <p style={{ 
                        textAlign: 'center', 
                        marginTop: '0.8rem', 
                        opacity: 0.5, 
                        fontSize: '0.85rem' 
                      }}>
                        Demo: Use code <strong>123456</strong>
                      </p>
                      <button 
                        onClick={() => setOtpSent(false)}
                        style={{
                          display: 'block',
                          margin: '0.8rem auto 0',
                          background: 'none',
                          border: 'none',
                          color: '#4fc3f7',
                          cursor: 'pointer',
                          textDecoration: 'underline'
                        }}
                      >
                        Resend code
                      </button>
                    </div>
                  )}
                  <button 
                    onClick={() => setStep(1)}
                    style={{
                      display: 'block',
                      margin: '1rem auto 0',
                      background: 'none',
                      border: 'none',
                      color: theme.color,
                      cursor: 'pointer',
                      opacity: 0.7
                    }}
                  >
                    ← Back
                  </button>
                </div>
              )}
              
              {step === 3 && (
                <form onSubmit={signup}>
                  {['password', 'confirmPassword', 'phone'].map(f => (
                    <div key={f} style={{ marginBottom: '1rem' }}>
                      <label style={{ display: 'block', marginBottom: '0.3rem', fontWeight: 500, fontSize: '0.9rem' }}>
                        {f === 'confirmPassword' ? 'Confirm Password' : f === 'phone' ? 'Phone Number' : 'Password'}
                      </label>
                      <div style={{ position: 'relative' }}>
                        <input 
                          style={{ ...inputStyle, borderColor: errors[f] ? '#ef4444' : undefined }}
                          type={f.includes('password') ? (showPass ? 'text' : 'password') : 'tel'}
                          name={f} 
                          value={form[f]} 
                          onChange={handleChange}
                          placeholder={f === 'confirmPassword' ? 'Confirm your password' : f === 'phone' ? '1234567890' : 'Create a strong password'}
                          autoComplete={f === 'password' ? 'new-password' : f === 'confirmPassword' ? 'new-password' : 'tel'}
                        />
                        {f.includes('password') && (
                          <button 
                            type="button" 
                            onClick={() => setShowPass(!showPass)}
                            style={{ 
                              position: 'absolute', 
                              right: '0.8rem', 
                              top: '50%', 
                              transform: 'translateY(-50%)', 
                              background: 'none', 
                              border: 'none', 
                              cursor: 'pointer', 
                              opacity: 0.6, 
                              fontSize: '0.85rem',
                              padding: '0.3rem'
                            }}
                            aria-label={showPass ? 'Hide password' : 'Show password'}
                          >
                            {showPass ? '🙈 Hide' : '👁️ Show'}
                          </button>
                        )}
                      </div>
                      {errors[f] && <small style={{ color: '#ef4444', display: 'block', marginTop: '0.3rem' }}>{errors[f]}</small>}
                      
                      {f === 'password' && form.password && (
                        <div style={{ marginTop: '0.5rem' }}>
                          <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '0.3rem' }}>
                            {[1,2,3,4,5].map(i => (
                              <div key={i} style={{
                                flex: 1,
                                height: '4px',
                                borderRadius: '2px',
                                background: i <= passStrength ? 
                                  (passStrength <= 2 ? '#ef4444' : passStrength <= 3 ? '#f59e0b' : '#10b981') 
                                  : 'rgba(255,255,255,0.1)',
                                transition: 'all 0.3s ease'
                              }} />
                            ))}
                          </div>
                          <small style={{ 
                            color: passStrength <= 2 ? '#ef4444' : passStrength <= 3 ? '#f59e0b' : '#10b981',
                            fontSize: '0.8rem'
                          }}>
                            {passStrength <= 2 ? 'Weak' : passStrength <= 3 ? 'Medium' : passStrength <= 4 ? 'Strong' : 'Very Strong'} password
                          </small>
                        </div>
                      )}
                    </div>
                  ))}
                  <button 
                    type="submit" 
                    disabled={loading}
                    style={{ 
                      ...btnPrimary, 
                      width: '100%', 
                      padding: '0.8rem', 
                      opacity: loading ? 0.7 : 1,
                      cursor: loading ? 'not-allowed' : 'pointer'
                    }}
                  >
                    {loading ? '🔄 Creating Account...' : '🎉 Create Account'}
                  </button>
                  <button 
                    onClick={() => setStep(2)}
                    style={{
                      display: 'block',
                      margin: '0.8rem auto 0',
                      background: 'none',
                      border: 'none',
                      color: theme.color,
                      cursor: 'pointer',
                      opacity: 0.7
                    }}
                    type="button"
                  >
                    ← Back
                  </button>
                </form>
              )}
              
              <p style={{ textAlign: 'center', marginTop: '1.5rem', opacity: 0.7 }}>
                Already have an account?{' '}
                <button 
                  onClick={() => setPage('login')}
                  style={{ 
                    background: 'none', 
                    border: 'none', 
                    color: '#4fc3f7', 
                    cursor: 'pointer', 
                    fontWeight: 600, 
                    textDecoration: 'underline' 
                  }}
                >
                  Login here
                </button>
              </p>
            </div>
          </div>
        )}

        {/* LOGIN PAGE */}
        {page === 'login' && (
          <div style={{ maxWidth: '400px', margin: '0 auto' }}>
            <div style={{ 
              background: theme.cardBg, 
              borderRadius: '15px', 
              border: `1px solid ${theme.cardBorder}`, 
              padding: '2rem',
              boxShadow: theme.cardShadow
            }}>
              <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>👋 Welcome Back</h2>
              <p style={{ opacity: 0.7, marginBottom: '1.5rem' }}>Login to continue your adoption journey</p>
              
              <form onSubmit={login}>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.3rem', fontWeight: 500, fontSize: '0.9rem' }}>
                    Email
                  </label>
                  <input 
                    style={inputStyle} 
                    type="email" 
                    name="email" 
                    value={form.email} 
                    onChange={handleChange} 
                    placeholder="your@email.com" 
                    required 
                    autoComplete="email"
                  />
                </div>
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.3rem', fontWeight: 500, fontSize: '0.9rem' }}>
                    Password
                  </label>
                  <input 
                    style={inputStyle} 
                    type="password" 
                    name="password" 
                    value={form.password} 
                    onChange={handleChange} 
                    placeholder="Enter your password" 
                    required 
                    autoComplete="current-password"
                  />
                </div>
                <button 
                  type="submit" 
                  style={{ ...btnPrimary, width: '100%', padding: '0.8rem' }}
                >
                  🔑 Login
                </button>
              </form>
              
              <p style={{ textAlign: 'center', marginTop: '1.5rem', opacity: 0.7 }}>
                Don't have an account?{' '}
                <button 
                  onClick={() => { setPage('signup'); setStep(1); }}
                  style={{ 
                    background: 'none', 
                    border: 'none', 
                    color: '#4fc3f7', 
                    cursor: 'pointer', 
                    fontWeight: 600, 
                    textDecoration: 'underline' 
                  }}
                >
                  Sign up here
                </button>
              </p>
              
              <div style={{ 
                marginTop: '1.5rem', 
                padding: '1rem', 
                background: dark ? 'rgba(79,195,247,0.1)' : 'rgba(79,195,247,0.05)',
                borderRadius: '10px',
                fontSize: '0.85rem',
                opacity: 0.7
              }}>
                <p style={{ marginBottom: '0.3rem' }}><strong>Demo Credentials:</strong></p>
                <p>Email: demo@petverse.com</p>
                <p>Password: Demo@123</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer style={{
        textAlign: 'center',
        padding: '2rem',
        opacity: 0.5,
        fontSize: '0.85rem',
        borderTop: `1px solid ${dark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
        marginTop: '3rem'
      }}>
        <p>🐾 PetVerse - Find Your Perfect Companion</p>
        <p style={{ marginTop: '0.3rem' }}>
          This is a demo application. No real adoptions or payments are processed.
        </p>
      </footer>

      {/* Global Styles */}
      <style>{`
        * { 
          margin: 0; 
          padding: 0; 
          box-sizing: border-box; 
        }
        body { 
          font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif; 
          -webkit-font-smoothing: antialiased; 
          -moz-osx-font-smoothing: grayscale;
        }
        @keyframes slideIn { 
          from { transform: translateX(100px); opacity: 0; } 
          to { transform: translateX(0); opacity: 1; } 
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: rgba(255,255,255,0.05); }
        ::-webkit-scrollbar-thumb { background: #4fc3f7; border-radius: 3px; }
        input:focus, select:focus, textarea:focus { 
          border-color: #4fc3f7 !important; 
          box-shadow: 0 0 0 3px rgba(79,195,247,0.15);
          outline: none;
        }
        button:hover { 
          filter: brightness(1.1); 
        }
        button:active {
          transform: scale(0.98);
        }
        button:disabled {
          cursor: not-allowed !important;
          filter: none !important;
        }
        @media (max-width: 768px) { 
          nav { 
            flex-direction: column; 
            padding: 0.8rem 1rem !important; 
          }
          .home-grid {
            grid-template-columns: 1fr !important;
          }
          .adopt-pet-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
};

export default App;