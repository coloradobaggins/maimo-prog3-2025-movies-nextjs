'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import MoviesGrid from '@/app/components/MoviesGrid';

const API_URL = `https://api.themoviedb.org/3/trending/movie/day`;
const API_KEY = process.env.NEXT_PUBLIC_API_KEY;

export default function MoviesGridContainer() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchMovies = async () => {
      
      try {

        const moviesResults = await axios.get(API_URL, {
          params: {
            api_key: API_KEY,
            page: currentPage,
          }
        });
        const { data } = moviesResults;

        if(Array.isArray(data.results) && data.results.length > 0) {

          setMovies(data.results);
          setTotalPages(data.total_pages);
          setLoading(false);

        }

      } catch (error) {
        console.error(`Error al obtener movies. ${error.message}`);
        throw new Error(`Error al obtener peliculas`);
      }

    };
    
    fetchMovies();
    
  }, [currentPage]);

  const goNextPage = ()=> {

    if(currentPage < totalPages) {
      setCurrentPage(currentPage => currentPage + 1);
    }

  }

  const goPrevPage = () => {

    if(currentPage > 1) {
      setCurrentPage(currentPage => currentPage - 1);
    }

  }

  return (
    <div>
      {loading && <p>Loading...</p>}
      {!loading && <MoviesGrid movies={movies} loading={loading} />}
      {!loading && (
        <div className='flex justify-center gap-4 mt-8'>
        <button className='mt-4 block mb-8 mx-auto px-6 py-2 font-semibold rounded-lg text-white bg-gray-700 hover:bg-gray-600 transition duration-300'
          onClick={goPrevPage} 
          disabled={currentPage === 1}>
          Anterior
        </button>
        <span className='mt-4 py-2'>Página {currentPage} de {totalPages}</span>
        <button className='mt-4 block mb-8 mx-auto px-6 py-2 font-semibold rounded-lg text-white bg-gray-700 hover:bg-gray-600 transition duration-300'
          onClick={goNextPage} disabled={currentPage === totalPages}>
          Siguiente
        </button>
      </div>
      )}
    </div>
  );
}
