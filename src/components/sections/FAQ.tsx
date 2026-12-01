import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs: { question: string; answer: React.ReactNode }[] = [
    {
        question: "¿Cómo accedo a mis recibos de sueldo?",
        answer: "Puede acceder a sus recibos de sueldo a través del Portal de Recibos haciendo clic en 'Ver Mis Recibos' o 'Acceso a Mis Recibos' en el menú superior. Necesitará su usuario y contraseña proporcionados por el SIAP.",
    },
    {
        question: "¿Cómo creo un usuario para acceder a mis recibos de sueldo?",
        answer: "Para el alta de un usuario que accederá por primera vez al sistema de recibos de sueldo, el trámite es necesariamente presencial, ya que requiere la verificación de identidad del titular. Deberá presentarse personalmente en las oficinas del Sistema Integrado de Administración de Personal (SIAP), ubicadas en Sarmiento 1847, 4° piso, de lunes a viernes, de 7:00 a 13:00 hs, con su DNI físico o versión digital.",
    },
    {
        question: "¿Qué tengo que hacer  si olvidé mi contraseña?",
        answer: "Debe hacer clic en el botón rojo “Recuperar contraseña”. En la sección “Recuperación de clave”, deberá seguir los pasos indicados por el sistema. Las instrucciones de recuperación serán enviadas al correo electrónico vinculado a su cuenta. En caso de no utilizar más el correo registrado, deberá solicitar el blanqueo de contraseña y/o la actualización del correo electrónico asociado al sistema.",
    },
    {
        question: "¿Cómo realizo el blanqueo de contraseña o modifico el correo electrónico asociado a mi usuario?",
        answer: "Para realizar el blanqueo de contraseña o modificar el correo electrónico asociado a su usuario, deberá presentarse personalmente en las oficinas del Sistema Integrado de Administración de Personal (SIAP), ubicadas en Sarmiento 1847, 4° piso, de lunes a viernes, de 7:00 a 13:00 hs, con su DNI físico o versión digital. Se recuerda que el trámite es de carácter presencial, ya que implica la verificación de identidad del titular del usuario. En caso de no poder asistir personalmente, deberá comunicar la situación al Jefe de Personal de su organismo, quien podrá gestionar una solicitud formal de cambio de datos ante la Direcciòn de Sistemas e Informaciòn de Personal.",
    },
    {
        question: "¿Cuál es el horario de atención del SIAP?",
        answer: "El SIAP atiende de Lunes a Viernes de 07:00 a 13:00 hs, en días hábiles administrativos. Nuestra oficina está ubicada en Sarmiento 1835, Posadas, Misiones.",
    },
    {
        question: "¿Dónde puedo solicitar mis recibos de sueldo si estoy en actividad?",
        answer: "Si se encuentra en actividad, puede consultar y descargar sus recibos de sueldo ingresando con su usuario y contraseña en la página web oficial del Sistema Integrado de Administración de Personal (SIAP). Desde allí podrá visualizarlos e imprimirlos en cualquier momento.",
    },
    {
        question: "¿Dónde debo solicitar mis recibos de sueldo si estoy jubilado/a?",
        answer: <>Una vez tramitada la jubilación, el Instituto de Previsión Social (IPS) es el organismo encargado de la gestión y emisión de los recibos de haberes correspondientes a jubilados y pensionados. Puede acceder a sus recibos creando su cuenta de usuario en el portal del IPS:{" "}<a href="https://previsional.ipsmisiones.com.ar/" target="_blank" rel="noopener noreferrer" className="text-brand-primary dark:text-brand-accent underline underline-offset-2 hover:opacity-80 transition-opacity">previsional.ipsmisiones.com.ar</a></>,
    },
    {
        question: "¿El SIAP contesta oficios?",
        answer: "No. El SIAP es un sistema destinado al procesamiento de las liquidaciones de haberes de los trabajadores de la Administración Pública Provincial. Desde el sistema únicamente pueden verificarse las sumas procesadas y liquidadas, pero no resulta posible corroborar si dichas sumas fueron efectivamente percibidas por el agente. Por tal motivo, cuando se reciben oficios solicitando recibos de sueldo, se realiza el pase correspondiente al Servicio Administrativo, a fin de que remita la documentación e información pertinente. Por ello, se recomienda que, en caso de oficios judiciales requiriendo información correspondiente a organismos centrales, los mismos sean dirigidos directamente a Contaduría General de la Provincia; y en caso de organismos descentralizados, sean dirigidos directamente a dichos organismos.",
    },
    {
        question: "¿Qué requisitos debe cumplir un OFICIO JUDICIAL INFORMATIVO?",
        answer: "Se considera OFICIO JUDICIAL INFORMATIVO aquel que tiene por objeto obtener informes sobre sobre hechos concretos, claramente individualizados, controvertidos en el proceso y que resulten de la documentación, archivo o registro contable del informado, debiendo contener el mismo la transcripción de los artículos 400,401 y 402 del CPCCFyVFM.",
    },
];

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="py-24 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
            <div className="container mx-auto px-4 md:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                        Preguntas Frecuentes
                    </h2>
                    <p className="text-lg text-slate-600 dark:text-slate-400">
                        Resolvé tus dudas sobre el SIAP y nuestros servicios.
                    </p>
                </div>

                <div className="max-w-3xl mx-auto space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.05 }}
                            className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                                aria-expanded={openIndex === index}
                            >
                                <span className="font-semibold text-slate-900 dark:text-white">{faq.question}</span>
                                <ChevronDown
                                    className={`h-5 w-5 text-brand-primary dark:text-brand-accent shrink-0 transition-transform duration-200 ${openIndex === index ? "rotate-180" : ""}`}
                                />
                            </button>
                            {openIndex === index && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="px-6 pb-5"
                                >
                                    <div className="text-slate-600 dark:text-slate-400 leading-relaxed">{faq.answer}</div>
                                </motion.div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}