import React from "react";
import { Composition } from "remotion";
import { BufferCover } from "./buffer/Cover";
import { CacheCover } from "./cache/Cover";
import { RateCover } from "./rate/Cover";
import { PageCover } from "./page/Cover";
import { PAGE_VERSIONS, Page, pageDuration } from "./page/Page";
import { RATE_VERSIONS, Rate, rateDuration } from "./rate/Rate";
import { CACHE_VERSIONS, Cache, cacheDuration } from "./cache/Cache";
import { BUFFER_VERSIONS, Buffer, bufferDuration } from "./buffer/Buffer";
import { Cover } from "./Cover";
import { DriverCover } from "./driver/Cover";
import { DRIVER_VERSIONS, Driver, driverDuration } from "./driver/Driver";
import { LastSeat, VERSIONS, duration } from "./LastSeat";
import { NameCover } from "./name/Cover";
import { NAME_VERSIONS, Name, nameDuration } from "./name/Name";
import { OtpCover } from "./otp/Cover";
import { OTP_VERSIONS, Otp, otpDuration } from "./otp/Otp";
import { PayCover } from "./pay/Cover";
import { PAY_VERSIONS, Pay, payDuration } from "./pay/Pay";
import { ResetCover } from "./reset/Cover";
import { RESET_VERSIONS, Reset, resetDuration } from "./reset/Reset";
import { FPS } from "./timeline";
import { V1_1Cover } from "./java/v1_1/Cover";
import { V1_1, V1_1_VERSIONS, v1_1Duration } from "./java/v1_1/Video";
import { V1_2Cover } from "./java/v1_2/Cover";
import { V1_2, v1_2Duration } from "./java/v1_2/Video";
import { V1_3Cover } from "./java/v1_3/Cover";
import { V1_3, v1_3Duration } from "./java/v1_3/Video";
import { V1_4Cover } from "./java/v1_4/Cover";
import { V1_4, v1_4Duration } from "./java/v1_4/Video";
import { V1_5Cover } from "./java/v1_5/Cover";
import { V1_5, v1_5Duration } from "./java/v1_5/Video";
import { V2_1Cover } from "./java/v2_1/Cover";
import { V2_1, v2_1Duration } from "./java/v2_1/Video";
import { V2_2Cover } from "./java/v2_2/Cover";
import { V2_2, v2_2Duration } from "./java/v2_2/Video";
import { V2_3Cover } from "./java/v2_3/Cover";
import { V2_3, v2_3Duration } from "./java/v2_3/Video";
import { V2_4Cover } from "./java/v2_4/Cover";
import { V2_4, v2_4Duration } from "./java/v2_4/Video";
import { V2_5Cover } from "./java/v2_5/Cover";
import { V2_5, v2_5Duration } from "./java/v2_5/Video";
import { V3_1Cover } from "./java/v3_1/Cover";
import { V3_1, v3_1Duration } from "./java/v3_1/Video";
import { V3_2Cover } from "./java/v3_2/Cover";
import { V3_2, v3_2Duration } from "./java/v3_2/Video";
import { V3_3Cover } from "./java/v3_3/Cover";
import { V3_3, v3_3Duration } from "./java/v3_3/Video";
import { V3_4Cover } from "./java/v3_4/Cover";
import { V3_4, v3_4Duration } from "./java/v3_4/Video";
import { V3_5Cover } from "./java/v3_5/Cover";
import { V3_5, v3_5Duration } from "./java/v3_5/Video";
import { TypingCover } from "./typing/Cover";
import { TYPING_VERSIONS, Typing, typingDuration } from "./typing/Typing";
import { ViewsCover } from "./views/Cover";
import { VIEWS_VERSIONS, Views, viewsDuration } from "./views/Views";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="LastSeatReel" component={LastSeat} defaultProps={{ version: "reel" as const }}
                 durationInFrames={duration(VERSIONS.reel.tl)} fps={FPS} width={1080} height={1920} />
    <Composition id="LastSeatShort" component={LastSeat} defaultProps={{ version: "youtube" as const }}
                 durationInFrames={duration(VERSIONS.youtube.tl)} fps={FPS} width={1080} height={1920} />
    <Composition id="LastSeatCover" component={Cover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="PayReel" component={Pay} defaultProps={{ version: "reel" as const }}
                 durationInFrames={payDuration(PAY_VERSIONS.reel.tl)} fps={FPS} width={1080} height={1920} />
    <Composition id="PayShort" component={Pay} defaultProps={{ version: "youtube" as const }}
                 durationInFrames={payDuration(PAY_VERSIONS.youtube.tl)} fps={FPS} width={1080} height={1920} />
    <Composition id="PayCover" component={PayCover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="OtpReel" component={Otp} defaultProps={{ version: "reel" as const }}
                 durationInFrames={otpDuration(OTP_VERSIONS.reel.tl)} fps={FPS} width={1080} height={1920} />
    <Composition id="OtpShort" component={Otp} defaultProps={{ version: "youtube" as const }}
                 durationInFrames={otpDuration(OTP_VERSIONS.youtube.tl)} fps={FPS} width={1080} height={1920} />
    <Composition id="OtpCover" component={OtpCover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="ViewsReel" component={Views} defaultProps={{ version: "reel" as const }}
                 durationInFrames={viewsDuration(VIEWS_VERSIONS.reel.tl)} fps={FPS} width={1080} height={1920} />
    <Composition id="ViewsShort" component={Views} defaultProps={{ version: "youtube" as const }}
                 durationInFrames={viewsDuration(VIEWS_VERSIONS.youtube.tl)} fps={FPS} width={1080} height={1920} />
    <Composition id="ViewsCover" component={ViewsCover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="NameReel" component={Name} defaultProps={{ version: "reel" as const }}
                 durationInFrames={nameDuration(NAME_VERSIONS.reel.tl)} fps={FPS} width={1080} height={1920} />
    <Composition id="NameShort" component={Name} defaultProps={{ version: "youtube" as const }}
                 durationInFrames={nameDuration(NAME_VERSIONS.youtube.tl)} fps={FPS} width={1080} height={1920} />
    <Composition id="NameCover" component={NameCover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="TypingReel" component={Typing} defaultProps={{ version: "reel" as const }}
                 durationInFrames={typingDuration(TYPING_VERSIONS.reel.tl)} fps={FPS} width={1080} height={1920} />
    <Composition id="TypingShort" component={Typing} defaultProps={{ version: "youtube" as const }}
                 durationInFrames={typingDuration(TYPING_VERSIONS.youtube.tl)} fps={FPS} width={1080} height={1920} />
    <Composition id="TypingCover" component={TypingCover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="ResetReel" component={Reset} defaultProps={{ version: "reel" as const }}
                 durationInFrames={resetDuration(RESET_VERSIONS.reel.tl)} fps={FPS} width={1080} height={1920} />
    <Composition id="ResetShort" component={Reset} defaultProps={{ version: "youtube" as const }}
                 durationInFrames={resetDuration(RESET_VERSIONS.youtube.tl)} fps={FPS} width={1080} height={1920} />
    <Composition id="ResetCover" component={ResetCover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="DriverReel" component={Driver} defaultProps={{ version: "reel" as const }}
                 durationInFrames={driverDuration(DRIVER_VERSIONS.reel.tl)} fps={FPS} width={1080} height={1920} />
    <Composition id="DriverShort" component={Driver} defaultProps={{ version: "youtube" as const }}
                 durationInFrames={driverDuration(DRIVER_VERSIONS.youtube.tl)} fps={FPS} width={1080} height={1920} />
    <Composition id="DriverCover" component={DriverCover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="BufferReel" component={Buffer} defaultProps={{ version: "reel" as const }}
                 durationInFrames={bufferDuration(BUFFER_VERSIONS.reel.tl)} fps={FPS} width={1080} height={1920} />
    <Composition id="BufferShort" component={Buffer} defaultProps={{ version: "youtube" as const }}
                 durationInFrames={bufferDuration(BUFFER_VERSIONS.youtube.tl)} fps={FPS} width={1080} height={1920} />
    <Composition id="BufferCover" component={BufferCover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="CacheReel" component={Cache} defaultProps={{ version: "reel" as const }}
                 durationInFrames={cacheDuration(CACHE_VERSIONS.reel.tl)} fps={FPS} width={1080} height={1920} />
    <Composition id="CacheShort" component={Cache} defaultProps={{ version: "youtube" as const }}
                 durationInFrames={cacheDuration(CACHE_VERSIONS.youtube.tl)} fps={FPS} width={1080} height={1920} />
    <Composition id="CacheCover" component={CacheCover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="RateReel" component={Rate} defaultProps={{ version: "reel" as const }}
                 durationInFrames={rateDuration(RATE_VERSIONS.reel.tl)} fps={FPS} width={1080} height={1920} />
    <Composition id="RateShort" component={Rate} defaultProps={{ version: "youtube" as const }}
                 durationInFrames={rateDuration(RATE_VERSIONS.youtube.tl)} fps={FPS} width={1080} height={1920} />
    <Composition id="RateCover" component={RateCover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="PageReel" component={Page} defaultProps={{ version: "reel" as const }}
                 durationInFrames={pageDuration(PAGE_VERSIONS.reel.tl)} fps={FPS} width={1080} height={1920} />
    <Composition id="PageShort" component={Page} defaultProps={{ version: "youtube" as const }}
                 durationInFrames={pageDuration(PAGE_VERSIONS.youtube.tl)} fps={FPS} width={1080} height={1920} />
    <Composition id="PageCover" component={PageCover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Java1-1A" component={V1_1} defaultProps={{ version: "a" as const }}
                 durationInFrames={v1_1Duration(V1_1_VERSIONS.a.tl)} fps={FPS} width={1080} height={1920} />
    <Composition id="Java1-1B" component={V1_1} defaultProps={{ version: "b" as const }}
                 durationInFrames={v1_1Duration(V1_1_VERSIONS.b.tl)} fps={FPS} width={1080} height={1920} />
    <Composition id="Java1-1Cover" component={V1_1Cover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Java1-2" component={V1_2} durationInFrames={v1_2Duration} fps={FPS} width={1080} height={1920} />
    <Composition id="Java1-2Cover" component={V1_2Cover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Java1-3" component={V1_3} durationInFrames={v1_3Duration} fps={FPS} width={1080} height={1920} />
    <Composition id="Java1-3Cover" component={V1_3Cover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Java1-4" component={V1_4} durationInFrames={v1_4Duration} fps={FPS} width={1080} height={1920} />
    <Composition id="Java1-4Cover" component={V1_4Cover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Java1-5" component={V1_5} durationInFrames={v1_5Duration} fps={FPS} width={1080} height={1920} />
    <Composition id="Java1-5Cover" component={V1_5Cover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Java2-1" component={V2_1} durationInFrames={v2_1Duration} fps={FPS} width={1080} height={1920} />
    <Composition id="Java2-1Cover" component={V2_1Cover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Java2-2" component={V2_2} durationInFrames={v2_2Duration} fps={FPS} width={1080} height={1920} />
    <Composition id="Java2-2Cover" component={V2_2Cover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Java2-3" component={V2_3} durationInFrames={v2_3Duration} fps={FPS} width={1080} height={1920} />
    <Composition id="Java2-3Cover" component={V2_3Cover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Java2-4" component={V2_4} durationInFrames={v2_4Duration} fps={FPS} width={1080} height={1920} />
    <Composition id="Java2-4Cover" component={V2_4Cover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Java2-5" component={V2_5} durationInFrames={v2_5Duration} fps={FPS} width={1080} height={1920} />
    <Composition id="Java2-5Cover" component={V2_5Cover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Java3-1" component={V3_1} durationInFrames={v3_1Duration} fps={FPS} width={1080} height={1920} />
    <Composition id="Java3-1Cover" component={V3_1Cover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Java3-2" component={V3_2} durationInFrames={v3_2Duration} fps={FPS} width={1080} height={1920} />
    <Composition id="Java3-2Cover" component={V3_2Cover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Java3-3" component={V3_3} durationInFrames={v3_3Duration} fps={FPS} width={1080} height={1920} />
    <Composition id="Java3-3Cover" component={V3_3Cover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Java3-4" component={V3_4} durationInFrames={v3_4Duration} fps={FPS} width={1080} height={1920} />
    <Composition id="Java3-4Cover" component={V3_4Cover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Java3-5" component={V3_5} durationInFrames={v3_5Duration} fps={FPS} width={1080} height={1920} />
    <Composition id="Java3-5Cover" component={V3_5Cover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  </>
);
