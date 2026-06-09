/*
en este proyecto he introducido algunos hooks y componentes que hice 
de forma personal para el examen y futuros proyectos, es decir, de forma genérica
*/
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import './index.css'
import App from './App.tsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter } from 'react-router-dom';
import { CourseProvider } from './context/CourseContext.tsx';
import {  StudentProvider } from './context/StudentContext.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <CourseProvider>
        <StudentProvider>
          <App />
        </StudentProvider>
      </CourseProvider>
    </BrowserRouter>
  </StrictMode>,
)
