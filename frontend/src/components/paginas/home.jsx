import { useEffect, useState } from 'react';
import { useNavigate, useParams, useLocation } from "react-router-dom";
import {Swiper, SwiperSlide} from 'swiper/react';
import { EffectCards, Pagination,  } from 'swiper/modules';
// import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-cards';

function Home() {

  const navigate = useNavigate();
  
  const slides = [
    {
      id: 1,
      titulo: "imagen 1",
      fuenteImagen: "/imagenes/1.jpg",
      texto: "hola imagen 1",
      textoBoton: "ver más",
      enlaceBoton: "/"
    },
    {
      id: 2,
      titulo: "imagen 2",
      fuenteImagen: "/imagenes/2.jpg",
      texto: "hola imagen 2",
      textoBoton: "ver más",
      enlaceBoton: "/"
    },
    {
      id: 3,
      titulo: "imagen 3",
      fuenteImagen: "/imagenes/3.jpg",
      texto: "hola imagen 3",
      textoBoton: "ver más",
      enlaceBoton: "/"
    }
  ]

  const slidesTinder = [
     {
      id: 4,
      titulo: "imagen 4",
      fuenteImagen: "/imagenes/4.jpg",
      texto: "hola imagen 4",
      textoBoton: "ver más",
      enlaceBoton: "/"
    },
    {
      id: 5,
      titulo: "imagen 5",
      fuenteImagen: "/imagenes/5.jpg",
      texto: "hola imagen 5",
      textoBoton: "ver más",
      enlaceBoton: "/"
    },
    {
      id: 6,
      titulo: "imagen 6",
      fuenteImagen: "/imagenes/6.jpg",
      texto: "hola imagen 6",
      textoBoton: "ver más",
      enlaceBoton: "/"
    },
    {
      id: 7,
      titulo: "imagen 7",
      fuenteImagen: "/imagenes/7.jpg",
      texto: "hola imagen 7",
      textoBoton: "ver más",
      enlaceBoton: "/"
    },
  ]


  function funcionBoton(enlace){

    navigate(enlace);

  }
    
  return(
    <div className='container my-5'>
      
      <h1>Swiper</h1>

      {/* swiper sencillo */}
      <Swiper 
        modules={[Pagination]} 
        pagination={{clickable: true}}
        spaceBetween={16}
        slidesPerView={1}
        style={{maxWidth: 900, margin: '0 auto'}}
      >

      {slides.map( (slideActual) => (
        <SwiperSlide key={slideActual.id} >
          {/* contenedor */}
          <div style={ { borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(0, 0, 0, 0.08)', background: '#fff'} }   >
            {/* imagen */}
            <img src={slideActual.fuenteImagen} alt={slideActual.titulo} style={{width: '100%', height: 'auto', display: 'block'}} />

            {/* contenedor adicional */}
            <div style={{ padding: 18 }}>
              <h2>{slideActual.titulo}</h2>
              <p>{slideActual.texto}</p>

              <button type='button' className='btn btn-primary' onClick={ () => funcionBoton(slideActual.enlaceBoton)} >
                {slideActual.textoBoton}
              </button>
            </div>

          </div>
        </SwiperSlide>
      ))}


      </Swiper>

      {/* swiper tipo tinder */}
      <div className='my-5'>
        <h2 className='mb-5'>Swiper tipo tinder</h2>

        <div style={{display: 'flex', justifyContent: 'center'}}>
          <div style={{width: 320, height: 420}}>
            <Swiper 
              effect='cards'
              modules={[EffectCards]} 
              grabCursor={true}
              style={{width: '100%', height: '100%'}}
            >


            {slidesTinder.map( (slideActual) => (
            <SwiperSlide key={slideActual.id} >
              {/* contenedor */}
              <div style={ { width: '100%', height: '100%', borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(0, 0, 0, 0.08)', background: '#fff', display: 'flex', flexDirection: 'column', boxSizing: 'border-box'} }   >
                {/* imagen */}
                <img src={slideActual.fuenteImagen} alt={slideActual.titulo} style={{ width: '100%', height: 260, objectFit: 'cover', flex: '0 0 auto' }} />


                {/* contenedor adicional */}
                <div style={{ padding: 16, flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }} >
                  
                  <div>
                    <h3 style={{ margin: 0 }}>{slideActual.titulo}</h3>
                    <p>{slideActual.texto}</p>
                  </div>

                  <button type='button' className='btn btn-primary mt-3' onClick={ () => funcionBoton(slideActual.enlaceBoton)} >
                    {slideActual.textoBoton}
                  </button>
                </div>

              </div>
            </SwiperSlide>
          ))}

            
              
            </Swiper> 
          </div>
        </div>
        
      </div>
      

    </div>
  )
}



export default Home;