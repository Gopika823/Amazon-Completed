import Banner from "../components/Banner";
import DealsRow from "../components/DealsRow";
import FashionCategoryBar from "../components/FashionCategoryBar";
import "../styles/FashionDeals.css";

const FashionDeals = () => {
  return (
    <>
      {/* CATEGORY BAR */}
      <FashionCategoryBar />

      {/* BANNER */}
      <Banner />

      {/* DEAL ROWS */}

      <DealsRow
        title="Discounted Clothing"
        subtitle="Under ₹499"
        images={[
          "https://www.beyours.in/cdn/shop/files/light-blue-classic-shirt.jpg?v=1763537464",
          "https://assets.ajio.com/medias/sys_master/root/20240626/5LbG/667c17906f60443f31a92269/-473Wx593H-442384046-green-MODEL.jpg",
          "https://www.shoplibas.com/cdn/shop/files/maroon-yoke-design-silk-blend-anarkali-kurta-with-churidar-and-dupatta-libas-1_3ab9fa1c-b2ae-4d9c-86ba-789f9363b7cf.webp?v=1757485072&width=1080",
          "https://i.pinimg.com/236x/25/82/2d/25822daf536c52f5d628a05427de4513.jpg",
          "https://images.biba.in/dw/image/v2/BKQK_PRD/on/demandware.static/-/Sites-biba-product-catalog/default/dw546c06f1/images/aw23/skddrgtsa8918aw23limyel_1-1.jpg?sw=502&sh=753&q=100&strip=false",
        ]}
      />

      <DealsRow
        title="Best of Footwear"
        subtitle="Under ₹799"
        images={[
          "https://www.voganow.com/cdn/shop/files/VNLF-050-018-SRAY_1.jpg?v=1759925244",
          "https://media.gettyimages.com/id/172417586/photo/elegant-black-leather-shoes.jpg?s=612x612&w=gi&k=20&c=_HiU2PSG-krAT5-QIlDskHEhmXOTYQzSushSW51F25c=",
          "https://m.media-amazon.com/images/G/31/img20/Shoes/September/Newbrandslaunches/Footwear-header._SY1500_QL85_.jpg",
          "https://blog.nuorder.com/hubfs/Blog_5FootwearTrends_hero.jpg",
        ]}
      />

      <DealsRow
        title="Budget Add-ons"
        subtitle="Under ₹299"
        images={[
          "https://png.pngtree.com/png-vector/20240818/ourmid/pngtree-geset-of-luxury-beauty-cosmetic-makeup-bdifferent-png-image_13532167.png",
          "https://img.freepik.com/free-photo/flat-lay-natural-self-care-products-composition_23-2148990019.jpg",
          "https://img.freepik.com/premium-photo/toys-collection-isolated-background_488220-1075.jpg?semt=ais_hybrid&w=740&q=80",
          "https://png.pngtree.com/thumb_back/fh260/background/20231008/pngtree-back-to-school-stationery-set-isolated-on-white-background-3d-render-image_13560058.png",
        ]}
      />

      <DealsRow
        title="Kids Corner"
        subtitle="Under ₹699"
        images={[
          "https://littlemuffet.com/cdn/shop/files/LM_Aug_2335829_84fb25b2-3986-4351-a3b9-251a9108f077.jpg?v=1715598188",
          "https://img.freepik.com/premium-photo/photo-smiling-little-girl-child_132310-4006.jpg?semt=ais_hybrid&w=740&q=80",
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOO_TER8CJSj487nqDmlu-CcK_SYfw3hBzJw&s",
        ]}
      />
    </>
  );
};

export default FashionDeals;
