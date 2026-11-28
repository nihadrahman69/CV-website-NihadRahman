import { Document, Page, Text, View, StyleSheet, Link, Font, Image } from '@react-pdf/renderer';
import formalPhoto from '../../assets/nihad formal pic.jpg';
import { cvReference as cv } from '../../data/cvReference';

Font.register({
  family: 'Open Sans',
  fonts: [
    { src: 'https://cdn.jsdelivr.net/npm/open-sans-all@0.1.3/fonts/open-sans-regular.ttf' },
    { src: 'https://cdn.jsdelivr.net/npm/open-sans-all@0.1.3/fonts/open-sans-700.ttf', fontWeight: 700 },
  ],
});

const styles = StyleSheet.create({
  page: { padding: '15mm', fontFamily: 'Open Sans', fontSize: 8.5, color: '#1f2937', backgroundColor: '#ffffff' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
  headerText: { flex: 1, paddingRight: 12 },
  photo: { width: 68, height: 90, objectFit: 'cover' },
  name: { fontSize: 18, fontWeight: 700, color: '#263653', marginBottom: 3 },
  small: { fontSize: 7.5, lineHeight: 1.25, color: '#263238' },
  link: { color: '#164e9b', textDecoration: 'underline' },
  section: { marginTop: 8, marginBottom: 2 },
  sectionTitle: { fontSize: 10, fontWeight: 700, textTransform: 'uppercase', borderBottomWidth: 0.8, borderBottomColor: '#263653', paddingBottom: 2, marginBottom: 4, color: '#263653' },
  entry: { marginBottom: 4 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  entryTitle: { fontSize: 8.5, fontWeight: 700, color: '#202124' },
  meta: { fontSize: 7.5, color: '#5f6368' },
  text: { fontSize: 8, lineHeight: 1.25, color: '#202124' },
  bulletRow: { flexDirection: 'row', marginBottom: 0.5 },
  bullet: { width: 9, fontSize: 8 },
  bulletText: { flex: 1, fontSize: 8, lineHeight: 1.25, color: '#202124' },
  bold: { fontWeight: 700 },
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <View style={styles.section}><Text style={styles.sectionTitle}>{title}</Text>{children}</View>;
}

export default function ReactPDFDocument() {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.name}>{cv.name}</Text>
            <Text style={styles.small}><Link style={styles.link} src={`mailto:${cv.email}`}>{cv.email}</Link>  |  <Link style={styles.link} src={`tel:${cv.phones[0]}`}>{cv.phones[0]}</Link>  |  <Link style={styles.link} src={`tel:${cv.phones[1]}`}>{cv.phones[1]}</Link></Text>
            <Text style={styles.small}>{cv.address}</Text>
            <Text style={styles.small}><Link style={styles.link} src={cv.linkedin}>LinkedIn</Link></Text>
            <Text style={{ ...styles.small, marginTop: 5 }}>{cv.availability}</Text>
            <Text style={{ ...styles.text, marginTop: 2 }}>{cv.summary}</Text>
          </View>
          <Image style={styles.photo} src={formalPhoto} />
        </View>

        <Section title="Education">
          {cv.education.map((item) => <View key={item.degree} style={styles.entry}><View style={styles.row}><Text style={styles.entryTitle}>{item.degree}</Text><Text style={styles.meta}>{item.year}</Text></View><Text style={styles.meta}>{item.institution}</Text></View>)}
        </Section>

        <Section title="Experience">
          {cv.experience.map((item) => <View key={item.position} style={styles.entry} wrap={false}><View style={styles.row}><Text style={styles.entryTitle}>{item.position}{item.organization ? ` — ${item.organization}` : ''}</Text><Text style={styles.meta}>{item.duration}</Text></View>{item.responsibilities.map((responsibility) => <View key={responsibility} style={styles.bulletRow}><Text style={styles.bullet}>•</Text><Text style={styles.bulletText}>{responsibility}</Text></View>)}</View>)}
        </Section>

        <Section title="Projects"><Text style={styles.entryTitle}>{cv.project.name}</Text><Text style={styles.text}>{cv.project.description}</Text><Text style={styles.small}><Link style={styles.link} src={cv.project.url}>GitHub</Link></Text></Section>
        <Section title="Skills">{cv.skills.map((skill) => <Text key={skill.label} style={styles.text}><Text style={styles.bold}>{skill.label}: </Text>{skill.value}</Text>)}</Section>
        <Section title="Languages"><Text style={styles.text}>{cv.languages}</Text></Section>
        <Section title="Certificates & Awards">{cv.certificates.map((certificate) => <View key={certificate.title} style={styles.entry}><View style={styles.row}><Text style={styles.entryTitle}>{certificate.title}</Text><Text style={styles.meta}>{certificate.issuer}</Text></View><Text style={styles.small}><Link style={styles.link} src={certificate.url}>{certificate.label}</Link></Text></View>)}</Section>
        <Section title="Extra Curricular Activities and Hobbies">{cv.extracurriculars.map((activity) => <View key={activity} style={styles.bulletRow}><Text style={styles.bullet}>•</Text><Text style={styles.bulletText}>{activity}</Text></View>)}</Section>
      </Page>
    </Document>
  );
}
