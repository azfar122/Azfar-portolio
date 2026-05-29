import FadeIn from './FadeIn';


const SERVICES = [
  {
    number: '01',
    title: 'Full-Stack Development',
    description:
      'End-to-end web applications using modern frameworks with microservices architecture and scalable infrastructure. Building complete digital products from frontend to backend.',
  },
  {
    number: '02',
    title: 'Mobile Apps',
    description:
      'Cross-platform iOS & Android apps with React Native, featuring secure authentication, payments, and seamless API integrations for a native experience.',
  },
  {
    number: '03',
    title: 'AI Integration',
    description:
      'Intelligent chatbots, automated workflows, and AI-powered features using OpenAI, GPT, and machine learning APIs to enhance your products.',
  },
  {
    number: '04',
    title: 'Enterprise Backend',
    description:
      'Scalable Java Spring Boot applications with microservices, JWT authentication, and complex API orchestration for enterprise-grade solutions.',
  },
  {
    number: '05',
    title: 'Cloud & DevOps',
    description:
      'AWS and Google Cloud deployments with Docker containerization, Jenkins CI/CD, and automated workflows for reliable infrastructure.',
  },
  {
    number: '06',
    title: 'API Integration',
    description:
      'Seamless integration with Meta, Google Ads, TikTok, Stripe, OpenAI and more with secure token handling and webhook management.',
  },
];

const ServicesSection = () => {
  return (
    <section
      id="services"
      className="relative w-full bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn y={40}>
        <h2
          className="text-center font-black uppercase text-[#0C0C0C] mb-16 sm:mb-20 md:mb-28 leading-none"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Services
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-5xl">
        {SERVICES.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.1} y={30}>
            <div
              className="flex flex-row items-start gap-6 sm:gap-10 md:gap-14 py-8 sm:py-10 md:py-12"
              style={{
                borderTop: '1px solid rgba(12, 12, 12, 0.15)',
                ...(i === SERVICES.length - 1
                  ? { borderBottom: '1px solid rgba(12, 12, 12, 0.15)' }
                  : {}),
              }}
            >
              <div
                className="shrink-0 font-black text-[#0C0C0C] leading-none"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {service.number}
              </div>

              <div className="group flex flex-col gap-3 sm:gap-4 md:gap-5 pt-2 sm:pt-3 md:pt-4">
                <h3
                  className="font-medium uppercase text-[#0C0C0C] leading-tight relative inline-block w-fit"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {service.title}
                  <span className="absolute left-0 -bottom-1 h-px w-0 bg-[#0C0C0C]/60 transition-all duration-500 group-hover:w-full" />
                </h3>
                <p
                  className="font-light leading-relaxed text-[#0C0C0C] max-w-2xl"
                  style={{
                    fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)',
                    opacity: 0.6,
                  }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
