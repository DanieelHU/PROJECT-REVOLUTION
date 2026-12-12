import { Link } from "react-router";

interface ComingSoonProps{
    title: string;
    description: string;
    badge?:string;
}


const ComingSoon = ({title, description, badge = "FEJLESZTÉS ALATT"}: ComingSoon) =>{
    return(
        <div className="flex flex-col items-center justify-center text-center py-16 px-4 bg-base-200 rounded-2xl border border-base-300 my-4">
      <div className="badge badge-primary badge-outline font-bold mb-4 px-4 py-3">
        {badge}
      </div>
      <h1 className="text-3xl md:text-4xl font-black mb-4">{title}</h1>
      <p className="max-w-xl opacity-80 mb-8 leading-relaxed">
        {description}
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link to="/" className="btn btn-primary">
          Vissza a főoldalra
        </Link>
        <Link to="/simulation" className="btn btn-outline">
          Szimulátor kipróbálása
        </Link>
      </div>
    </div>
    )
}

export default ComingSoon;