const HomeInfo = () => {
  return (
    <div className="p-6 py-6 md:px-12 lg:px-24 mb-10 flex flex-col md:flex-row justify-between">
      <div>
        <h1 className="text-2xl md:!text-4xl font-semibold mb-4">
          Why Choose Us?
        </h1>
        <p className="text-gray-700 mb-6">
          At CarDealer, we are committed to providing you with the best car
          buying experience. Here are a few reasons why you should choose us:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>
            <strong>Wide Selection:</strong> We offer a diverse range of
            vehicles to suit every need and budget.
          </li>
          <li>
            <strong>Quality Assurance:</strong> All our cars undergo rigorous
            inspections to ensure they meet our high standards.
          </li>
          <li>
            <strong>Competitive Pricing:</strong> We provide fair and
            transparent pricing with no hidden fees.
          </li>
          <li>
            <strong>Customer Satisfaction:</strong> Our dedicated team is here
            to assist you every step of the way, ensuring a smooth and enjoyable
            experience.
          </li>
          <li>
            <strong>Financing Options:</strong> We offer flexible financing
            solutions to help you get behind the wheel of your dream car.
          </li>
        </ul>
        <p className="text-gray-700 mt-6">
          Visit us today and discover why CarDealer is the trusted choice for
          car buyers!
        </p>
      </div>
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2796.5162468290187!2d18.069613701198215!3d59.326627459781335!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x465f9d587e4c4a01%3A0xbdf97a9648763e36!2sKungliga%20slottet!5e0!3m2!1ssv!2sse!4v1758652173137!5m2!1ssv!2sse"
        width="600"
        height="450"
        loading="lazy"
        className="rounded-lg"
      ></iframe>
    </div>
  );
};

export default HomeInfo;
