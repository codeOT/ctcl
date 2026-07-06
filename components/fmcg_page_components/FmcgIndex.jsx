import FmcgHeader from "./FmcgHeader";
import FmcgSection from "./FmcgSection";
import { fmcgProducts } from "./fmcgData";

const FmcgIndex = () => {
  return (
    <div className="bg-white pt-[72px]">
      <FmcgHeader />

      <div>
        {fmcgProducts.map((product, index) => (
          <FmcgSection
            key={product.slug}
            id={product.slug}
            product={product}
            imageLeft={index % 2 === 0}
            creamBg={index % 2 === 1}
            cta={product.cta}
          />
        ))}
      </div>
    </div>
  );
};

export default FmcgIndex;
