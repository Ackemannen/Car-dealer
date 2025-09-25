import Featured from "../components/Featured";
import Hero from "../components/Hero";
import HomeInfo from "../components/HomeInfo";

const Home = () => {
  const handleSearch = (query: string) => {};
  return (
    <div>
      <Hero handleSearch={handleSearch} />
      <Featured />
      <HomeInfo />
    </div>
  );
};

export default Home;
