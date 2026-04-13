import "./Members.css";
export function Members(values){
       // const name=values.name;
       // const city=values.city;
    const {name,city}=values;

    return (
        <div className="membercard">
            <p>{name}</p>
            <p className="name">{city}</p>
        </div>
    );
    
}