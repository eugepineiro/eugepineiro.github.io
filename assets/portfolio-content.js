(function () {
  'use strict';

  window.PORTFOLIO_ENTRIES = [
    {
      id: 'transformer-oct',
      slug: 'publications/transformer-oct',
      type: 'publication',
      category: 'Scientific publication',
      title: 'A Transformer-Based Anomaly Detection System for OCT Image Embeddings',
      summary: 'A Transformer-based system for detecting clinically relevant anomalies in retinal OCT image embeddings.',
      date: 'June 2025',
      dateTime: '2025-06',
      image: 'assets/images/a_transformer_based.png',
      imageAlt: 'First page of A Transformer-Based Anomaly Detection System for OCT Image Embeddings',
      imageCaption: 'First page of the published IEEE CBMS paper.',
      newsOrder: 2,
      newsTitle: 'Deep Learning for Medical Imaging',
      newsLabel: 'Retinal OCT Research',
      authors: ['E. S. Piñeiro', 'A. Schlaen', 'R. Ramele', 'J. Gambini'],
      venue: '2025 IEEE 38th International Symposium on Computer-Based Medical Systems (CBMS), Madrid, Spain',
      tags: ['Deep Learning', 'Transformers', 'Medical Imaging', 'Retinopathy'],
      featured: true,
      sections: [
        {
          title: 'Research problem and contribution',
          paragraphs: [
            'The work addresses the detection of clinically relevant anomalies in retinal images, including Autoimmune Retinopathy, using a Transformer-based deep learning model over OCT image embeddings.'
          ]
        },
        {
          title: 'Publication record',
          paragraphs: [
            'Published in the proceedings of the 2025 IEEE 38th International Symposium on Computer-Based Medical Systems, pages 969–972.'
          ]
        }
      ],
      resources: [
        { label: 'Paper on IEEE Xplore', url: 'https://ieeexplore.ieee.org/document/11058724' },
        { label: 'DOI: 10.1109/CBMS65348.2025.00193', url: 'https://doi.org/10.1109/CBMS65348.2025.00193' }
      ],
      related: ['cbms-2025']
    },
    {
      id: 'swiss-ai-safety-days-2026',
      slug: 'conferences/swiss-ai-safety-days-2026',
      type: 'conference',
      category: 'Conference',
      title: '2026 Swiss AI Safety Days (SAISD)',
      subtitle: 'International conversations on alignment, interpretability, governance, and safe AI',
      summary: 'Selected to join international conversations on alignment, interpretability, governance, and safe AI at ETH Zurich.',
      date: 'November 2026',
      dateTime: '2026-11',
      image: 'assets/images/saisd/saisd.jpeg',
      imageAlt: 'Eugenia Piñeiro speaking with Yoshua Bengio at Swiss AI Safety Days',
      imageCaption: 'Swiss AI Safety Days at ETH Zurich, November 2026.',
      newsOrder: 1,
      newsLabel: 'ETH Zurich',
      venue: 'ETH Zurich, Zurich, Switzerland',
      tags: ['AI Safety', 'Alignment', 'Interpretability', 'Governance'],
      featured: true,
      gallery: [
        { src: 'assets/images/saisd/20261108_170540.jpg', alt: 'Eugenia Piñeiro outside ETH Zurich during Swiss AI Safety Days 2026' },
        { src: 'assets/images/saisd/20261107_084955.jpg', alt: 'Swiss AI Safety Days attendee badge at ETH Zurich' },
        { src: 'assets/images/saisd/20261108_162214.jpg', alt: 'Yoshua Bengio speaking during Swiss AI Safety Days 2026' },
        { src: 'assets/images/saisd/DSC05926.JPG', alt: 'Conference participants attending a Swiss AI Safety Days session' },
        { src: 'assets/images/saisd/DSC09874.jpeg', alt: 'Audience in a lecture hall during Swiss AI Safety Days 2026' }
      ],
      sections: [
        {
          title: 'Context and participation',
          paragraphs: [
            'I was selected to attend this international AI safety conference at ETH Zurich. The program created space for focused discussion of technical and institutional approaches to AI safety.'
          ]
        },
        {
          title: 'Research conversations',
          paragraphs: [
            'The discussions covered alignment, interpretability, governance, and other AI safety challenges with researchers and field leaders including Yoshua Bengio, Stuart Russell, Adam Gleave, and Adrian Hutter.'
          ]
        }
      ],
      resources: [
        { label: 'Conference reflection on LinkedIn', url: 'https://www.linkedin.com/feed/update/urn:li:activity:7526361888448868352/' }
      ],
      related: ['transformer-oct']
    },
    {
      id: 'artificializando-la-inteligencia',
      slug: 'book/artificializando-la-inteligencia',
      type: 'book',
      category: 'Book',
      title: 'Artificializando la inteligencia',
      subtitle: 'La búsqueda por sintetizar la inteligencia',
      summary: 'A journey from the fundamental concepts of artificial intelligence to state-of-the-art models and their current applications.',
      date: 'July 2026',
      dateTime: '2026-07',
      image: 'assets/images/cover.png',
      imageAlt: 'Portada del libro Artificializando la inteligencia',
      imageCaption: 'Portada de Artificializando la inteligencia: La búsqueda por sintetizar la inteligencia.',
      newsOrder: 3,
      newsImage: 'assets/images/libro2.png',
      newsImageAlt: 'Eugenia Piñeiro presenting Artificializando la Inteligencia',
      newsLabel: 'ALAI 2026',
      tags: ['Artificial Intelligence', 'Machine Learning', 'Deep Learning'],
      featured: true,
      sections: [
        {
          title: 'Descripción y motivación',
          paragraphs: [
            'La Inteligencia Artificial se ha convertido en un término ampliamente difundido, pasando de ser un concepto propio del ámbito informático y académico a convertirse en un tema de discusión cotidiano en la ronda de mate.',
            'En este libro el lector es guiado a través de los principales conceptos que estructuran el campo de la Inteligencia Artificial, construyendo un puente entre los fundamentos teóricos y los sistemas que hoy definen el estado del arte.'
          ]
        },
        {
          title: 'El recorrido',
          paragraphs: [
            'El recorrido abarca desde los enfoques clásicos y los algoritmos genéticos hasta los primeros modelos basados en el perceptrón, incorporando nociones fundamentales de ciencia de datos, optimización y evaluación de modelos.',
            'Sobre estas bases, introduce el Aprendizaje Automático y el Aprendizaje Profundo: redes de Hopfield, regla de Oja, mapas de Kohonen, Redes Convolucionales, Autoencoders, Redes Generativas Adversariales y Transformers.'
          ]
        },
        {
          title: 'Industria y reflexión',
          paragraphs: [
            'El libro presenta aplicaciones en contextos de la industria e invita a reflexionar sobre los desafíos y limitaciones de los modelos más complejos: ¿hasta dónde hemos llegado en nuestra búsqueda por artificializar la inteligencia?'
          ]
        }
      ],
      resources: [
        { label: 'Sitio oficial del libro', url: 'https://artificializandolainteligencia.github.io/' }
      ],
      related: []
    },
    {
      id: 'vae-confocal-microscopy',
      slug: 'publications/vae-confocal-microscopy',
      type: 'publication',
      category: 'Scientific publication',
      title: 'Variational Autoencoder as a Data Augmentation Tool for Confocal Microscopy Images',
      summary: 'Synthetic microscopy image generation for Retinoblastoma research using a Variational Autoencoder as a data augmentation technique.',
      date: 'June 2023',
      dateTime: '2023-06',
      image: 'assets/images/vae.png',
      imageAlt: 'First page of Variational Autoencoder as a Data Augmentation Tool for Confocal Microscopy Images',
      imageCaption: 'First page of the published IEEE CBMS paper.',
      newsOrder: 5,
      newsTitle: 'Variational Autoencoder for Confocal Microscopy Images',
      newsImage: 'assets/images/2023.jpg',
      newsImageAlt: "Eugenia Piñeiro attending IEEE CBMS 2023 in L'Aquila",
      newsLabel: 'CBMS 2023 Italy',
      authors: ['E. S. Piñeiro', 'R. Ramele', 'J. Gambini'],
      venue: "2023 IEEE 36th International Symposium on Computer-Based Medical Systems (CBMS), L'Aquila, Italy",
      tags: ['Autoencoders', 'Data Augmentation', 'Microscopy', 'Retinoblastoma'],
      featured: true,
      sections: [
        {
          title: 'Research contribution',
          paragraphs: [
            'The study applies a Variational Autoencoder as a data augmentation technique to generate synthetic confocal microscopy images that imitate the penetration process of Topotecan for Retinoblastoma research.'
          ]
        },
        {
          title: 'Publication record',
          paragraphs: [
            "Published in the proceedings of the 2023 IEEE 36th International Symposium on Computer-Based Medical Systems, pages 882–885."
          ]
        }
      ],
      resources: [
        { label: 'Paper on IEEE Xplore', url: 'https://ieeexplore.ieee.org/abstract/document/10178851' },
        { label: 'DOI: 10.1109/CBMS58004.2023.00336', url: 'https://doi.org/10.1109/CBMS58004.2023.00336' }
      ],
      related: ['transformer-oct']
    },
    {
      id: 'cbms-2025',
      slug: 'conferences/cbms-2025',
      type: 'conference',
      category: 'Conference presentation',
      title: '2025 IEEE 38th International Symposium on Computer-Based Medical Systems',
      subtitle: 'Presenting Transformer-based anomaly detection for retinal OCT image embeddings',
      summary: 'Presented the Transformer-based OCT anomaly detection research at IEEE CBMS in Madrid.',
      date: 'June 2025',
      dateTime: '2025-06',
      image: 'assets/images/cbms2025.png',
      imageAlt: "Eugenia Piñeiro's attendee badge for IEEE CBMS 2025 in Madrid",
      imageCaption: 'IEEE CBMS 2025, Madrid, Spain.',
      newsOrder: 4,
      newsTitle: '2025 IEEE CBMS',
      newsLabel: 'CBMS 2025 Spain',
      venue: 'Universidad Politécnica de Madrid, Madrid, Spain',
      tags: ['Medical Imaging', 'Transformers', 'Research Presentation'],
      featured: false,
      sections: [
        {
          title: 'Academic activity',
          paragraphs: [
            'Presented “A Transformer-Based Anomaly Detection System for OCT Image Embeddings” at the 2025 IEEE 38th International Symposium on Computer-Based Medical Systems.'
          ]
        },
        {
          title: 'Conference context',
          paragraphs: [
            'Hosted by Universidad Politécnica de Madrid, IEEE CBMS brought together clinicians, researchers, and engineers working on computer-based medical systems, including AI in healthcare, medical image analysis, clinical decision support, medical data mining, and health informatics.'
          ]
        },
        {
          title: 'Related research',
          paragraphs: [
            'The presentation focused on a system for detecting clinically relevant anomalies in retinal OCT image embeddings using a Transformer-based deep learning model.'
          ]
        }
      ],
      resources: [
        { label: 'Conference reflection on LinkedIn', url: 'https://www.linkedin.com/feed/update/urn:li:activity:7345557196497117184/' },
        { label: 'Related paper', url: '/publications/transformer-oct/' }
      ],
      related: ['transformer-oct']
    },
    {
      id: 'cbms-2023',
      slug: 'conferences/cbms-2023',
      type: 'conference',
      category: 'Conference presentation',
      title: '2023 IEEE 36th International Symposium on Computer-Based Medical Systems (CBMS)',
      subtitle: 'Presenting Variational Autoencoder research for confocal microscopy images',
      summary: 'Presented the Variational Autoencoder data-augmentation research at IEEE CBMS in L’Aquila.',
      date: 'June 2023',
      dateTime: '2023-06',
      image: 'assets/images/2023.jpg',
      imageAlt: "Eugenia Piñeiro attending IEEE CBMS 2023 in L'Aquila",
      imageCaption: 'IEEE CBMS 2023, L’Aquila, Italy.',
      venue: "Università degli Studi dell'Aquila, L’Aquila, Italy",
      tags: ['Medical Imaging', 'Autoencoders', 'Research Presentation'],
      featured: false,
      sections: [
        {
          title: 'Academic activity',
          paragraphs: [
            'Presented “Variational Autoencoder as a Data Augmentation Tool for Confocal Microscopy Images” at the 2023 IEEE 36th International Symposium on Computer-Based Medical Systems.'
          ]
        },
        {
          title: 'Related research',
          paragraphs: [
            'The presentation covered synthetic microscopy image generation for Retinoblastoma research using a Variational Autoencoder as a data-augmentation technique.'
          ]
        }
      ],
      resources: [
        { label: 'Conference reflection on LinkedIn', url: 'https://www.linkedin.com/feed/update/urn:li:activity:7087102008540721152/' },
        { label: 'Related paper', url: 'https://ieeexplore.ieee.org/abstract/document/10178851' }
      ],
      related: ['vae-confocal-microscopy']
    },
    {
      id: 'jiaais-2022',
      slug: 'conferences/jiaais-2022',
      type: 'conference',
      category: 'Conference presentation',
      title: '2022 Interdisciplinary Conference on Advanced Analysis of Images and Signals (JIAAIS)',
      subtitle: 'Deep learning methods for microscopy image analysis and interpretation',
      summary: 'Presented work on deep learning methods for the analysis and interpretation of microscopy images.',
      date: 'October 2022',
      dateTime: '2022-10',
      image: 'assets/images/paper3.png',
      imageAlt: 'First page of Deep Learning Methods in Analysis and Interpretation of Microscopy Images',
      imageCaption: 'The research presented at JIAAIS 2022 and published in AJEA.',
      venue: 'Buenos Aires, Argentina',
      tags: ['Deep Learning', 'Microscopy', 'Research Presentation'],
      featured: false,
      sections: [
        {
          title: 'Academic activity',
          paragraphs: [
            'Presented “Deep Learning Methods in Analysis and Interpretation of Microscopy Images” at the 2022 Interdisciplinary Conference on Advanced Analysis of Images and Signals.'
          ]
        },
        {
          title: 'Related research',
          paragraphs: [
            'The work was subsequently published in AJEA, the academic proceedings of Universidad Tecnológica Nacional.'
          ]
        }
      ],
      resources: [
        { label: 'Published paper', url: 'https://rtyc.utn.edu.ar/index.php/ajea/article/view/1363/1226' },
        { label: 'DOI: 10.33414/ajea.1363.2024', url: 'https://doi.org/10.33414/ajea.1363.2024' }
      ],
      related: []
    },
    {
      id: 'microscopy-image-analysis',
      slug: 'research/microscopy-image-analysis',
      type: 'research',
      category: 'Research project',
      title: 'Microscopy Image Analysis',
      subtitle: "Master's thesis",
      summary: 'Generation and analysis of Retinoblastoma microscopy images with deep learning, machine learning, and image-processing methods.',
      date: 'June 2022',
      dateTime: '2022-06',
      image: 'assets/images/2023.png',
      imageAlt: 'Scientific microscopy imagery associated with Retinoblastoma research',
      imageCaption: 'Microscopy image analysis formed the focus of the completed master’s thesis.',
      status: 'Completed master’s thesis',
      tags: ['Deep Learning', 'Image Processing', 'Machine Learning', 'Retinoblastoma'],
      featured: true,
      sections: [
        {
          title: 'Research question and motivation',
          paragraphs: [
            'The thesis investigated the generation and analysis of Retinoblastoma images to support the study of chemotherapy penetration in ocular melanoma.'
          ]
        },
        {
          title: 'Methodology',
          paragraphs: [
            'The work combined deep learning for image generation with machine-learning and image-processing algorithms for microscopy image analysis.'
          ]
        },
        {
          title: 'Research status',
          paragraphs: [
            'This work was completed as a master’s thesis in June 2022.'
          ]
        }
      ],
      resources: [],
      related: ['vae-confocal-microscopy']
    },
    {
      id: 'speech-to-text',
      slug: 'projects/speech-to-text',
      type: 'engineering',
      category: 'Engineering project',
      title: 'Speech to Text',
      summary: 'An automatic speech-recognition agent using Transformer models to transcribe English and Spanish audio files.',
      date: 'January 2024',
      dateTime: '2024-01',
      status: 'Completed project',
      tags: ['NLP', 'Python', 'Transformers'],
      featured: true,
      sections: [
        {
          title: 'Problem statement',
          paragraphs: [
            'The project provides automatic transcription of English and Spanish audio files.'
          ]
        },
        {
          title: 'Technical solution',
          paragraphs: [
            'The implementation uses Transformer-based automatic speech recognition and is developed in Python.'
          ]
        },
        {
          title: 'Implementation',
          paragraphs: [
            'The source repository contains the project implementation and usage information.'
          ]
        }
      ],
      resources: [
        { label: 'GitHub repository', url: 'https://github.com/eugepineiro/speech-to-text' }
      ],
      related: []
    }
  ];
}());
