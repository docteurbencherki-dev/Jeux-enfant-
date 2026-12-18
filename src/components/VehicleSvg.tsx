import type { VehicleId } from '../data/vehicles';

interface VehicleSvgProps {
  vehicle: VehicleId;
  className?: string;
}

export function VehicleSvg({ vehicle, className = 'h-32 w-44' }: VehicleSvgProps) {
  return (
    <svg
      viewBox="0 0 140 100"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      {vehicle === 'car' && (
        <g>
          {/* Body shadow lip */}
          <rect x="14" y="48" width="112" height="30" rx="12" fill="#B62D32" />
          {/* Cabin */}
          <path d="M36 48 L48 24 Q52 18 60 18 L88 18 Q95 18 100 24 L110 48 Z" fill="#E5484D" />
          {/* Windows */}
          <path d="M44 46 L52 28 Q54 24 59 24 L72 24 L72 46 Z" fill="#CBEAFF" />
          <path d="M76 46 L76 24 L87 24 Q92 24 95 28 L103 46 Z" fill="#CBEAFF" />
          {/* Lower body */}
          <rect x="14" y="44" width="112" height="29" rx="11" fill="#E5484D" />
          {/* Headlight & taillight */}
          <rect x="118" y="52" width="8" height="9" rx="3" fill="#FDE047" />
          <rect x="14" y="52" width="7" height="9" rx="3" fill="#FCA5A5" />
          {/* Wheels */}
          <circle cx="42" cy="74" r="14" fill="#2C241E" />
          <circle cx="42" cy="74" r="6" fill="#E8DFD3" />
          <circle cx="100" cy="74" r="14" fill="#2C241E" />
          <circle cx="100" cy="74" r="6" fill="#E8DFD3" />
        </g>
      )}

      {vehicle === 'bicycle' && (
        <g>
          {/* Wheels */}
          <circle cx="34" cy="68" r="20" stroke="#2C241E" strokeWidth="7" fill="#FFFFFF" />
          <circle cx="34" cy="68" r="5" fill="#269B56" />
          <circle cx="106" cy="68" r="20" stroke="#2C241E" strokeWidth="7" fill="#FFFFFF" />
          <circle cx="106" cy="68" r="5" fill="#269B56" />
          {/* Frame */}
          <path
            d="M34 68 L58 38 L92 38 L106 68 M58 38 L66 68 L34 68 M66 68 L92 38"
            stroke="#269B56"
            strokeWidth="6.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Seat */}
          <path d="M46 34 L63 34" stroke="#2C241E" strokeWidth="7" strokeLinecap="round" />
          {/* Handlebar */}
          <path d="M88 26 L98 26 L92 38" stroke="#1B733E" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          {/* Bell */}
          <circle cx="96" cy="21" r="4.5" fill="#F2B21B" />
          {/* Pedal hub */}
          <circle cx="66" cy="68" r="6.5" fill="#2C241E" />
          <circle cx="66" cy="68" r="2.5" fill="#FFFFFF" />
        </g>
      )}

      {vehicle === 'bus' && (
        <g>
          {/* Body shadow lip */}
          <rect x="12" y="26" width="116" height="54" rx="12" fill="#A27302" />
          {/* Main body */}
          <rect x="12" y="20" width="116" height="54" rx="12" fill="#F2B21B" />
          {/* Stripe */}
          <rect x="12" y="54" width="116" height="6" fill="#D49A06" />
          {/* Windows */}
          <rect x="20" y="29" width="18" height="20" rx="4" fill="#CBEAFF" />
          <rect x="43" y="29" width="18" height="20" rx="4" fill="#CBEAFF" />
          <rect x="66" y="29" width="18" height="20" rx="4" fill="#CBEAFF" />
          <rect x="89" y="29" width="16" height="20" rx="4" fill="#CBEAFF" />
          {/* Front door / windshield */}
          <rect x="110" y="29" width="12" height="33" rx="4" fill="#93D5FF" />
          {/* Headlight */}
          <rect x="122" y="61" width="6" height="8" rx="2" fill="#FEF08A" />
          {/* Wheels */}
          <circle cx="38" cy="76" r="13" fill="#2C241E" />
          <circle cx="38" cy="76" r="5.5" fill="#E8DFD3" />
          <circle cx="102" cy="76" r="13" fill="#2C241E" />
          <circle cx="102" cy="76" r="5.5" fill="#E8DFD3" />
        </g>
      )}

      {vehicle === 'train' && (
        <g>
          {/* Steam puffs */}
          <circle cx="96" cy="18" r="7" fill="#FFFFFF" stroke="#DCE5F2" strokeWidth="2" />
          <circle cx="110" cy="12" r="5.5" fill="#FFFFFF" stroke="#DCE5F2" strokeWidth="2" />
          {/* Smokestack */}
          <rect x="88" y="26" width="14" height="18" rx="3" fill="#1F4FB0" />
          <rect x="84" y="23" width="22" height="6" rx="3" fill="#2C241E" />
          {/* Track */}
          <rect x="8" y="84" width="124" height="5" rx="2.5" fill="#B8AAA0" />
          {/* Back cab */}
          <rect x="16" y="26" width="44" height="46" rx="7" fill="#2F6FDE" />
          <rect x="12" y="22" width="52" height="8" rx="4" fill="#1F4FB0" />
          {/* Cab window */}
          <rect x="24" y="34" width="28" height="18" rx="4" fill="#CBEAFF" />
          {/* Engine boiler */}
          <rect x="52" y="42" width="64" height="30" rx="8" fill="#3B82F6" />
          {/* Cowcatcher */}
          <path d="M114 72 L128 72 L114 56 Z" fill="#E5484D" />
          {/* Red stripe */}
          <rect x="16" y="64" width="100" height="6" rx="2" fill="#E5484D" />
          {/* Headlight */}
          <circle cx="116" cy="50" r="5" fill="#FDE047" />
          {/* Wheels */}
          <circle cx="34" cy="74" r="11" fill="#2C241E" />
          <circle cx="34" cy="74" r="4.5" fill="#F2B21B" />
          <circle cx="64" cy="74" r="11" fill="#2C241E" />
          <circle cx="64" cy="74" r="4.5" fill="#F2B21B" />
          <circle cx="96" cy="74" r="11" fill="#2C241E" />
          <circle cx="96" cy="74" r="4.5" fill="#F2B21B" />
        </g>
      )}

      {vehicle === 'airplane' && (
        <g>
          {/* Tail fin */}
          <path d="M22 46 L14 22 L32 22 L46 46 Z" fill="#0B6875" />
          {/* Upper back wing */}
          <path d="M62 42 L78 24 L92 24 L82 42 Z" fill="#0B6875" />
          {/* Fuselage shadow */}
          <path d="M16 52 Q16 42 36 42 L106 42 Q128 42 128 54 Q128 66 106 66 L34 66 Q16 66 16 52 Z" fill="#0B6875" />
          {/* Main Fuselage */}
          <path d="M16 48 Q16 38 36 38 L106 38 Q128 38 128 50 Q128 62 106 62 L34 62 Q16 62 16 48 Z" fill="#118FA0" />
          {/* Cockpit window */}
          <path d="M102 42 L116 42 Q122 44 123 49 L102 49 Z" fill="#CBEAFF" />
          {/* Passenger portholes */}
          <circle cx="46" cy="48" r="4.5" fill="#CBEAFF" />
          <circle cx="60" cy="48" r="4.5" fill="#CBEAFF" />
          <circle cx="74" cy="48" r="4.5" fill="#CBEAFF" />
          <circle cx="88" cy="48" r="4.5" fill="#CBEAFF" />
          {/* Front wing */}
          <path d="M56 54 L86 54 L72 80 L50 80 Z" fill="#22B8CF" stroke="#0B6875" strokeWidth="3" strokeLinejoin="round" />
        </g>
      )}

      {vehicle === 'excavator' && (
        <g>
          {/* Boom arm */}
          <path
            d="M78 52 L98 24 L118 36 L114 58"
            stroke="#B9500C"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M78 52 L98 24 L118 36 L114 58"
            stroke="#EA701A"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Arm joints */}
          <circle cx="98" cy="24" r="5" fill="#2C241E" />
          <circle cx="118" cy="36" r="5" fill="#2C241E" />
          {/* Scoop bucket */}
          <path
            d="M104 56 L128 56 L124 76 Q122 82 114 82 L102 74 Z"
            fill="#495057"
            stroke="#2C241E"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Cab */}
          <rect x="28" y="24" width="46" height="40" rx="8" fill="#F59F00" />
          <rect x="42" y="30" width="26" height="22" rx="5" fill="#CBEAFF" />
          {/* Engine body */}
          <rect x="14" y="46" width="68" height="24" rx="7" fill="#EA701A" />
          {/* Treads */}
          <rect x="12" y="66" width="76" height="20" rx="10" fill="#2C241E" />
          <circle cx="24" cy="76" r="5.5" fill="#E8DFD3" />
          <circle cx="42" cy="76" r="5.5" fill="#E8DFD3" />
          <circle cx="58" cy="76" r="5.5" fill="#E8DFD3" />
          <circle cx="76" cy="76" r="5.5" fill="#E8DFD3" />
        </g>
      )}

      {vehicle === 'ambulance' && (
        <g>
          {/* Siren light */}
          <rect x="78" y="15" width="14" height="9" rx="4" fill="#2F6FDE" />
          <rect x="66" y="17" width="12" height="7" rx="3" fill="#E5484D" />
          {/* Box shadow lip */}
          <rect x="14" y="28" width="76" height="48" rx="8" fill="#D4CFC7" />
          {/* White medical box */}
          <rect x="14" y="22" width="76" height="48" rx="8" fill="#FFFFFF" stroke="#DFD4C5" strokeWidth="3" />
          {/* Red cross */}
          <rect x="45" y="30" width="12" height="30" rx="3" fill="#DC2626" />
          <rect x="36" y="39" width="30" height="12" rx="3" fill="#DC2626" />
          {/* Front cab */}
          <path d="M88 32 L106 32 Q112 32 116 38 L124 52 L124 70 L88 70 Z" fill="#FFFFFF" stroke="#DFD4C5" strokeWidth="3" />
          {/* Windshield */}
          <path d="M94 37 L107 37 Q110 37 113 42 L117 50 L94 50 Z" fill="#CBEAFF" />
          {/* Red bottom stripe */}
          <rect x="14" y="61" width="110" height="7" rx="2" fill="#DC2626" />
          {/* Headlight */}
          <rect x="118" y="54" width="7" height="7" rx="2" fill="#FDE047" />
          {/* Wheels */}
          <circle cx="38" cy="74" r="13" fill="#2C241E" />
          <circle cx="38" cy="74" r="5.5" fill="#E8DFD3" />
          <circle cx="102" cy="74" r="13" fill="#2C241E" />
          <circle cx="102" cy="74" r="5.5" fill="#E8DFD3" />
        </g>
      )}

      {vehicle === 'garbage_truck' && (
        <g>
          {/* Compactor container */}
          <rect x="12" y="26" width="74" height="48" rx="8" fill="#1E5D3B" />
          <rect x="12" y="21" width="74" height="46" rx="8" fill="#2E8555" />
          {/* Rib lines */}
          <rect x="28" y="28" width="5" height="32" rx="2.5" fill="#1E5D3B" />
          <rect x="46" y="28" width="5" height="32" rx="2.5" fill="#1E5D3B" />
          <rect x="64" y="28" width="5" height="32" rx="2.5" fill="#1E5D3B" />
          {/* White recycling bar accent */}
          <rect x="22" y="56" width="54" height="6" rx="3" fill="#A7F3D0" />
          {/* Front cab */}
          <path d="M88 34 L108 34 Q115 34 119 41 L126 54 L126 70 L88 70 Z" fill="#F2B21B" />
          <rect x="94" y="40" width="22" height="16" rx="4" fill="#CBEAFF" />
          {/* Chassis */}
          <rect x="12" y="65" width="114" height="7" rx="3" fill="#495057" />
          {/* Rear loader latch */}
          <rect x="8" y="40" width="6" height="22" rx="3" fill="#495057" />
          {/* Wheels */}
          <circle cx="34" cy="74" r="13" fill="#2C241E" />
          <circle cx="34" cy="74" r="5.5" fill="#E8DFD3" />
          <circle cx="62" cy="74" r="13" fill="#2C241E" />
          <circle cx="62" cy="74" r="5.5" fill="#E8DFD3" />
          <circle cx="106" cy="74" r="13" fill="#2C241E" />
          <circle cx="106" cy="74" r="5.5" fill="#E8DFD3" />
        </g>
      )}

      {vehicle === 'fire_truck' && (
        <g>
          {/* Ladder on top */}
          <rect x="16" y="18" width="76" height="7" rx="3" fill="#E8DFD3" stroke="#9C8E82" strokeWidth="2" />
          <line x1="28" y1="18" x2="28" y2="25" stroke="#9C8E82" strokeWidth="2" />
          <line x1="44" y1="18" x2="44" y2="25" stroke="#9C8E82" strokeWidth="2" />
          <line x1="60" y1="18" x2="60" y2="25" stroke="#9C8E82" strokeWidth="2" />
          <line x1="76" y1="18" x2="76" y2="25" stroke="#9C8E82" strokeWidth="2" />
          {/* Siren */}
          <rect x="98" y="19" width="12" height="9" rx="4" fill="#2F6FDE" />
          {/* Body */}
          <rect x="14" y="28" width="110" height="44" rx="10" fill="#961E1E" />
          <rect x="14" y="25" width="110" height="43" rx="10" fill="#C92A2A" />
          {/* White stripe */}
          <rect x="14" y="54" width="110" height="6" fill="#FFFFFF" />
          {/* Storage shutters */}
          <rect x="22" y="32" width="28" height="18" rx="3" fill="#E8DFD3" />
          <rect x="55" y="32" width="24" height="18" rx="3" fill="#E8DFD3" />
          {/* Windshield */}
          <rect x="92" y="31" width="24" height="20" rx="4" fill="#CBEAFF" />
          {/* Headlight */}
          <rect x="118" y="54" width="6" height="8" rx="2" fill="#FDE047" />
          {/* Wheels */}
          <circle cx="38" cy="74" r="13" fill="#2C241E" />
          <circle cx="38" cy="74" r="5.5" fill="#F2B21B" />
          <circle cx="102" cy="74" r="13" fill="#2C241E" />
          <circle cx="102" cy="74" r="5.5" fill="#F2B21B" />
        </g>
      )}

      {vehicle === 'ship' && (
        <g>
          {/* Steam puff */}
          <circle cx="52" cy="14" r="6" fill="#FFFFFF" stroke="#DCE5F2" strokeWidth="2" />
          {/* Smokestacks */}
          <rect x="46" y="22" width="14" height="18" rx="3" fill="#E5484D" />
          <rect x="46" y="22" width="14" height="6" rx="2" fill="#2C241E" />
          <rect x="68" y="28" width="12" height="14" rx="3" fill="#E5484D" />
          {/* Cabin */}
          <rect x="34" y="38" width="68" height="22" rx="6" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="2.5" />
          {/* Portholes */}
          <circle cx="50" cy="49" r="5" fill="#93D5FF" />
          <circle cx="68" cy="49" r="5" fill="#93D5FF" />
          <circle cx="86" cy="49" r="5" fill="#93D5FF" />
          {/* Hull */}
          <path d="M12 56 L128 56 L112 80 L24 80 Z" fill="#1D4ED8" />
          <path d="M12 56 L128 56 L123 66 L16 66 Z" fill="#2563EB" />
          {/* Waves */}
          <path
            d="M8 82 Q24 76 40 82 T72 82 T104 82 T132 82"
            stroke="#38BDF8"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      )}
    </svg>
  );
}
