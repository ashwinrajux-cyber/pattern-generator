
import React from 'react';

type Props = {
  item?: any;
}

const PortfolioDetailsTwoArea = ({ item }: Props) => {
  // data object
  const detailsData = {
    categories: ['Website', 'Services'], // Default or derived from item
    title: item?.title || 'Olivia Rivers',
  };

  // If item.category exists, split it or use it.For now let's use the static category if not provided, or parse item.category
  if (item?.category) {
    detailsData.categories = [item.category];
  }

  const tags = item?.tags || [];

  return (
    <div className="tp-pd-2-ptb pt-200 pb-80">
      <div className="container container-1230">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            {/* top section */}
            <div className="tp-pd-2-top pb-70 text-center">
              <div
                className="tp-pd-2-categories mb-30 tp_fade_anim"
                data-delay=".3"
              >
                {detailsData.categories.map((cat, i) => (
                  <span key={i}>{cat}</span>
                ))}
              </div>
              <h3 className="tp-pd-2-title tp_fade_anim" data-delay=".5">
                {detailsData.title}
              </h3>
            </div>

            {/* bottom info - turned into tags area */}
            <div
              className="tp-pd-2-bottom tp_fade_anim"
              data-delay=".7"
            >
              {tags.length > 0 && (
                <div className="d-flex justify-content-center flex-wrap gap-3">
                  {tags.map((tag: string, i: number) => (
                    <span key={i} style={{
                      display: 'inline-block',
                      padding: '8px 24px',
                      border: '1px solid #11B7DA',
                      borderRadius: '50px',
                      color: '#fff',
                      fontSize: '14px',
                      fontWeight: 500,
                      textTransform: 'uppercase',
                      margin: '0 5px'
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioDetailsTwoArea;
