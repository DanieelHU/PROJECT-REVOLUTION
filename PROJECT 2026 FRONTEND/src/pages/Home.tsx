import { Link } from "react-router";

const Home = () => {
  return (
    <div className="space-y-12 py-4">
      {/* Hero szekció */}
      <section className="hero bg-base-200 rounded-2xl border border-base-300 p-8 md:p-16 text-center">
        <div className="hero-content max-w-3xl">
          <div>
            <div className="badge badge-primary badge-outline font-semibold mb-4 px-4 py-3">
              HEAD2HEAD • E-SPORT PORTÁL
            </div>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
              Suli után indul a meccs: <span className="text-primary">Képviseld az iskolád!</span>
            </h1>
            <p className="py-6 text-base md:text-lg opacity-80 leading-relaxed">
              Kapcsolódj ki, szervezz saját 1v1 vagy csapatos CS2 kupákat, kövesd élőben a Major
              küzdelmeit, vagy teszteld a profi csapatok esélyeit valós statisztikákra épülő szimulátorunkban.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/league" className="btn btn-primary btn-lg font-bold">
                Irány az Iskolai Liga
              </Link>
              <Link to="/simulation" className="btn btn-outline btn-lg font-bold">
                Meccsszimulátor kipróbálása
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Fő funkciók áttekintése (4 kártya) */}
      <section>
        <h2 className="text-2xl font-bold mb-6 text-center md:text-left">
          Mit kínál a platform?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <Link to="/tournaments" className="card bg-base-200 border border-base-300 hover:border-primary transition-all">
            <div className="card-body">
              <div className="text-3xl mb-2">🏆</div>
              <h3 className="card-title text-lg">Házikupák</h3>
              <p className="text-sm opacity-75">
                Hozz létre egyéni (1v1) vagy csapatos bajnokságokat baráti társaságoknak vagy osztályoknak.
              </p>
            </div>
          </Link>

          <Link to="/league" className="card bg-base-200 border border-base-300 hover:border-primary transition-all">
            <div className="card-body">
              <div className="text-3xl mb-2">🏫</div>
              <h3 className="card-title text-lg">Iskolai Liga</h3>
              <p className="text-sm opacity-75">
                Hivatalos szezonok, vármegyei és országos bontásban szűrhető élő csapatranglistákkal.
              </p>
            </div>
          </Link>

          <Link to="/major" className="card bg-base-200 border border-base-300 hover:border-primary transition-all">
            <div className="card-body">
              <div className="text-3xl mb-2">📺</div>
              <h3 className="card-title text-lg">Major & Twitch</h3>
              <p className="text-sm opacity-75">
                Interaktív Major tabella, Pick&apos;em tippelés és beépített élő Twitch közvetítés egy helyen.
              </p>
            </div>
          </Link>

          <Link to="/simulation" className="card bg-base-200 border border-base-300 hover:border-primary transition-all">
            <div className="card-body">
              <div className="text-3xl mb-2">⚙️</div>
              <h3 className="card-title text-lg">CS2 Szimulátor</h3>
              <p className="text-sm opacity-75">
                Valós csapatratingre és pályánkénti winrate-re épülő MR12 + MR3 hosszabbításos szimuláció.
              </p>
            </div>
          </Link>

        </div>
      </section>
    </div>
  );
};

export default Home;
