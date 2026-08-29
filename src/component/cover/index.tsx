import {
  BRIDE_FULLNAME,
  GROOM_FULLNAME,
  LOCATION,
  WEDDING_DATE,
  WEDDING_DATE_FORMAT,
} from "../../const"
import { COVER_IMAGE } from "../../images"
import { LazyDiv } from "../lazyDiv"

const DAY_OF_WEEK = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
]

/**
 * 초대장의 메인 커버 섹션입니다.
 * 예식 일시, 신랑/신부 이름, 장소를 표시합니다.
 *
 * @returns {JSX.Element} 커버 섹션
 */
export const Cover = () => {
  return (
    <LazyDiv className="card cover">
      {/* 배경을 꽉 채우는 커버 이미지 */}
      <div className="cover-photo">
        <img src={COVER_IMAGE} alt="sample" />
      </div>
      {/* 사진 위 텍스트 가독성을 위한 그라데이션 오버레이 */}
      <div className="cover-overlay" />

      <div className="cover-content">
        <div className="top">
          {/* 상단 날짜 표시 */}
          <div className="wedding-date">
            {WEDDING_DATE.format("YYYY")}
            <div className="divider" />
            {WEDDING_DATE.format("MM")}
            <div className="divider" />
            {WEDDING_DATE.format("DD")}
          </div>
          {/* 요일 표시 (영어) */}
          <div className="wedding-day-of-week">
            {DAY_OF_WEEK[WEDDING_DATE.day()]}
          </div>
        </div>

        <div className="bottom">
          <div className="subtitle">Save the date for the wedding of</div>
          {/* 이름 표시 */}
          <div className="names">
            {GROOM_FULLNAME}
            <div className="divider" />
            {BRIDE_FULLNAME}
          </div>
          {/* 예식 정보 (포맷팅된 날짜 및 장소) */}
          <div className="info">
            {WEDDING_DATE.format(WEDDING_DATE_FORMAT)}
          </div>
          <div className="info">{LOCATION}</div>
        </div>
      </div>
    </LazyDiv>
  )
}
