import { shows } from "./data";
export default function Scene({ id }) {
  const color = shows[id].color;
  return (
    <svg aria-hidden="true" viewBox="0 0 400 220" className="w-full">
      <defs>
        <linearGradient id={"sky" + id} x2="0" y2="1">
          <stop stopColor={["#08396a", "#831e35", "#281e62"][id]} />
          <stop offset=".73" stopColor={color} />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill={"url(#sky" + id + ")"} />
      <circle cx="220" cy="113" r="83" fill={color} opacity=".22" />
      <circle cx="220" cy="113" r="64" fill="#fff4cf" />
      {Array.from({ length: 28 }, (_, i) => (
        <path
          key={i}
          stroke="#fff"
          opacity=".35"
          d={`M${((i * 97) % 430) - 40} ${(i * 31) % 140}h${i % 3 === 0 ? i * 3 : 2}`}
        />
      ))}
      <path
        fill="#191730"
        opacity=".45"
        d="M0 94L47 126 86 113 144 162 210 141 257 155 313 99 339 119 400 81V220H0Z"
      />
      <g fill="#101225">
        {id === 0 ? (
          <>
            <path d="M0 165H400V220H0ZM128 145Q193 160 263 141L235 170H157ZM192 51H196V155H192ZM189 65L189 140Q160 129 139 138Q174 111 189 65M199 69Q221 115 249 133L199 140ZM194 51Q173 41 159 56L194 61" />
            {Array.from({ length: 24 }, (_, i) => (
              <path
                key={i}
                stroke={color}
                opacity=".6"
                d={`M${(i * 71) % 394} ${170 + ((i * 7) % 50)}h${10 + (i % 7) * 5}`}
              />
            ))}
          </>
        ) : id === 1 ? (
          <>
            <path d="M0 119L55 130 115 170 188 185 271 163 400 128V220H0ZM100 60Q200 78 300 60L287 78H114ZM124 89H276V97H124ZM143 76H157L150 190H133ZM243 76H257L267 190H250ZM194 75H206V95H194Z" />
            {[25, 54, 81, 306, 345, 379].map((x) => (
              <path
                key={x}
                transform={"translate(" + x + " " + (x % 41) + ")"}
                d="M0 58L-22 103H-12L-34 132H-22L-44 170H44L22 132H34L12 103H22Z"
              />
            ))}
          </>
        ) : (
          <>
            {Array.from({ length: 21 }, (_, i) => (
              <g
                key={i}
                transform={`translate(${20 * i} ${95 + ((i * 37) % 76)})`}
              >
                <rect width="24" height="130" />
                <path
                  stroke={color}
                  strokeDasharray="3 6"
                  strokeWidth="4"
                  d="M6 9v49M15 18v55"
                />
              </g>
            ))}
            <path
              d="M167 159L249 48 174 164Z"
              stroke="#101225"
              strokeWidth="3"
            />
            <path
              stroke="#101225"
              strokeWidth="8"
              d="M150 142l42 33M172 157l-24 33"
            />
          </>
        )}
        <path d="M73 57q8 -2 13 4q7 -10 16 -9q-11 4 -16 15ZM110 40q6 -2 9 2q6 -7 13 -6l-13 11Z" />
      </g>
    </svg>
  );
}
