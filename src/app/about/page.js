'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function page() {
  const [showImage, setShowImage] = useState(false);

  const hobbies = [
    { name: 'Futbol', enjoyable: 70 },
    { name: 'Ciclismo', enjoyable: 30 },
    { name: 'Patinar', enjoyable: 20 },
    { name: 'Kayak', enjoyable: 50 },
    { name: 'Arduino', enjoyable: 60 },
  ];

  const LINKEDIN_URL = 'https://www.linkedin.com/in/armando-bugiolacchi-881aa2b3/';

  const toggleImg = () => {
    
    setShowImage(prevState => !prevState)
    //console.log(`ShowimgState: ${showImage}`);
  }

  return (
    <section className='max-w-[1200px] my-8 mx-auto pt-11 px-4 sm:px-6'>
    <h1 className='text-4xl font-bold text-center mb-8'>About</h1>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>
        <div className='image_container'>
          {!showImage && (
            <button onClick={toggleImg} className='mt-4 mb-8 block mx-auto px-6 py-2 font-semibold rounded-lg 
              text-white bg-gray-700 hover:bg-gray-600 
              transition duration-300'>
              Mostrar Imagen
            </button>
          )}
          {showImage && (
            <>
            <div className='relative w-full aspect-square bg-white p-4 rounded-lg'>
              <Image 
                className='rounded-lg object-cover'
                src='/perfil.jpeg'
                fill
                alt='imagen de perfil'
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                onClick={toggleImg}
              />
            </div>
            <p className='mt-2 text-center text-sm italic text-gray-600'> Con Nina y Bruno. Parque Urbano, Campana.</p>
            </>
          )}
        </div>
        <div className='content_container'>
          <h2 className='text-2xl font-bold mb-6'>Colorado Baggins</h2>
          <p className='mb-4 leading-relaxed'>Apasionado por la tecnología, el funcionamiento de las cosas y la resolución de problemas. Mi formación académica en Tecnología Multimedial (..aun en curso 😵 ..) me brindó una visión integral que fusiona creatividad, desarrollo web y electrónica.</p>
          <p className='mb-4 leading-relaxed'>Mi trayectoria, se centró siempre en la adaptación y el aprendizaje continuo. Transformé experiencias en sectores muy variados (mecánica, fábrica de tubos, inspección en buques, programador web, etc) en capacidad analítica y atención.</p>
          <p className='mb-6 leading-relaxed'>Sin embargo, es en la multimedia y la programación donde encontré mis experiencias más memorables y productivas: desde la animación de banners con Adobe Flash hasta el desarrollo web, y la creación de prototipos con Arduino y sensores. Estas experiencias me permitieron investigar e inventar, y establecer fuertes vínculos con profesionales de primer nivel.</p>
          <Link className='text-indigo-600 hover:text-indigo-800 font-medium underline mb-8 inline-block' href={LINKEDIN_URL} rel='noopener noreferrer' target='_blank'>LinkedIn</Link>
          <div>
            <h3 className='text-xl my-4'>Hobbies</h3>
            <ul className='flex flex-wrap gap-4 text-gray-400 list-disc list-inside mb-8'>
              {hobbies.map((h, i) => (
                <li key={i}>{h.name} ( % {h.enjoyable} )</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
