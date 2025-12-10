'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import Image from 'next/image';
import Link from 'next/link';

export default function MovieDetail({ id }) {
  const [movieDetail, setMovieDetail] = useState({});
  const [loading, setLoading] = useState(true);

  const API_URL = `https://api.themoviedb.org/3/movie`;
  const API_KEY = process.env.NEXT_PUBLIC_API_KEY;

  useEffect(() => {
    const fetchMovieDetail = async () => {
      // 1B. Completar esta función

      try {

        const detailResult = await axios.get(`${API_URL}/${id}`, {
          params: {
            api_key: API_KEY,
          }
        });

        const { data } = detailResult;

        if(data) {
          setMovieDetail(data);
          setLoading(false)
        }

      } catch (error) {
        console.error(`Error al recuperar detalles de esta pelicula. ${error.message}`);
        throw new Error(`Error al recuperar detalles de pelicula`);
      }
      
    };

    fetchMovieDetail();
   
  }, [id]);
  return (
    <>
      {loading && <p>Loading...</p>}
      {!loading && (
        <div className='grid'>
          <div className='col_6  flex justify-center p-10'>
            <div className='relative w-[500px] h-[500px] bg-white'>
              <Image
                src={`https://image.tmdb.org/t/p/original/${movieDetail.poster_path}`}
                alt={movieDetail.title}
                fill
                placeholder='blur'
                blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNzAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNzAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0iI2U1ZTVlNSIvPjwvc3ZnPg=="
                className="object-cover"
              />
            </div>
          </div>
          <div className='col_6 flex flex-col justify-center p-10'>
            <h1 className='text-2xl font-bold mb-8'>{movieDetail.title}</h1>
            <p className='mb-10'>{movieDetail.overview}</p>
            <h2 className='font-bold italic mb-4'>Géneros:</h2>
            <ul className='generos mb-10'>
             {movieDetail.genres.map((g, i) => (
               <li key={i}>{g.name}</li>
             ))}
            </ul>

            <div className='flex gap-5'>
              <Link
                className='bg-white rounded-xl p-2 w-[150px] text-black text-center hover:bg-opacity-50'
                href='/'
              >
                Back
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
