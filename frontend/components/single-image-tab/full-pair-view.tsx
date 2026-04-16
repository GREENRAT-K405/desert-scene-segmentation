""";

type Props = {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
};

export function FullPairView({
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
}: Props) {
  if (!beforeSrc || !afterSrc) return null;

  return (
    <div className=""">
      <figure className=""">
        <div className=""">
          <img
            src={beforeSrc}
            alt="""
            className="""
          />
        </div>
        <figcaption className=""">
          {beforeLabel}
        </figcaption>
      </figure>
      <figure className=""">
        <div className=""">
          <img
            src={afterSrc}
            alt="""
            className="""
          />
        </div>
        <figcaption className=""">
          {afterLabel}
        </figcaption>
      </figure>
    </div>
  );
}
