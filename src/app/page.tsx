// import FetchButton from "@/components/FetchButton";
// import UploadCSV from "@/components/UploadCSV";
// import ExportButton from "@/components/ExportButton";
// import AddColumn from "@/components/AddColumn";
// import PokemonTable from "@/components/PokemonTable";

// export default function Home() {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-gray-100">

//       {/* Header */}
//       <header className="backdrop-blur bg-black/40 border-b border-white/10">
//         <div className="max-w-7xl mx-auto p-4 flex justify-between items-center">

//           <h1 className="text-2xl font-bold tracking-wide text-cyan-400">
//             ⚡ Pokemon Research Lab
//           </h1>

//           <span className="text-sm text-gray-400">
//             Data Intelligence Dashboard
//           </span>

//         </div>
//       </header>

//       {/* Controls */}
//       <div className="max-w-7xl mx-auto mt-6 px-4">

//         <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 shadow-xl">

//           <div className="flex flex-wrap gap-3 justify-center">

//             <FetchButton />
//             <UploadCSV />
//             <ExportButton />
//             <AddColumn />

//           </div>

//         </div>
//       </div>

//       {/* Table */}
//       <main className="max-w-7xl mx-auto mt-6 px-4 pb-10">

//         <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl p-4">

//           <PokemonTable />

//         </div>

//       </main>

//     </div>
//   );
// }

import FetchButton from "@/components/FetchButton";
import PokemonTable from "@/components/PokemonTable";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">

      <h1 className="text-3xl font-bold text-cyan-400 mb-6">
        Pokédex Dashboard
      </h1>

      <FetchButton />

      <div className="mt-6">
        <PokemonTable />
      </div>

    </div>
  );
}

