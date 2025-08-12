import React, { useState } from 'react';
import { Download, Save, ChevronRight, ChevronDown } from 'lucide-react';

const ChatbotSurvey = () => {
  const [responses, setResponses] = useState({});
  const [expandedSections, setExpandedSections] = useState({});

  const sections = [
    {
      id: 'general',
      title: '1. Contexto y Objetivos Generales',
      questions: [
        {
          id: 'objetivo_principal',
          question: '¿Cuál es el objetivo principal que su área busca lograr con este chatbot?',
          type: 'textarea'
        },
        {
          id: 'problemas_resolver',
          question: '¿Qué problemas actuales espera resolver?',
          type: 'textarea'
        },
        {
          id: 'metricas_exito',
          question: '¿Cómo medirá el éxito de la implementación? (Métricas SMART)',
          type: 'textarea'
        }
      ]
    },
    {
      id: 'usuarios',
      title: '2. Usuarios y Canales de Interacción',
      questions: [
        {
          id: 'usuarios_principales',
          question: '¿Quiénes serán los usuarios principales del chatbot?',
          type: 'checkbox',
          options: ['Estudiantes', 'Personal administrativo', 'Proveedores', 'Profesores', 'Visitantes/Público general', 'Otros']
        },
        {
          id: 'canales_disponibles',
          question: '¿Por qué canales debe estar disponible el chatbot?',
          type: 'checkbox',
          options: ['Sitio web institucional', 'WhatsApp', 'Microsoft Teams', 'Facebook Messenger', 'Aplicación móvil', 'Otros']
        },
        {
          id: 'autenticacion_requerida',
          question: '¿Se requiere autenticación para los casos de uso?',
          type: 'radio',
          options: ['Sí, para todos los casos', 'Solo para algunos casos específicos', 'No se requiere autenticación']
        }
      ]
    },
    {
      id: 'casos_uso',
      title: '3. Casos de Uso y Alcance Funcional',
      questions: [
        {
          id: 'preguntas_frecuentes',
          question: '¿Qué preguntas frecuentes debe responder el chatbot de forma automatizada?',
          type: 'textarea'
        },
        {
          id: 'procesos_tramites',
          question: '¿Qué procesos o trámites desea que el chatbot pueda iniciar o completar?',
          type: 'textarea'
        },
        {
          id: 'informacion_tiempo_real',
          question: '¿Qué información o datos debe consultar el chatbot en tiempo real?',
          type: 'textarea'
        },
        {
          id: 'escalamiento_humano',
          question: '¿Qué casos deben escalarse a personal humano?',
          type: 'textarea'
        },
        {
          id: 'flujos_aprobacion',
          question: '¿Existen flujos de aprobación o autorización que el chatbot deba manejar?',
          type: 'textarea'
        }
      ]
    },
    {
      id: 'integraciones',
      title: '4. Integraciones Necesarias',
      questions: [
        {
          id: 'sistemas_integracion',
          question: '¿Con qué sistemas internos debe integrarse el chatbot?',
          type: 'checkbox',
          options: ['SIS (Sistema de Información Estudiantil)', 'ERP', 'Gestor documental', 'CRM', 'Sistema de bibliotecas', 'Sistema financiero', 'Otros']
        },
        {
          id: 'informacion_sistemas',
          question: '¿Qué información específica debe extraer o enviar a cada sistema?',
          type: 'textarea'
        },
        {
          id: 'apis_disponibles',
          question: '¿Existen APIs disponibles para estos sistemas? ¿Quién las gestiona?',
          type: 'textarea'
        }
      ]
    },
    {
      id: 'reglas_negocio',
      title: '5. Reglas de Negocio y Priorización',
      questions: [
        {
          id: 'politicas_normativas',
          question: '¿Existen políticas o normativas internas que el chatbot deba cumplir?',
          type: 'textarea'
        },
        {
          id: 'procesos_prioritarios',
          question: '¿Qué procesos o casos de uso son prioritarios para la primera fase?',
          type: 'textarea'
        },
        {
          id: 'limitaciones_actuales',
          question: '¿Qué limitaciones actuales debemos considerar (tecnológicas, legales, de personal)?',
          type: 'textarea'
        }
      ]
    },
    {
      id: 'experiencia_usuario',
      title: '6. Experiencia de Usuario',
      questions: [
        {
          id: 'tono_comunicacion',
          question: '¿Qué tono y estilo debe tener la comunicación del chatbot?',
          type: 'radio',
          options: ['Formal y profesional', 'Casual y amigable', 'Técnico especializado', 'Mixto según el contexto']
        },
        {
          id: 'soporte_multilingue',
          question: '¿Se requiere soporte multilingüe?',
          type: 'radio',
          options: ['Sí, español e inglés', 'Sí, otros idiomas adicionales', 'No, solo español']
        },
        {
          id: 'gestion_feedback',
          question: '¿Cómo se gestionará el feedback de los usuarios?',
          type: 'textarea'
        }
      ]
    },
    {
      id: 'seguridad',
      title: '7. Seguridad y Cumplimiento',
      questions: [
        {
          id: 'requisitos_seguridad',
          question: '¿Qué requisitos de seguridad y privacidad son obligatorios?',
          type: 'textarea'
        },
        {
          id: 'consentimiento_datos',
          question: '¿Se requiere registro de consentimiento de uso de datos?',
          type: 'radio',
          options: ['Sí, obligatorio', 'Sí, opcional', 'No se requiere']
        },
        {
          id: 'politica_retencion',
          question: '¿Qué política de retención y anonimización de datos aplica?',
          type: 'textarea'
        }
      ]
    },
    {
      id: 'metricas',
      title: '8. Métricas y Reporting',
      questions: [
        {
          id: 'kpis_medir',
          question: '¿Qué indicadores clave de desempeño (KPIs) deben medirse?',
          type: 'textarea'
        },
        {
          id: 'frecuencia_reportes',
          question: '¿Qué frecuencia de reportes se necesita?',
          type: 'radio',
          options: ['Diaria', 'Semanal', 'Mensual', 'Trimestral', 'Bajo demanda']
        },
        {
          id: 'nivel_detalle_reportes',
          question: '¿Qué nivel de detalle debe incluir cada reporte?',
          type: 'textarea'
        }
      ]
    },
    {
      id: 'operacion',
      title: '9. Operación y Gobernanza',
      questions: [
        {
          id: 'responsable_contenidos',
          question: '¿Quién será responsable de la gestión de contenidos y base de conocimientos?',
          type: 'textarea'
        },
        {
          id: 'procesos_actualizacion',
          question: '¿Qué procesos internos se implementarán para actualizar y validar la información?',
          type: 'textarea'
        },
        {
          id: 'manejo_incidencias',
          question: '¿Cómo se manejarán incidencias y mantenimiento del chatbot?',
          type: 'textarea'
        }
      ]
    },
    {
      id: 'validacion',
      title: '10. Validación y Próximos Pasos',
      questions: [
        {
          id: 'aprobacion_requerimientos',
          question: '¿Quién debe aprobar estos requerimientos?',
          type: 'textarea'
        },
        {
          id: 'areas_revision',
          question: '¿Qué áreas o roles deben participar en la revisión final?',
          type: 'textarea'
        },
        {
          id: 'plazo_validacion',
          question: '¿Cuál es el plazo máximo para la validación del documento?',
          type: 'text'
        }
      ]
    },
    {
      id: 'tecnico',
      title: '11. Contexto Técnico',
      questions: [
        {
          id: 'arquitectura_nube',
          question: '¿Se ha considerado una arquitectura de nube? ¿Cuál es la plataforma preferida?',
          type: 'radio',
          options: ['AWS', 'Google Cloud', 'Microsoft Azure', 'Infraestructura propia', 'Sin preferencia definida']
        },
        {
          id: 'contenedores',
          question: '¿Existe preferencia por el uso de contenedores (Docker, Kubernetes)?',
          type: 'radio',
          options: ['Sí, se prefiere', 'Indiferente', 'No, se prefiere arquitectura tradicional']
        },
        {
          id: 'tecnologias_nlp',
          question: '¿Qué tecnologías de NLP o IA se prefieren?',
          type: 'checkbox',
          options: ['Dialogflow', 'AWS Lex', 'Azure Bot Service', 'Watson Assistant', 'Solución personalizada', 'Sin preferencia']
        },
        {
          id: 'gestion_apis',
          question: '¿Cómo se gestionan actualmente las APIs internas?',
          type: 'textarea'
        },
        {
          id: 'volumen_solicitudes',
          question: '¿Cuál es el volumen de solicitudes esperado por hora?',
          type: 'text'
        },
        {
          id: 'formato_informacion',
          question: '¿En qué formato se encuentra la información oficial (FAQ, manuales, reglamentos)?',
          type: 'textarea'
        },
        {
          id: 'base_datos_reportes',
          question: '¿Qué tipo de base de datos y herramienta de visualización se usará para reportes?',
          type: 'textarea'
        },
        {
          id: 'sdlc_gestion',
          question: '¿Cómo se gestiona el ciclo de vida del desarrollo de software? ¿Existen pipelines de CI/CD?',
          type: 'textarea'
        },
        {
          id: 'equipo_mantenimiento',
          question: '¿Quién será el equipo técnico responsable del mantenimiento?',
          type: 'textarea'
        },
        {
          id: 'plan_escalabilidad',
          question: '¿Existe un plan de escalabilidad para manejar picos de demanda?',
          type: 'textarea'
        }
      ]
    }
  ];

  const handleInputChange = (questionId, value) => {
    setResponses(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const downloadJSON = () => {
    const dataToDownload = {
      timestamp: new Date().toISOString(),
      survey_title: "Requerimientos Chatbot Universitario",
      responses: responses
    };
    
    const blob = new Blob([JSON.stringify(dataToDownload, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chatbot_requirements_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const downloadTXT = () => {
    let txtContent = "CUESTIONARIO DE REQUERIMIENTOS - CHATBOT UNIVERSITARIO\n";
    txtContent += "="*60 + "\n";
    txtContent += `Fecha de respuesta: ${new Date().toLocaleString()}\n\n`;

    sections.forEach(section => {
      txtContent += `${section.title}\n`;
      txtContent += "-".repeat(section.title.length) + "\n\n";
      
      section.questions.forEach(question => {
        txtContent += `${question.question}\n`;
        const response = responses[question.id];
        if (response) {
          if (Array.isArray(response)) {
            txtContent += `Respuesta: ${response.join(', ')}\n`;
          } else {
            txtContent += `Respuesta: ${response}\n`;
          }
        } else {
          txtContent += "Respuesta: [Sin responder]\n";
        }
        txtContent += "\n";
      });
      txtContent += "\n";
    });

    const blob = new Blob([txtContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chatbot_requirements_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const renderQuestion = (question) => {
    const value = responses[question.id] || '';

    switch (question.type) {
      case 'textarea':
        return (
          <textarea
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows="4"
            value={value}
            onChange={(e) => handleInputChange(question.id, e.target.value)}
            placeholder="Escriba su respuesta aquí..."
          />
        );
      
      case 'text':
        return (
          <input
            type="text"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={value}
            onChange={(e) => handleInputChange(question.id, e.target.value)}
            placeholder="Escriba su respuesta aquí..."
          />
        );
      
      case 'radio':
        return (
          <div className="space-y-2">
            {question.options.map((option, index) => (
              <label key={index} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name={question.id}
                  value={option}
                  checked={value === option}
                  onChange={(e) => handleInputChange(question.id, e.target.value)}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <span className="text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        );
      
      case 'checkbox':
        const selectedValues = Array.isArray(value) ? value : [];
        return (
          <div className="space-y-2">
            {question.options.map((option, index) => (
              <label key={index} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedValues.includes(option)}
                  onChange={(e) => {
                    const newValues = e.target.checked
                      ? [...selectedValues, option]
                      : selectedValues.filter(v => v !== option);
                    handleInputChange(question.id, newValues);
                  }}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <span className="text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        );
      
      default:
        return null;
    }
  };

  const getResponseCount = () => {
    return Object.keys(responses).filter(key => {
      const value = responses[key];
      return value && (typeof value === 'string' ? value.trim() : true) && (Array.isArray(value) ? value.length > 0 : true);
    }).length;
  };

  const getTotalQuestions = () => {
    return sections.reduce((total, section) => total + section.questions.length, 0);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Cuestionario de Requerimientos - Chatbot Universitario
        </h1>
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
          <p className="text-blue-700">
            <strong>Progreso:</strong> {getResponseCount()} de {getTotalQuestions()} preguntas respondidas
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(getResponseCount() / getTotalQuestions()) * 100}%` }}
            ></div>
          </div>
        </div>
        
        <div className="flex justify-center mb-6">
          <button
            onClick={downloadJSON}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors font-semibold"
          >
            <Download size={20} />
            Descargar Respuestas
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {sections.map((section) => {
          const isExpanded = expandedSections[section.id];
          return (
            <div key={section.id} className="border border-gray-200 rounded-lg">
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-t-lg transition-colors"
              >
                <h2 className="text-xl font-semibold text-gray-800">{section.title}</h2>
                {isExpanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
              </button>
              
              {isExpanded && (
                <div className="p-6 space-y-6">
                  {section.questions.map((question) => (
                    <div key={question.id} className="space-y-3">
                      <label className="block text-lg font-medium text-gray-700">
                        {question.question}
                      </label>
                      {renderQuestion(question)}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-600">
          <strong>Nota:</strong> Las respuestas se guardan automáticamente mientras escribe. 
          Use los botones de descarga para exportar sus respuestas en formato JSON o TXT para análisis posterior.
        </p>
      </div>
    </div>
  );
};

export default ChatbotSurvey;