import { Head, Link, usePage } from '@inertiajs/react';
import { dashboard, login } from '@/routes';
import { register } from '@/routes';

export default function Welcome() {
    const { auth } = usePage().props;

    return (
<div className="min-h-screen bg-[#f3f3f3] overflow-hidden">
            {/* Navbar */}
            <nav className="flex justify-between items-center px-12 py-8">
                <img
                    src="/images/logo.png"
                    alt="ClickUp"
                    className="h-30"
                />

                <div className="flex items-center gap-10">
                    <span className='text-black'>
                    <a href="#">Couriers Corporativos</a>
                    <a href="#">Sobre Nosotros</a>
                    <a href="#">Afilia tu Negocio</a>
                    <a href="#">Mi Perfil</a>
                    </span>
                </div>
            </nav>

            {/* Hero */}
            <section className="relative flex min-h-[700px]">
                {/* Texto Izquierda */}
                <div className="w-1/2 flex flex-col justify-center pl-12 z-10">
                    <h1 className="text-7xl font-light leading-tight">
                        <span className='text-black'>
                        ¿Lo quieres?

                        <br />
                        ¡Lo tienes!
                        </span>
                    </h1>

                    <p className="mt-8 text-2xl text-orange-500 max-w-lg">
                        Presentes en 15 ciudades del interior y seguimos
                        creciendo. Elige la app de delivery 100% peruana:
                        ClickUp
                    </p>

                    <button className="mt-10 bg-orange-500 text-white px-10 py-4 rounded-full text-2xl w-fit">
                        Ordenar Ahora
                    </button>
                </div>

                {/* Fondo Naranja */}
                <div className="absolute right-0 top-0">
                    <img
                        src="/images/Banner.jpg"
                        alt=""
                        className="w-[950px]"
                    />
                </div>
            </section>

            {/* Sección Inferior */}
            <section className="relative py-20 text-center">
                <img
                    src="/images/fondo-gris.png"
                    alt=""
                    className="absolute left-0 bottom-0 w-[700px] opacity-40"
                />

                <h2 className="text-5xl font-light relative z-10">
                    ¡Encuentra más de lo que necesitas!
                </h2>
            </section>
        </div>
    );
}
