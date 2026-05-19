
type Props = {
    brandOverview?: {
        title: string;
        text: string[];
        list: string[];
    }
}

const PortfolioDetailsBrandOverview = ({ brandOverview }: Props) => {
    const title = brandOverview?.title || "Brand overview";
    const texts = brandOverview?.text || [
        "Solfeggio Obscuro is a music event shaped by the pulse of the underground, where rhythm moves the body and sound opens the mind. Obscuro suggests more than darkness—it speaks to the hidden,",
        "the not immediately understood. That mood shaped a visual language that doesn’t explain, but invites. Nothing screams for attention, but everything pulls you in. It’s not trying to be nostalgic,"
    ];
    const list = brandOverview?.list || [
        "Branding and identity",
        "Websites and digital platforms",
        "Content strategy for social media"
    ];


    return (
        <div className="tp-pd-2-overview-ptb pb-70">
            <div className="container container-1230">
                <div className="row">
                    <div className="col-lg-6">
                        <div className="tp-pd-2-overview-heading tp_fade_anim" data-delay=".3">
                            <h3 className="tp-pd-2-overview-title">{title}</h3>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="tp-pd-2-overview-wrap">
                            {texts.map((t, i) => (
                                <p key={i}>{t}</p>
                            ))}
                            <ul>
                                {list.map((l, i) => (
                                    <li key={i}>{l}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PortfolioDetailsBrandOverview;