import Image from "next/image";
import { SignUpButton } from "@/components/ui/SignUpButton";
import { assets } from "@/lib/assets";
import { featureBlocks } from "@/lib/constants";

const featureImages = [assets.happyShawn, assets.coin, assets.luckyDraw];

export function FeatureSections() {
  return (
    <>
      {featureBlocks.map((block, index) => (
        <section
          key={block.tag}
          className={`text-image-block ${block.reverse ? "text-image-block--reverse" : ""}`}
        >
          <div className="text-image-block__inner">
            <div className="text-image-block__text">
              <span className="text-title">{block.tag}</span>
              <h2 className="headline-l">{block.title}</h2>
              <div className="earn-pill">
                <span>{block.earnLabel}</span>
                <strong>{block.earnValue}</strong>
              </div>
              <p className="text-body">{block.description}</p>
              {block.footnote ? (
                <p className="text-body-s text-muted">{block.footnote}</p>
              ) : null}
            </div>
            <div className="text-image-block__media">
              <Image
                src={featureImages[index]}
                alt=""
                width={500}
                height={445}
                className="text-image-block__img"
              />
            </div>
          </div>
        </section>
      ))}
    </>
  );
}

export function MidPageCta() {
  return (
    <section className="cta-block">
      <Image src={assets.ctaDecor} alt="" width={400} height={300} className="cta-block__bg cta-block__bg--desktop" aria-hidden />
      <Image src={assets.ctaDecorMob} alt="" width={400} height={200} className="cta-block__bg cta-block__bg--mobile" aria-hidden />
      <div className="cta-block__inner">
        <h2 className="headline-l">Get the Money-Making App Made for You</h2>
        <SignUpButton />
      </div>
    </section>
  );
}
