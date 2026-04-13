import { Members } from "./Members";
import './MemberList.css';
import Stylebutton from "./Stylebutton";
import { useState } from "react";
import Confetti from 'react-confetti';

const students = [
  { name: "Sravani", city: "Hyderabad" },
  { name: "Rahul", city: "Mumbai" },
  { name: "Anjali", city: "Delhi" },
  { name: "Kiran", city: "Bangalore" },
  { name: "Sneha", city: "Chennai" },
  { name: "Vikram", city: "Pune" },
  { name: "Divya", city: "Kolkata" },
  { name: "Arjun", city: "Ahmedabad" },
  { name: "Meena", city: "Jaipur" },
  { name: "Ravi", city: "Lucknow" },
  { name: "Pooja", city: "Bhopal" },
  { name: "Nikhil", city: "Chandigarh" },
  { name: "Kavya", city: "Visakhapatnam" },
  { name: "Surya", city: "Coimbatore" },
  { name: "Ayesha", city: "Nagpur" },
  { name: "Manoj", city: "Indore" },
  { name: "Priya", city: "Patna" },
  { name: "Teja", city: "Vijayawada" },
  { name: "Lakshmi", city: "Tirupati" },
  { name: "Ramesh", city: "Warangal" }
];

function MemberList(){
    const [luckyPerson, setLuckyPerson] = useState("");
    const [showCelebration,setShowCelebration]=useState(false);
    const [isLoading,setLoading]=useState(false);

    function pickPerson(){
        setLoading(true)
        const randomNumber = Math.floor(Math.random() * students.length);
        
        const person = students[randomNumber];

        

        const luckyMessege = `${person.name} from ${person.city}`;
        setTimeout(function(){
             setLuckyPerson(luckyMessege);
             setLoading(false);
             setShowCelebration(true);

        },5000)

        
    }

    return(
        <>
        {showCelebration && <Confetti numberOfPieces={1000} />}
        
        <div className="Class">
        {students.map(function(member){
          return <Members  name={member.name} city={member.city}/>;
        })}
      </div>

      <div className="flex-center">
        {isLoading &&  <h3>Loading...</h3>}
       
        <h2>{luckyPerson}</h2>
        <Stylebutton text="Luck Draw" onClick={pickPerson}/>
          
      </div>
        </>
    );
}

export default MemberList;