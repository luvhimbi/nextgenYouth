import { motion } from 'framer-motion';

type BoardMember = {
  id: number;
  name: string;
  title: string;
  subtitle?: string;
  image: string;
  quals: string[];
  variant?: 'white' | 'blue' | 'gold' | 'orange' | 'red' | 'darkblue' | 'green';
};

const president: BoardMember = {
  id: 1,
  name: "Prof. Vincent Mazibuko",
  title: "PRESIDENT",
  image: "/President.webp",
  variant: 'darkblue',
  quals: [
    "PhD (Leadership & Management – Logos University, USA)",
    "PhD (Business Project Management – Nestor University, USA)",
    "PhD (Divinity & Christian Leadership – Ballsbridge University, USA)"
  ]
};

const deputyPresident: BoardMember = {
  id: 2,
  name: "Prof. Nhlanhla Khubisa",
  title: "DEPUTY PRESIDENT",
  image: "/Prof Khubisa.webp",
  variant: 'green',
  quals: [
    "PhD (Philosophy of Education /Foundations of Education) University of Zululand",
    "PhD (Theology (Leadership and Administration)) EPHATA, School of Theology, Dallas, US",
    "PhD (Strategic Leadership and Business Management) (Thesis), Northwestern Christian University, USA.",
    "B.Ed Hons, Research Methods and Philosophy of Education, University of South Africa"
  ]
};

const middleTier: BoardMember[] = [
  {
    id: 3,
    name: "Dr Nkosekhaya Lala",
    title: "SECRETARY GENERAL",
    image: "/Dr Nkose.webp",
    variant: 'darkblue',
    quals: []
  },
  {
    id: 4,
    name: "Nosipho Mkhwanazi",
    title: "CHAIRPERSON",
    image: "/Nosipho Mkhwanazi.webp",
    variant: 'gold',
    quals: [
      "Master of Commerce in Human Resource Management",
      "Master of Social Science in Educational Psychology (UKZN)",
      "Honors in Psych (UNISA)",
      "Bachelor of Social Work (UNISA)"
    ]
  },
  {
    id: 5,
    name: "Chris Vermeulen",
    title: "TREASURER GENERAL",
    image: "/Dr Chris.webp",
    variant: 'orange',
    quals: ["MBA (University Of Pretoria)"]
  }
];

const bottomTier: BoardMember[] = [
  {
    id: 6,
    name: "Dr Thobeka Khubisa",
    title: "DEPUTY CHAIRPERSON",
    image: "/Dr Thobeka.webp",
    variant: 'white',
    quals: [
      "PhD (Religion and Social Transformation, University of KwaZulu Natal)"
    ]
  },
  {
    id: 7,
    name: "Dr Vusi Mvelase",
    title: "DEPUTY SECRETARY GENERAL",
    image: "/Dr Vusi.webp",
    variant: 'darkblue',
    quals: [
      "DBA, Regent Business School"
    ]
  },
  {
    id: 8,
    name: "Sbu Buthelezi",
    title: "DIRECTOR:",
    subtitle: "SPECIAL PROJECTS & STRATEGIC PARTNERSHIPS",
    image: "/Sbu.webp",
    variant: 'red',
    quals: [
      "International Diploma in Human Relations & Effective Speaking",
      "Dale Carnegie Training",
      "Lateral Thinking Programme, Edward De Bono Foundation"
    ]
  },
  {
    id: 9,
    name: "Sam Mputle",
    title: "DIRECTOR:",
    subtitle: "COMMUNITY & SOCIAL DEVELOPMENT",
    image: "/Sam.webp",
    variant: 'darkblue',
    quals: [
      "Diploma in Labour Relations from TUT,",
      "and N2 in Engineering instrumentation."
    ]
  }
];

const OrgCard = ({ member, size = 'default' }: { member: BoardMember; size?: 'large' | 'default' | 'small' }) => {
  const variant = member.variant || 'white';
  return (
    <motion.div
      className={`orgchart-card orgchart-card--${variant} orgchart-card--${size}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "100px" }}
      transition={{ duration: 0.4 }}
    >
      <div className="orgchart-card__photo-ring">
        <img
          src={member.image}
          alt={member.name}
          className="orgchart-card__photo"
          width="200"
          height="200"
          loading="lazy"
        />
      </div>
      <div className="orgchart-card__body">
        <h4 className="orgchart-card__title">{member.title}</h4>
        {member.subtitle && (
          <p className="orgchart-card__subtitle">{member.subtitle}</p>
        )}
        <p className="orgchart-card__name">{member.name}</p>
        {member.quals.length > 0 && (
          <div className="orgchart-card__quals">
            {member.quals.map((q, i) => (
              <p key={i}>{q}</p>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

const BoardOrganogram = () => {
  return (
    <section id="board" className="section section-board">
      <div className="container container-wide">
        {/* ─── Chart Header ─── */}
        <motion.div
          className="orgchart-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "100px" }}
        >
          <h2 className="orgchart-header__title">
            NEXTGEN YOUTH<br />TRANSFORMATION DIALOGUE
          </h2>
          <p className="orgchart-header__tagline">
            <strong>EMPOWERING THE NEXT GENERATION.</strong>
          </p>
          <p className="orgchart-header__tagline orgchart-header__tagline--accent">
            TRANSFORMING SOUTH AFRICA.
          </p>
          <div className="orgchart-header__bar" aria-hidden="true">
            <span className="orgchart-header__bar-seg orgchart-header__bar-seg--red" />
            <span className="orgchart-header__bar-seg orgchart-header__bar-seg--gold" />
            <span className="orgchart-header__bar-seg orgchart-header__bar-seg--blue" />
            <span className="orgchart-header__bar-seg orgchart-header__bar-seg--green" />
          </div>
          <h3 className="orgchart-header__board-label">Board of Directors</h3>
        </motion.div>

        {/* ─── Organogram Chart ─── */}
        <div className="orgchart">
          {/* Level 1 – President */}
          <div className="orgchart__tier orgchart__tier--solo">
            <OrgCard member={president} size="large" />
          </div>

          <div className="orgchart__connector" aria-hidden="true" />

          {/* Level 2 – Deputy President */}
          <div className="orgchart__tier orgchart__tier--solo">
            <OrgCard member={deputyPresident} size="large" />
          </div>

          <div className="orgchart__connector" aria-hidden="true" />

          {/* Level 3 – Secretary General / Chairperson / Treasurer General */}
          <div className="orgchart__tier orgchart__tier--trio">
            {middleTier.map((member) => (
              <OrgCard key={member.id} member={member} />
            ))}
          </div>

          <div className="orgchart__connector" aria-hidden="true" />

          {/* Level 4 – Deputies & Directors */}
          <div className="orgchart__tier orgchart__tier--quad">
            {bottomTier.map((member) => (
              <OrgCard key={member.id} member={member} size="small" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BoardOrganogram;
