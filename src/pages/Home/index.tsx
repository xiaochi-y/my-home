import { skills } from "@/data/portfolio.ts";

const Home = () => {
  return (
    <div>
      <h1>Hi，鱼腥草</h1>
      <p>A junior front-end developer</p>
      <p>Skill Tags：</p>
      <ul>
        {skills.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default Home;
