import { useEffect, useState } from 'react';
import { 
  MonitorPlay, 
  Megaphone, 
  LineChart, 
  Video, 
  PhoneCall, 
  ArrowRight,
  Sparkles,
  Award,
  Globe,
  TrendingUp,
  Mail
} from 'lucide-react';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <div className="logo">
            <Sparkles className="text-gradient" size={28} />
            <span>OptiReach</span>
          </div>
          <div className="nav-links">
            <a href="#home" className="nav-link">หน้าหลัก</a>
            <a href="#services" className="nav-link">บริการของเรา</a>
            <a href="#benefits" className="nav-link">จุดเด่น</a>
            <a href="#contact" className="nav-link">ติดต่อเรา</a>
          </div>
          <a href="#contact" className="btn btn-primary" style={{ padding: '0.6rem 1.5rem', fontSize: '0.95rem' }}>
            ปรึกษาฟรี
          </a>
        </div>
      </nav>

      <section id="home" className="hero">
        <div className="hero-bg-shape"></div>
        <div className="hero-bg-shape-2"></div>
        
        <div className="container">
          <div className="hero-content animate-fade-in-up">
            <div className="hero-badge">
              <Award size={16} /> เอเจนซี่โฆษณาครบวงจรระดับพรีเมียม
            </div>
            
            <h1 className="hero-title">
              ยกระดับแบรนด์ของคุณสู่<br/>
              <span className="text-gradient">จุดสูงสุดของธุรกิจ</span>
            </h1>
            
            <p className="hero-subtitle">
              OptiReach Ltd. ขับเคลื่อนธุรกิจด้วยความคิดสร้างสรรค์และข้อมูล (Data-Driven) เราพร้อมเปลี่ยนวิสัยทัศน์ของคุณให้เป็นแคมเปญโฆษณาที่สร้างยอดขายได้จริงและวัดผลได้
            </p>
            
            <div className="hero-actions">
              <a href="#contact" className="btn btn-primary">
                เริ่มต้นโปรเจกต์กับเรา <ArrowRight size={20} />
              </a>
              <a href="#services" className="btn btn-outline">
                <Globe size={20} /> ดูบริการทั้งหมด
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section container">
        <div className="services-header animate-fade-in-up">
          <h2 className="section-title">บริการระดับพรีเมียม</h2>
          <p className="hero-subtitle">โซลูชันการตลาดออนไลน์ที่ออกแบบมาเฉพาะเพื่อธุรกิจคุณ ครอบคลุมทุกความต้องการแบบ End-to-End</p>
        </div>

        <div className="services-grid">
          <div className="service-card animate-fade-in-up delay-100">
            <div className="service-icon">
              <Megaphone size={32} />
            </div>
            <h3 className="service-title">Social Media Excellence</h3>
            <p className="service-desc">
              วางกลยุทธ์และบริหารจัดการเนื้อหาบน Social Media ทุกแพลตฟอร์มอย่างมืออาชีพ เพื่อสร้างภาพลักษณ์แบรนด์ที่เหนือกว่า
            </p>
          </div>

          <div className="service-card animate-fade-in-up delay-200">
            <div className="service-icon">
              <MonitorPlay size={32} />
            </div>
            <h3 className="service-title">Performance Marketing</h3>
            <p className="service-desc">
              โฆษณาเจาะกลุ่มเป้าหมายด้วย Google Ads, Facebook Ads ที่เน้น Conversion และสร้างผลตอบแทนการลงทุนสูงสุด
            </p>
          </div>

          <div className="service-card animate-fade-in-up delay-300">
            <div className="service-icon">
              <Video size={32} />
            </div>
            <h3 className="service-title">High-End Production</h3>
            <p className="service-desc">
              ผลิตสื่อวิดีโอโฆษณาและภาพถ่ายสินค้าที่โดดเด่นสะดุดตา สื่อสารภาพลักษณ์ความพรีเมียมของแบรนด์คุณได้ทันที
            </p>
          </div>

          <div className="service-card animate-fade-in-up delay-100">
            <div className="service-icon">
              <LineChart size={32} />
            </div>
            <h3 className="service-title">Advanced Analytics</h3>
            <p className="service-desc">
              ติดตามประสิทธิภาพแคมเปญด้วยระบบวิเคราะห์ข้อมูลเชิงลึก นำเสนอรายงานที่อ่านง่ายและนำไปต่อยอดได้จริง
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section container">
        <div className="contact-cta animate-fade-in-up">
          <div className="contact-cta-content">
            <h2 className="section-title" style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>
              พร้อมให้เราช่วยขยายธุรกิจ?
            </h2>
            <p className="hero-subtitle" style={{ marginBottom: '2rem' }}>
              ติดต่อทีมผู้เชี่ยวชาญของ OptiReach Ltd. วันนี้ เพื่อรับคำปรึกษาเชิงลึกฟรี
            </p>
            
            <a href="tel:0887737556" className="contact-phone text-gradient" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
              <PhoneCall size={50} style={{ color: 'var(--color-primary)' }} /> 
              088-773-7556
            </a>
            
            <div style={{ marginTop: '3rem', display: 'flex', justifyContent: 'center', gap: '2rem', color: 'var(--color-text-muted)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><TrendingUp size={20} /> ยกระดับยอดขาย</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Mail size={20} /> ติดต่อได้ตลอดเวลา</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="logo" style={{ justifyContent: 'center', marginBottom: '1.5rem', opacity: 0.8 }}>
            <Sparkles size={24} />
            <span style={{ fontSize: '1.5rem' }}>OptiReach</span>
          </div>
          <p>&copy; {new Date().getFullYear()} OptiReach Ltd. All rights reserved. Premium Advertising Agency.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
