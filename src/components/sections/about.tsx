import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";

export default function About() {
  return (
    <section id="about" className="py-12 sm:py-16 lg:py-20">
      <Container className="flex flex-col gap-8">
        <SectionHeading index="01" title="Tentang Saya" />
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h3 className="font-heading text-xl sm:text-2xl font-semibold text-foreground">
              Backend Developer & Robotics Engineer
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Lulusan Teknik Informatika Universitas Islam Sultan Agung dengan pengalaman dalam pengembangan perangkat lunak, backend, <span className="text-foreground font-medium">embedded system, dan robotika</span>. Aktif dalam riset dan kompetisi robotika hingga tingkat nasional serta meraih <span className="text-foreground font-medium">Juara 2 kompetisi Web Development tingkat nasional</span>.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Terbiasa menggunakan <span className="text-foreground font-medium">Golang, PHP, Python, C/C++, SQL, dan ESP32</span> dalam pengembangan sistem. Memiliki pengalaman membangun sistem navigasi dan pemrograman <span className="text-foreground font-medium">Automated Guided Vehicle (AGV)</span>, arsitektur <span className="text-foreground font-medium">RESTful API berkinerja tinggi</span>, serta aplikasi web modern. Berbasis di Batang, Jawa Tengah, terbuka untuk kolaborasi engineering backend, cloud, dan IoT.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
