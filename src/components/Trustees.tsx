import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface Props {
  t: any;
}

const trustees = [
  { sn: 1, name: 'Mrs. K. Kalaiselvi', age: 31, sex: 'Female', occupation: 'Private Pharmacist', designation: 'Managing Trustee cum Chairman' },
  { sn: 2, name: 'Mr. G. Karunanidhi', age: 63, sex: 'Male', occupation: 'Agriculture', designation: 'Financial Trustee cum Treasurer' },
  { sn: 3, name: 'Mr. K. Venkateshkumar', age: 37, sex: 'Male', occupation: 'TV News Reporter', designation: 'Trustee' },
  { sn: 4, name: 'Mr. K. Rajavel', age: 32, sex: 'Male', occupation: 'Agriculture', designation: 'Trustee' },
];

export default function Trustees({ t }: Props) {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-primary uppercase tracking-widest mb-2 block">
            Leadership
          </span>
          <h2
            className={`text-3xl lg:text-4xl font-bold text-gray-900 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            {t.trusteesTitle}
          </h2>
        </div>
        <div
          className={`overflow-x-auto transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-primary text-white">
                <th className="text-left px-4 py-3.5 rounded-tl-xl font-semibold">S/N</th>
                <th className="text-left px-4 py-3.5 font-semibold">Name</th>
                <th className="text-left px-4 py-3.5 font-semibold">Age</th>
                <th className="text-left px-4 py-3.5 font-semibold">Sex</th>
                <th className="text-left px-4 py-3.5 font-semibold">Occupation</th>
                <th className="text-left px-4 py-3.5 rounded-tr-xl font-semibold">Designation</th>
              </tr>
            </thead>
            <tbody>
              {trustees.map((tr, i) => (
                <tr
                  key={i}
                  className={`${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/80'} hover:bg-light transition-colors`}
                >
                  <td className="px-4 py-3.5 font-medium text-gray-500">{tr.sn}</td>
                  <td className="px-4 py-3.5 font-semibold text-gray-900">{tr.name}</td>
                  <td className="px-4 py-3.5 text-gray-600">{tr.age}</td>
                  <td className="px-4 py-3.5 text-gray-600">{tr.sex}</td>
                  <td className="px-4 py-3.5 text-gray-600">{tr.occupation}</td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-light text-primary text-xs font-semibold">
                      {tr.designation}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
