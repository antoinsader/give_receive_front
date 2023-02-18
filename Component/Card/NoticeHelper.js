import { countLocalOfType } from "./CardsHelper";

export default function NoticeHelper({ pageType }) {
  switch (pageType) {
    case "give":
      const giveCount = countLocalOfType(pageType);
      return giveCount > 0 ? (
        <p className="notice">
          لديك عروض عدد : {giveCount} <br></br> اذا نفذت الكمية الرجاء الإزالة
        </p>
      ) : (
        ""
      );
    case "receive":
      return null; // or a component for receive type
    default:
      return null; // or a default component
  }
}