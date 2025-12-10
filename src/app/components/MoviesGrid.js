import Card from '@/app/components/Card';

export default function MoviesGrid({ movies, loading }) {
  return (
    <div className='grid'>
      {
        //2. Borrar este comentario y completar el código para mostrar las películas
       movies.map((m, i) => {
        return <Card key={i} movie={m}/>
       })
      }
    </div>
  );
}
