import type { Translation } from '../../en';

export const tour: Translation['tour'] = {
  next: 'Siguiente',
  finish: '¡Vamos!',
  skip: 'Saltar recorrido',
  progress: 'Paso {{step}} de {{total}}',
  replay: 'Recorrido por la app',
  replaySubtitle: 'Ver el recorrido guiado otra vez',
  steps: {
    welcome: {
      title: 'Bienvenido a FitFour',
      body: 'Un recorrido rápido por las cinco secciones. Toma unos 30 segundos.',
    },
    insights: {
      title: 'Hoy: tu día de un vistazo',
      body: 'La sesión de hoy, tu próximo objetivo de progresión, proteína, agua y observaciones calculadas a partir de tus propios datos.',
    },
    train: {
      title: 'Entrenar: planes y entrenamientos',
      body: 'Elige un plan inicial o crea el tuyo y empieza una sesión. Aquí también están la biblioteca de ejercicios y tu historial.',
    },
    workout: {
      title: 'Registrar un entrenamiento',
      body: 'Introduce peso y reps y marca cada serie. El temporizador de descanso empieza solo, y la tarjeta de próximo objetivo sugiere una progresión prudente según tu última sesión.',
    },
    progress: {
      title: 'Progreso: ve qué está cambiando',
      body: 'Equilibrio de entrenamiento por grupo muscular, tendencias de fuerza, peso corporal, medidas, fotos de progreso y tu informe semanal.',
    },
    nutrition: {
      title: 'Nutrición: primero la proteína',
      body: 'Registra tus comidas, ve cuánta proteína te falta hoy y lleva el control del agua.',
    },
    profile: {
      title: 'Perfil: tus ajustes',
      body: 'Cambia idioma, unidades y objetivos, configura recordatorios, conecta Apple Salud, haz copias de tus datos y gestiona Pro. Aquí puedes repetir este recorrido.',
    },
    done: {
      title: '¡Todo listo!',
      body: 'Empieza eligiendo un plan en Entrenar. Tus datos se quedan privados en este dispositivo.',
    },
  },
};
