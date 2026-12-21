import { forwardRef } from 'react';
import { COMPARISON_COLUMNS, COMPARISON_ROWS, HOSPITAL_COLUMN } from '../../data/pricing';
import { cn } from '../../lib/cn';

const cell = 'border-b border-[#ECECEC] px-[26px] py-[22px] text-center transition-all duration-[250ms]';
const firstCol = 'sticky left-0 w-[340px] text-left font-bold text-onyx max-768:static';

/** "Full feature comparison" table (Hospital column highlighted) */
const ComparisonTable = forwardRef(function ComparisonTable(_, ref) {
  return (
    <>
      <div ref={ref} className="mb-[45px] text-center">
        <span className="text-[13px] font-bold uppercase tracking-[1px] text-primary">COMPARE PLANS</span>
        <h2 className="mt-3.5 text-[42px] font-extrabold text-onyx max-768:text-[30px]">Full feature comparison</h2>
      </div>

      <div className="w-full overflow-x-auto rounded-lg border border-[#ECECEC] bg-white">
        <table className="w-full min-w-[1050px] border-collapse max-1200:min-w-[950px] max-768:w-max max-768:min-w-[850px]">
          <thead>
            <tr>
              <th className={cn(cell, firstCol, 'z-[60] rounded-tl-[22px] border-b-2 border-line bg-white py-6 text-[17px] max-768:bg-inherit')} />
              {COMPARISON_COLUMNS.map((c, i) => (
                <th
                  key={c}
                  className={cn(
                    cell,
                    'z-50 border-b-2 py-6 text-[17px] font-extrabold',
                    i === HOSPITAL_COLUMN ? 'border-b-onyx bg-onyx text-white' : 'border-line bg-white',
                    i === COMPARISON_COLUMNS.length - 1 && 'rounded-tr-[22px]',
                  )}
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPARISON_ROWS.map(([feature, ...values]) => (
              <tr key={feature} className="group transition-all duration-[250ms] hover:bg-surface [&:last-child>td]:border-b-0">
                <td className={cn(cell, firstCol, 'z-20 bg-white text-base group-hover:bg-surface max-768:bg-inherit')}>{feature}</td>
                {values.map((v, i) => (
                  <td
                    key={i}
                    className={cn(
                      cell,
                      'text-base font-bold group-hover:bg-surface',
                      i === HOSPITAL_COLUMN && 'bg-surface text-onyx group-hover:bg-line',
                    )}
                  >
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
});

export default ComparisonTable;
