import { Map } from "./map"
import CarIcon from "../../icons/car-icon.svg?react"
import BusIcon from "../../icons/bus-icon.svg?react"
import { LazyDiv } from "../lazyDiv"
import { LOCATION, LOCATION_ADDRESS } from "../../const"

/**
 * 오시는 길 정보를 표시하는 컴포넌트입니다.
 * 지도와 대중교통, 자가용 이용 방법을 안내합니다.
 *
 * @returns {JSX.Element} 오시는 길 섹션
 */
export const Location = () => {
  return (
    <>
      {/* 지도 및 주소 섹션 */}
      <LazyDiv className="card location">
        <h2 className="english">Location</h2>
        <div className="addr">
          {LOCATION}
          <div className="detail">{LOCATION_ADDRESS}</div>
        </div>
        <Map />
      </LazyDiv>

      {/* 대중교통 및 자가용 안내 섹션 */}
      <LazyDiv className="card location">
        {/* 대중교통 안내 */}
        <div className="location-info">
          <div className="transportation-icon-wrapper">
            <BusIcon className="transportation-icon" />
          </div>
          <div className="heading">대중교통 (동대구역 기준)</div>
          <div />
          <div className="content">
            * 지하철
            <br />
            동대구역 1호선 → 명덕역 3호선 환승
            <br />→ 수성못역 1번출구 하차, 도보 1km
          </div>
          <div />
          <div className="content">
            * 버스
            <br />
            동대구역 건너 <b>814번</b> 승차 → 그랜드호텔앞 하차
            <br />→ <b>수성1-1</b> 환승 → 불교한방병원건너2 하차
          </div>
        </div>

        {/* 자가용 안내 */}
        <div className="location-info">
          <div className="transportation-icon-wrapper">
            <CarIcon className="transportation-icon" />
          </div>
          <div className="heading">자가용</div>
          <div />
          <div className="content">
            네비게이션 <b>&quot;대구 웨딩뉴욕뉴욕&quot;</b> 검색
          </div>
        </div>

        {/* 전세버스 안내 */}
        <div className="location-info">
          <div className="transportation-icon-wrapper">
            <BusIcon className="transportation-icon" />
          </div>
          <div className="heading">전세버스</div>
          <div />
          <div className="content">
            일자 : 2026년 11월 7일(토)
            <br />
            시간 및 장소
            <br />
            오전 09:00 : 잠실 롯데타워
            <br />
            탑승버스 : 민지관광
          </div>
        </div>
      </LazyDiv>
    </>
  )
}
