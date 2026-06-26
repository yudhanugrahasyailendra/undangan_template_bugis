// Section Doa Pernikahan
import Divider from "./Divider";

export default function DoaSection() {
  return (
    <section id="doa">
      <div className="fade-up">
        <p className="section-eyebrow">Kalimat Doa</p>
        <Divider />

        <p className="arabic-text" style={{ marginTop: 28 }}>
          بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
        </p>

        <p className="doa-text">
          &quot;Baarakallahu laka wa baaraka &apos;alaika<br />
          wa jama&apos;a bainakumaa fii khairin&quot;
        </p>

        <blockquote className="doa-translation">
          &quot;Semoga Allah memberikan berkah kepadamu, semoga Allah melimpahkan berkah
          atasmu, dan semoga Allah menyatukan kalian berdua dalam kebaikan.&quot;
          <br /><br />
          Kami memohon kepada Allah Ta&apos;ala semoga pernikahan ini menjadi ikatan yang
          sakral, penuh cinta, dan membawa kebahagiaan dunia akhirat bagi kedua mempelai
          dan keluarga.
        </blockquote>
      </div>
    </section>
  );
}
