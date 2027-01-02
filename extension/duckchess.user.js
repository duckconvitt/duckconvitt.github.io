// ==UserScript==
// @name         duckchess — AI Chess Opening & Tactics Trainer (iOS / Android / PC)
// @name:vi      duckchess — Trợ Lý Phân Tích & Học Khai Cuộc Cờ Vua AI (iOS / Android / PC)
// @namespace    https://duckconvitt.github.io/
// @version      2.8.0
// @description  Real-time Stockfish 19 NNUE move trainer on Chess.com & Lichess (47 Openings, Brilliant !!, Eval Bar, Premove) — runs smoothly on iPhone Safari, Android, Mac & Windows!
// @description:vi Gợi ý nước đi Stockfish 19 NNUE trực tiếp trên bàn cờ Chess.com & Lichess (47 Khai cuộc, Thiên tài !!, Thanh Eval, Premove) — chạy mượt trên Safari iPhone, Android, Mac & Windows!
// @author       Duc Hoang (duckconvitt)
// @match        https://*.chess.com/*
// @match        https://chess.com/*
// @match        https://lichess.org/*
// @match        https://*.lichess.org/*
// @run-at       document-end
// @inject-into  content
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM.getValue
// @grant        GM.setValue
// @grant        GM_xmlhttpRequest
// @grant        GM.xmlHttpRequest
// @connect      duckchess.chesstutor.workers.dev
// @connect      duckconvitt.github.io
// @homepageURL  https://duckconvitt.github.io/
// @downloadURL  https://duckconvitt.github.io/extension/duckchess.user.js
// @updateURL    https://duckconvitt.github.io/extension/duckchess.user.js
// ==/UserScript==

/* ============================================================================
 *  HOW TO FINISH INSTALLING ON iPHONE / iPAD (SAFARI BROWSER — 2 TAPS):
 *
 *  Seeing this source code page in Safari is 100% NORMAL!
 *  Just do 2 quick taps right on this screen to finish:
 *
 *  1. Tap the [ ≡ ] icon (or AA / puzzle icon) on the LEFT of duckconvitt.github.io
 *     in Safari's address bar at the bottom of your screen.
 *  2. Tap "Userscripts" -> tap "Always Allow" (if prompted) -> tap
 *     "Tap to install" -> tap "Install". DONE!
 *
 *  Once installed, open https://www.chess.com or https://lichess.org and play!
 * ----------------------------------------------------------------------------
 *  HƯỚNG DẪN HOÀN TẤT CÀI ĐẶT TRÊN iPHONE / iPAD (TRÌNH DUYỆT SAFARI):
 *
 *  Safari hiển thị trang mã nguồn này là HOÀN TOÀN BÌNH THƯỜNG!
 *  Bạn chỉ cần làm tiếp 2 chạm ngay tại màn hình này là cài xong:
 *
 *  1. Chạm biểu tượng [ ≡ ] (hoặc AA / 🧩) nằm BÊN TRÁI chữ duckconvitt.github.io
 *     ở thanh địa chỉ Safari dưới đáy màn hình.
 *  2. Chọn "Userscripts" -> bấm "Luôn cho phép" (nếu được hỏi) -> bấm dòng
 *     "Tap to install" -> bấm "Install" là XONG 100%!
 *
 *  Sau khi cài xong, mở https://www.chess.com hoặc https://lichess.org chơi ngay!
 * ============================================================================ */

/* ==================== Official Brand Logo (Line-Wrapped Base64, 0-Network CSP-Safe) ==================== */
(function(root){
  const NS = (root.DuckChess = root.DuckChess || {});
  NS.EMBEDDED_LOGO_DATA_URL = "data:image/png;base64," + [
    "iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAgAElEQVR4AezBB4BUhaG24fc7Z2a2F5alKqKiNHsvWIldf7siltg1",
    "akxsV1ONNbEkJppYYo81GjWxm0RNsYuIoghRsKH0ZXuZnZnz/TM7LCxIWXNZIdc8j2zzVbONJFY220ji68Q2OZL4d8g2//X1Jdv8",
    "19eXbPNfBsTXkWzzX19fss1/LYejOFIaZP4Pkm3+a9lap/7xkiBRVF+w1l6/4P8g2ea/lsGZ4sYnD/2E5lkVRfv8fnSsbPCLLJcB",
    "8Z9EtllVbJMjidVRcubLJ6WfO+UWOU2m1wafle591zYKS2awTCYrSDXP2jpeMuBVVhLbSKK7bCOJ7pBturJNjiS6wzadJLEitukk",
    "ie6wjSS+DNtIojts00kSeQ6anjt5UjDjxeHYkEnj4Uf+vWTbi3dHQdo2krCNJHKcaevd8tav7kUFdSWbn30EC9hGErbJkcTKZptO",
    "klgR2+TINv/X2EYS3WUbSXSVrv9gn7Y/7fdkIGMLHIECwp2uubhwnX0uAmEbSeRkWmZs2frCBb8PZr06JBx1xSUF6x3yE74itpHE",
    "v0O26co2OZJYEdvkSMI2klge23QliRWxTSdJdIdtJLFUjgqjdPOAIF72EVm26SSJPNP82qVPa8o9e4HIMxgy8Yp00T73HBBWDn2K",
    "BVKzXz05+c/zrgtb5xQaiO/70JhE9SYPkmWbTpJYEdtIwjaSWBHbdCWJ5bFNJ0nINp1skyOJ7rKNJLrDNjmS+DJsI4mVI4rVP3/W",
    "5Fhpv8kFww6/KVa+3tNIposoWTOy+ZF9Joap+tA2nWRjQ1SxTl3Jfg9spVjxnNZJd1wbvXXdcYpSCEgTo/SIFzYLCnq/xZdkm06S",
    "6A7b5EiiO2zTSRKyzddN2yd/OS/z/GlXmwAG7TIpvsFx1xX03/YeFLaQ1fLOTbcx4ZoTTAA2nWQDxjbR4N2nOJMOgs+eHxoEISYv",
    "U9Q/XX7Y871QrIn/ALLN107UXtX48N4fhU2flBMIghjpivXq4kMP+11i7W880/zYmMdirXPiRnyRsUE2JkISKECAAffb9uPSvX63",
    "Doj/BLLN11Hre7/7jcdddgZBQJ7BkFEBSrcihSgQtlmSAGM6CDALGA075s/F2164F/8hZJuvoyjVsG7zI3v9K9Y+P2YbMJKwwSbL",
    "CGG6MggEmCyDBLYAAybY5ifXFA0/+lz+Q8g2X1fN43/+B71366FEGUCggDzTwcY2OSZPEhIggelgk2XAxPe489TEgFE38x9Ctvm6",
    "yjRP36HlkX1eCKJWsEBCEhJgMFmOiKIMESEOi6GgzApCSLVIURth1I6jDDYQxCg67Lkdw+I1XuQ/hGzz9WWa/nHWq/rwyW2sANkQ",
    "QKAAh3EyvUbMCQfu+EzYd7PXYpXrTgmKqt+DWIsEOFOYSdYPytR+sFl65it7ZD77x16Z5jmlFWP+MUBBwWz+Q8g2q4ptJLEqpWre",
    "OSj5+KGPCIMzZII44XoHvZAYeeyV8V5D//L57LlrvTRu/K4TJr235fsffbx+fWNz/1gsppLi4vmDB/afOnK9IW/vsOXm/xi6ztqT",
    "M22zto6XrvkP/oPINv+X2UYSyxaFjX896YNw1qvrZHpv8lnBNj88h/Jhjz3y9F+OvufRx08b9857m0eRhSNs48hIgI3JshGwwfCh",
    "759y5OHXHr7v3rfHY7E2VhHbSKK7ZJv/DdtIortskyOJ7rBNjiR6gm2SM185JTP3rZ2LNzrxtKf/8epuF/3i2qumTf98iMIQhQHx",
    "8hiFlXHC4pAgBk5HRMkMqeYM7Y0pUi1GhGCz3lprfvizC87+zo5bb/VkINGVJGwjiZXJNpL4smwj2+TYpitJrIhtciRhG0msiG06",
    "SWJFbNNJEitim06S6A7btKdShT+8+pc33vngI8cZUMyUrVVCyaAS4sUxBJgcAWYhm3TKtMxM0vhRM05FyPi8U46/4tyTT/hRGIaR",
    "bXIksSK2yZFEd9lGEl+GbSQh2/QU28GfnvnLKQftvedNrLZMS2tb2XHn/eDJv73+xo6O0hT1jVE1vBdBQUAnkWeWIiBLZFrT1E5q",
    "oHVuO9icceyRN1x09plnYJDE6ki26Skff/bZ8D2/efLLLz9y/7Cq8oq5CsTqJp3JxI8++/w/P//quF0dQu+RJRT1KeBLERABkXFk",
    "6j9sonF6kkABV3/vnO9+85ADr8MgidWNbNNT7v3TY98688LLbvzWUYf/5vLzzz1TEquby35945W/uuPu84NESPWm5RRWxunK5Akw",
    "OQZEBxkQREYGTJZxGFD/URuN05opjIfJZ++7Y8uha6/9riRWN7JNT/n2jy++5/7HnjqqIJFIvfTH+zdcZ80132c1MumDqZuPHnPM",
    "66koCqs3qqBkjWLE8plFokxEe1OaeGFIGAuQwIFAAok5r9XQNq+NfUfv9OQd11yxX0CAJFYnsk1PMGa7A8d8OPXTz9ZRIPbcaYdn",
    "7r7min0EBrGqGRhz+nf++tzLr+5W2KeAvlv0JkeIPGNAgAEBZpH25hRzx9fjZITiot/WVcRKQkCAwSZZ087M1+cQEPi1xx4eOWSt",
    "QVMksTqRbXpCbWNjn2G77jXbSATC6QzXXfT9k8fut9+tCsSqNumDqVvudOjYccYM3LEfidIEOSLPgDGdJDrYYKB2cgMtnyXpVL5e",
    "CRXrlUAEtrEN6YjZ42tI1qY47ZixN1x23jlniNWLbNMTXn974i77nHDa35QIKF+rmLoptZQWFTY998DdW683ePBkVrFLrrvhV9fd",
    "ec93E70C+m9VDYhOAowxIHIEMhgsg0XdtEYap7UiCRuqNiijZFAhsnAUkePINM9ooXZyCwoCTjj0oFsvPfc7Zybi8TZWE7JNT/jD",
    "k0+fdPpPLr8lXhGj3xblzHhpNunGiI1HjnjnyTt+O6q4qKiRVWjnMcdMfm/aR8OrNiylpH8RYhELMBiTI7IksDF5TpuaSfUk61IU",
    "ViXovUE5EpgsCdtgc97a9fzrXyluflmYgC1Gjhh/088uGrPWgAHTJLGqyTY94drb77roshtu/klh75DqjctJNaWZPb4Oohh777T9",
    "M7df/dP9Y2GYYhVoamnpNWSn3edFcjBwx2rCRECOEBiMQSyFANPJgBQAEUR0MCCMJUTEA5vNZXBxhqffT3Duw2lqW6C8pLjhiu//",
    "z1mH77vXnZLMcthGEraRxMom26wMtpFEpwuvufbGG+7+/bdKBsbpPaISxwLa6zLMmVAPGTN23z3u+uVPfnhCGAQZvmJvT56y7W5H",
    "n/iK4mbQrv2wTY7IsrDIMiDALJ8AgwGxiCCuFE9tW0s5SYz4YI44/YEUE2fHyRm9/bZ/v+y8s84dsd6QN1kO20hiZbONbLMk2+RI",
    "YkVskyOJrs659Ke33/Xwo8eXDS6ialglDgMcmNaZSea9VYvTEYftu+dDv770wiPjsViKFbCNJFbENpLIsY0klvSXf754yJFnX/BQ",
    "vCzGwG17gcECkWeWJMDkCTAdJDALGDAgcgwMKmrnD5vPJ4hSRAaiiLa0uPp5c8urAVFYSBiG3neXHR8//tCDb9p2i02fDYMgRZYk",
    "uss2nSSxIrbJkYRs05VtciTRHbbJkURXZ154yUP3PfbUIRXrFtNrWAUgwDgyDR81Mn9KA0jstfMOf7n1yssPKS4qamIpbNNJEstj",
    "G0nk2EYSS/PQU38+4Vs/uvi2wl4J+m3Viw42SBiTJ8DkiRxjJIFBGEt0MFmmg+jgyBzcv4kL1q0HG9t0sDHw3rwEV/894G8fiMgh",
    "Ob3KSmo3GT7szQ2Grjdx5PpDJm2+0Yavr7vWoHclmeWwTSdJrIhtciQh2/SEC3521W9ve+DhUyqGlFE5rAwMRMaRsaHp8xbmT2kg",
    "CEI2GT78nduvvvzAtQYO+JCvwKN/fe6YE/7nh3cVVibov21v8gwIk2O+SHQQYNOVEMZ0FSrD7RvVMKyoDRBmEQmkAIKQSXMC7h4H",
    "T0xMMa9ZYEBCQUAYhmw0fOg7v/rx947fcNjQ8SyVAfHvkm3+HbaRxLJcddMtl199820/KFmzhN4blkMGiIwxAiJBsi5NzbsNuN1U",
    "VpTV/fJHF3xr3113eYAe9uK48XsecPIZz8SKQtbYuQ8gwOSJRcwiAgwSmCwDYhGzkOCQ/k2cN7gOHJEnEIgcIYkOMs6Y1rSYMD3D",
    "m5+JafNDptXGmDQLWlOiT0VZzauPPzy0orR0PiuZbNMT7nv08VO+e+mVvy2oitNvywpI08EyHQQEItMWMfetOlJ1KaIo4qgD9rv7",
    "0vPOOquirGw+PeSTz2cM33K/gyc7gEGj+6MQRJYEFpbpYL5IgMkTHQTYZBkDW1a08PMR9RSRxqaDJDoIxAIGA7bBETkKQAqwQmbU",
    "Bxx0azuf1Mb47c8uPv6wffe+k5VMtukJ496eOHrfE09/jpgZtGMfwDiggwIBIscyTpn5Uxpomt4EFgP79Z11xffOPWuf0bs+KDAr",
    "WTqTSay/8+4NTS3NBf227U2ivAABppMBgckTC5g8sZDIM1kmJMODW9WxRtiMI4MEAiSEwAZEjjGYBYwQCkQkCAzpCA6+LcNr0xNc",
    "8b1zvnfK2DFXspLJNj2hqbmlatjovee0tbWFA7fvTaIsgQOQRFcmy8YRtM5tY/7keqKkQWK37bd97idnffv8EesNeZOVbP8Tv/Xq",
    "S+Pf3KZyRDkVa5eBWQaTJ8BYQiyFwRhsNgybOKJXLVWFMGxgAaWJDBCBQTY22GSZHCEQWcJESNCULuDHT5nfv2nIRNErjz64+dB1",
    "1nmblUy26Sl7HH38hDcmvrtp7xHllA0uRWGABTIdzAIGE4FFlI5omNpE0+ctOBKxMIyO+H97333uSSdcPmjggA9YSS7/zY1XXnPL",
    "7ecX9i2k35bVdDBLMJ2MQCDAgFiCoWVOG3Uf1NNenyJHEqWFMHJgjE3XhE0GRIzsEzGoCoqUATIEQQwFARY4EjMbMjz+bobbXo/z",
    "WVMBAfii7572w9OOGvszSaxssk1PsM3Vv7310itvuPlHRX0L6bt1b0DIgI3JksgzGMwi6aY0tf9qoK2mHSES8Xjq8P32uu/M4775",
    "s3UHrfkv/pdefevtnff55ol/VzxkrdEDCWKA6WAWEWCyZAwIAcYIATYg0zC1mYaPWnGUQVHGgwYO+Kyusbm6qS1ZZIwNOMKpdgqD",
    "FAMqQ/pXhFSVxglCaGqD6bVpPpydJO04klhj4IDZP//BBafvudOoR+ghsk1PsCMmf/jxxjsfeuRbxKQ1RvcniIEiwHSwQIDJMUJ0",
    "so0Fyfnt1H/QSLI2RU4YKNpv9K6PnnbM2F9usfGGLwqZL8mYdCaKbbnvgZ/OmFszoPfGlZQMKICIPAMCkyUjwOQIDAJMnoHk/CRz",
    "x9cThIHPOPqIa08ee/i1/aqrP46iqGDaJ5+OePPdSdu88c6k7cZPfHfrf02dNiSZSieCMEQSSEhgjBCZVIohg9acdtRB+99+whGH",
    "Xl9WUlpPD5JtVjbb5Bj4fyee+vprEyZuVTmigrJ1igkiwAYEAgwIDIg8s4DBGAxt89qo/6iZ5Px2coIgYIuNNnzr2EMOuOmA3b9x",
    "f3FRUQMYI8SKGXPVTbdd8Ytb77ggURmn31ZVYIMBAQbLgOggwIBAFmAMGFMzsZbmz9s49pAD7rzmwh8cz1KZyNCeShXNmDV7yPQZ",
    "M9eaV1s7oKGpqSCTiSgpLor6V/f+bNiQIe/169vno8AYgUSW+DJsI4nukG16gjEYHnv2uaNOPP9H9wQFAQN36EMQihxJdBAdTJ4A",
    "kyeMTZawjQzJ+nYaP22mdW47RAJBRWlJw0F7fOMPYw/c//ZNR454RWBJLGRAYBtJgAExY/acdbc64LD3k+3tYb8te1FQVYDIM10I",
    "MB0EGBBgwJGZPW4eyXlt/PzH3/v28Ycfcj2IZbGNJLrFBomeJNssyTaSsI0klsc2OZJYmkwmE9vp8CPf/deHnwwrW6uYXkPLcQAB",
    "ggAwIDCLiDyTZSEMpoNlkIjaIhqnt9D0eTPptgxEBpsNhw2dfMT++9594J6739+/T/XH5BgQSGSJrk7/0UUPPPDYU4cX9onTb6u+",
    "CDBdCASYPJmFbGFHzHunjtZZSU47+ogbLj33u2fQhW26ksSK2KaTJFbENp0ksSK26STbdGUbSXwZtpHEkl6bMGH3VCYK6xuayr55",
    "1jkPEgT036ovBVUJJBYRGBBgOgkwOWIRs4SMaZnTStPnLbTWtBMQIIlYGPOoLTZ9Yf/dv3H/vrvt8lBladk8BUKITrZ55/33Nx99",
    "2JFvGNR/+/4UVCbIkQADArOIzEI2WKZ5RhvzJzXRv0/vua8+cv/6pcXF9baRxL/DNp0ksSK2kUR32SZHErJNT5k1d+7gzfc79MND",
    "99rt7g8//mT4K2++tU2sLM7AUf0IYgE5tkGskACzFGYBk0lGtMxuo2VmkvaGdpyJiKKIgkQ8tftOOzxz5P773f2NHbZ/LB6LJW2T",
    "Y0ccf+4Ff3ri+X8eUDSgmL6bVYLJEgIsFmcQIscYk2X4/KUaotY0p409/PqLz/nutyWQyBKrM9mmk21yJNFdtpHEsuxx9PFvj5/4",
    "7saFibjbUmkFYUhRvwKqN+kFAgyIxRkMSHSbDcgIgSHVlKJpRgvNM5rJtEYEYQwFIX2res0bs9/ed33zkAOuH9Rv4IfITP300412",
    "HnPMhHQUhX22qqSgMoHMAgaJhcxCEhhwAC2z2pn7xlwC2/df/6sDd99x1GNk2UYSX4ZtJNFdtpHEitimkyRyZJueY6684ZafXnXT",
    "rd9HIggDQCAoHlRE1YhyMB1ElugGAyJH5JkvssE2AtobUrTMTtIys5UoaaIoIsSZQ/be66HzTjvp4iFrDZp83uVX3Pm7Pz5xbKw8",
    "oP9WVYBBIkcCk2UWEgKRJ8i0Z5j3dg2ts9qp7lU5/7kH7tpm0IABU1nNyTY9xTYT//X+1qMPP+o1hXEUBIABA6JkcBG9hpaTI7LE",
    "Upk8kWOwQAaEAPNFBoSwTZ4hguaZLdR/2ECqIY2CkMKiwtRJYw656eiDDrhltyOPfbWxqbl47wN2ZL89dkEKCIMQZLAwxoAAkSU6",
    "2JDJZIhSEdf/+j4++PRzNt9g+IRHb7l+x8KCgmZWY7JNT7FNxlGw7f6HfvzJzNmDigYUk6xLEiXTEAkcUTiggOoNe0EgxFIIMMsk",
    "wCxBgOlgskyW6WRD27w2Gj9tJVmbQUDfXhWz1+jbp+6Nie8O61VexquPPUyfqiqQAZFnQCzO2GQZENM+/ZR9jj+N2oYGjth3z7uv",
    "u/hHxwqZ1ZRs03OMDT+9/rdX/+rOu89L9IpTtUk5dZMbaZnRAgYBBVUJqjetIkgISSyNAbFiBgSYJZgFzEISrbXt1E6qI1XfDo5Q",
    "EIICjj3kAK758fcBYwMCkSPA5AkwOTZIZInnX36VI759NulUiqt+eMHZJx1x2K9YTck2PW3qJ59uOOrQsRMjUN9texEvCWmZ0Urt",
    "lAacAmyCItFn094UVCboyoBYOgMyeWIxZpHW2a00z2ql9wa9UEieBDYOgKSpe7+exulNSDEIAmJhjCduvZ7NNxqBbFBAjiQWEWCW",
    "ZMwVv7mJq266nYKCgtTTd9+282YjR7zCaki2+SocfNp3Xnjh9fE7FA9MULVhJdg4FVH3YRONnzShSCgeUDm0nLK1SgCzPMbk1E1t",
    "xBlTNbQcJDqZHJNuTDHz5bk4CkhUxui7RW+CRIAAk2UjwBEka9uZN6kJJzNgM6Q6zqNHxymKRxDEUBCSY/JsEFkiSwiwI5xJEUXm",
    "qLvm8vqcUtZbe/CHz957+2alxcUNrGZkm6/CM/944bCjzzr/wchpBu0ygKAwBExOpi1D4yfNNM9ow2ko7Jug9waVBHGxNCbHtMxs",
    "o2ZiHY5MYZ8EfTbtjWIiz7g9YuYrc8m0GhASBMUxqjcpJ1EeB9NBCASSSLdFzBlXQ6qxHUcR39mihXO3T6EgJMeAbEyegQCBDIbI",
    "ZBkcMbstwQF/KGNOa4xjD9r/jp//8PwTWM3INl+FTJSJbX/AmClTP/5kSNk6JVSN7IUxSOQIyLRHNM9opfGzFshE9BpZQVGfQnIE",
    "2CDAmPaGNHPG1eA0C8XLQ/psVkVYGIBhzvh5JOelUSBskAQYB1A1spySgUVgIBAiR4BJt6SZ+eocojZTFGZ4+pgM61UksSGyWRqR",
    "Z8AGyUgBf/2kiFOfKsLG9/zqqoP32HHUn1iNyDZd2aYrSSyPbTpJYllsc9+jT5xw5o8vuY3ArLnLAMKiGAhEnlnA0FaTpGlmM7Gi",
    "gIp1ylEYIMA26ZYMs1+vwe1mMTbEoPcmvUjWtdMwtQkpYHEGRFgaMGC7aoIwYCEDBjki2Zhi1rj5yCG7rJXid/u34kwKG0SexReI",
    "RSRhhZz31wQPToozoG/1zJf++MDIirLSOpbDNp0ksSK26UoSy2ObHEnINv8u23SSxPLYJpnOxHc5ZOzk9z/6eEjZ4BJ6b9SL5Yls",
    "ZIiiiDAWkhOlzezX55JqSCMFgOhkR0RRRHG/AsIwpGV2kk42CxgHEQO260uiLI4QxixkOhjTOjNJzbsNBDI379XCboNbMSJHooMN",
    "iA4iz4AAATbMbxV73lvArNYEpx19xG8uP/+cM1kG2+RIojtskyOJL8s2ss1XwRgMT/3tn4d885zzHwpiIQNGVRMvCbFZnA2IDiJP",
    "IifTlmbOm/NJ1adAQohOjkxYDAO26UOQCKn/pJmGD5pwZPIEgurNKimqLkCBEHlmKSTmjq+ldU4bQ8pa+fORbcRjfIEBAwLEIgJs",
    "sDM8/kGcM54porCwOPXiw/dtsu5agyazithGEjmyTSfbSKK7bCOJ7rDNAhp75rnPPvfKa6MTveP036oKG7BZyGCBDIgFBAIiE6Uz",
    "1E6up3lmkhwBtiAWMWDramKlcRQIBC0z25g3cT7OCAWicngZ5YNLwOSJ5RDtTSlmvDgH0hHX7tHCwcPTIGFALEmAWZJtIgLGPlLE",
    "uLlFHLzn7o/edPlFB7IE2+RIortskyOJ7rBNJ0nINl+1Dz+dPmLnsce+1ZZMJnqNKKN0UBFEgMgzIBB5BgSYPNsgaPq0hdrJDTgy",
    "xvTbqorCqgIUBCCwgSgi1Zhh7sRaCioT9NmkEkfkGRDL5cjMGT+ftrlJtl0jwx8ObsZEGJEjliTALM7Y8MacQo74YwkKYplXHr5v",
    "w7UHrTmFVUy2WRWuvf13P7n8hlsuipRhwDbVxEtDOkjkiCwJ2yyVwDZtc9qY89Z8qoZXULpmMQQBgcAGAwIMtM5N4rQp6VcIIk8s",
    "kwEBNrTMaaVmQj3xMOKFb7YysLgd08mA6BYFHP6nUl77PMYZxxxx3cVnf+e7rGKyzcr29nuTR82dX1c9evttHpVAClhSOp2J73nM",
    "Ca9NeG/yZvGygIHb9kcxQCJHAgM2IMAgFufIEEH9tEaKBxQRKw1RGCCEbToIMsmI2S/XkG5LUzGkhMohZRCIhQSYpbINkfj8H3Nw",
    "Gn4xupFDhrVjQAhkhMAmxywijAFJdHrs/QRn/LmIftW9ayb++fEBsTBMsQrJNivbhEnv7TB6zDdfOHSfPR6+9Pxzvtu/uvpzlmBH",
    "TPnoo413H3Pcay3JtsKytUvpvUEliDwLMAbEF5msyDR/3kLNu3UEiZDeG1VS1LcQBAIcgTNmzhvzSdVnsCOMKRlYRO+NKlEAmA4G",
    "xOJMnoDZ42tpn9fO0SObuXTnNpAQWSJLdLDpIMAgwCJLYJPTnA7Y5tYCGtIFPHbr9XuM2nKLv7IKyTYr2+x5NYNH7LrnxwpCelVW",
    "1P/w26dedMzBB14fC8MUGJsOJuLePz526tmXXHmTJfpuUUVxvwJsg8EsIhaxAZv2uhSz36iBSEjCiqhYr5TyIWV0yMDct+aTnJsC",
    "jM1C8YqQ6s2qiBWG5BkQYnEmr3ZKA00fN7PDGknuOaAFEBJLMCA6SMgGkSVssgyOOP3PpTwxNcF3jjvq2p+cdeZZrEKyzcqWymTi",
    "644a3dCabC9kgWHrrv3+9047+cK9dt3poTAIMkKAyTn7kivuvedPjx+pGPTfrg+xkpClEWCyMibTlmH2uPlk2iIkkWMbA0UDEvTe",
    "qBeNHzbTMLWRPLE4E6sIGbhdP4wRYECAyRNg8ho+aqJuSgMbVqd46ohWJLANCDCdxAIiS4ABgU2euffdQi74WyFbbrTBW3+55/bN",
    "WIVkm56wy5hjJr/7/tThhX2LSNa2EbVH5Kw/eK0PThp7+G8O3XevuypKS+okkWxvLzrw5DNeGPfOpC2CQtFvyypiJTG6Enk2RKmI",
    "OePmkWqMyJFYyDYGStYooq0miZOmk80ioem/dTXxijhi2Uxe48dN1E5uYGivNM8e2QIyyyeEwYBYyMA7c+Ls+0ARxUVF7R+//Ley",
    "MAjaWUVkm57wnYsuv+/+x58aW7puKWVrF1E/pZbG6c2QETllxcWt++4++rH9dxv9hx232fLZpubmsj2PPuGVT2fMXDNWGjBgu/4E",
    "iYCuBDiCtnltzJ1QiwxI5Jgs0yEshv5b9yHKmHlv15FuTIPBGBAIem9cSXH/AiRhQIANEgsZEGCg8eNm6v7VyIheSZ4e24owQhiD",
    "AbE4CWEwCwgwBhpTcTa7OUEmKGTcow+OGLzmGlNYRWSb/w3bdJJEp7se+dO3z73857+OlQf037oXRCbTFtE4vYmmGW04HSAFSJCI",
    "he0bD1v/7dLiopbnXnplZxSQqCqg31bVBAEgsMkyHSza61PMm1hL1GbAmCwbQhiwTTVhSQwFgEXNxDpaZrViA4KK9cuoXK8MbDoY",
    "LBCLmAVskKh7v5Gmj1rYYY0k9+zfDAIhjPkCCQwSYLowBiJCtrmtiLntCR69+Td7br/F5n+hC9tIwjY5klge20iiu2zTSbbpyjaS",
    "+N/66NPpI7c64LBJmUyaQTv3J1Ycw2RZKBDJphQts5K0zmoh1ZQCR2CDAhQEKAhIVMXps2kvFBMdDExPCHoAABnTSURBVBgkIIBM",
    "KmLuhDraa5JgiIjot3kVRdWFEAgkchyZug8aafi4mcK+cfpt2htEBwEGbJBYyCxgkzP3zTraa1Icu1EbF+/QgjECTJ4AI/IMCNGV",
    "yTFgi93vL2FqXYLf/eJnh+2z684PsYBtupLEithGEt1lG0nYRrbpCZGtrfc7ZNqHn366TtXISsrXLkOAA0BgQEAURbQ3pUjOT5Kq",
    "T5Fujsi0Q5Q0OCJWHqPvFlUEiQBFQACILGGy0qbmvfk0TW+lalg5FWuXQiAsFjIgRMucVop6F6BQLI0BsTjbOAOf/X02igKu262Z",
    "A9dPEmEEmEUEGAFGgAEhFjEGjNjvgWLerSngtisuOeWAPXa7hQVskyOJ7rKNJLrLNpLIkW3+HbaRxLIYc9m1N1z1y1vv/J94RZw1",
    "tu8HIQuZPGNEjuiq+fMWat6pgwhipSF9t6wmVhwgiU42EAE2bfOTFPUuRAGYPAOikzA5ppNYnAGxiMmyaZ7dSs2bdcSDDK+ckKRf",
    "UQoDMlh0EGBAgBHCGBBgQOQZMGKf35fwXk2cu6+5Yszeu+z0IBK2kYRtJLE8tpHEv8M2ksiRbXqCbd7/6JONtj/w8LcttMaO/YiX",
    "x8B0MF8k8kyWTcvMVmreqQdDUBhSvXklBeUJcsQiJk8si0CAjckTYEAsnckRYGa/Po/kvHa2H9jG/QcnEQZEB7GIAbEY0ZWwIzKK",
    "MeqOQma2JHjy9pt232azTZ5lFZFteoaxzWGnnfX3v7/2xs4la5XQe2QpnUwXBokOJssggYFkTTvz3q7FaSCEyhHllAwsQoD4IgNi",
    "2Uye+CIDoguJ5PwUs1+fhzMRN+7ZwN7rRwTkWYCFRJ7JE8vVmC5g0xsD0ipg4l8eW29g377TWEVkm55hbHhh3Pi9Dj39rKcdigHb",
    "VxEWBuQIMEYIkyUhm64MmIh0c8S8t+rINGeIIlM8sICqkZUEMSEWZ0AsjQDzBSJLgOlgOhhwBma/WkO6OcMm1W08ckgLQWA6yYBY",
    "IQFmAcHbcxLs/0ARpcXFLR++9HxFIKVZRWSbnmSsg075zksvvTlhu8K+Cao3qaCDDRIiSwKDMQIMCDA5BgkyZu7bdbTMagObWGlA",
    "9aa9SZTHEXkCzCJicQbE0lkg08GGKIqYP7GWtjlp4kGGPxzSxqbVbYCwDAaRI75ALEYStskxcOfEQi56sZhRm2/60qO33rADq5Bs",
    "07PMm+++N2rv47/1QjqdUvVmvSjqU4AkEEiig40BAWZxkgATRaZuWiMN7zcghSgWUD6klPK1S1DAQuLfJGEbR6bm3TpaPmtFAVyw",
    "bZLTt0iCjTEiRyxiQOQZEBIdzOJsOO6JUv4xPcH5p554+f+ceuKPWIVkm6/CmT+59J57//jYUUGBGDyqL1FhHAVC5BmwzfKUK8nu",
    "pQ1smKznZ/8sYFpDAbJREVSuX0ZJ/2IQiO4xIMCAyJJwBmreqaN5ZitEGQ4b2syVu2cIZSQBBoRNB2FA5BkQCLCRhFncvLY4299e",
    "SNIxnrvvju02GTH8VbrBNpJY2WSbr8L8+rq+Oxw8duLMOfP67bROxBm7xZiQLOKd1kI+TYa0OEbaYAyGEFNAhjULMmxY0Mo2xc1s",
    "WdxGodIEQEsmxrXjirh1gkhmAhAUVMQpH1JGcd9CEB3E8hmwQYaWeUnq328iasmAzdhhjVy8SxtxCUtIAhsQnQyIJQgwCDAL2CC4",
    "9e0iLnu5hPUHD5r60iP3D5MUsQrJNl+Vv73y2t6Hn37WE0bBOdu2c/aWrTiKSBJSm4L6jEg6IB6Y8tD0ipkC0giD6SDRQYARU2oC",
    "fvZijL9/VghBDCkgLBRF/Qoo7JOgoKIAhSyVgag1Q/OsVpqmN5NuilAgiuPwg1FJjh7ZiojoZITIMYsT2CCyxJKMwdCWCfnGvcV8",
    "3pLgp+d994JTjhxzFauYbNOVbbqSxPLYJkcStsmRxFLZ/Or2uy++/PpbLgwUceXoNsas10iGLAESMgsZEEsQWaKTHQHijdkF3Dih",
    "gH9+EiPtADvCNgQmUZ4gURJDiQAFwhmTSWZINWZIt6YhgiiKkDNsv0aaS0ZHDOuVAkcYYYxYwID4IgNiAbE4Y8Nv30xw+SvF9OlV",
    "WTP+qT+uW1pc3MBy2CZHEstjmxxJdJdtcmSbr46x0dmXXHHvvY8+OTZwiit2auTw4UkcxFAAmC5EnukgAQbEkoQRYlp9gocnBzz1",
    "gZhWF+IgRhCGCGFH2KZTEAQIURy2s+OgFEdt0M72a2aQjFhAApuFLJCRhcUX2SAQopMN05tC9ro3QX17nCu+d84Fpx51xFWsgG0k",
    "0ZNkm0626SSJ7rCNJL7IgOjKNjnpTKbghHO//9ATz/9zv5gy/GC7Vk7ePI0CAQazdKILAWYRIYxNh8jwWUPAW3NjTJmf4LNGMa9F",
    "tKcjEkFEn2JYr8ps3j9iswFQHKYwBowQxogcAQYEBgTYCLDEFxkQOQKEaXecox8t4OXpMUYOHfLu87+/a4t4LNbOMthGEt1lG0nY",
    "RhLLY5uuZJtOtpFEd9hGEstmQOQZEGBskCDZnio45Xs/fuixZ/++XxiIYzdO8aMd2ilQOzZdCDAdxAIiRzYWWQIMZnGigxAGbCOE",
    "MTkiS3QhlsmAWMBgQAIBBgQymAVsEFkhl71SxK1vF1EYjyWf+t3NozYaNnQ8y2CbHEksj20k8WXYJkcSnWSbnmVALGLyRDqTiV34",
    "i+uuu+WBR05DsHmfJNd8o5V1ytswAUslkWdAgMEsTixBLGIwIMDkiQUEGBCLMxgQWQLMkoQwC9iYHHPjhGKufr0YFHDdhd8/9Yj9",
    "972Z1Yhs0zMMCDCLE0u679EnvnXBldf8sqWltbAkSHLedimO3ShFLDDCGGGByBFgOpgFBJiFJMAgsZDJMiDAYBYReRI5NggwRmSZ",
    "PLGIAZElwCwisMnYXPd6nF+OK0ZhjHNPPu7q759+6vkslQEBBsRXSbbpGWYRkWdALM3kqdM2+9YPLrxr4pQPNgyCgI37Zvj+qHZ2",
    "GNiOyWCEDIg8s5AQFmCDBCLPZBkQYEAsznQQGCHApoPIMYuIDgJsOkhgAyJHZAmSUZwf/y3kvndjWOL0Y8Zef9l5Z58pySyTyRNf",
    "JdmmZ5g8AwF5BsSytKdShdffde8F195x9wXNbckiYbYe0M5JG7Wy8+AUCSJQACJLgMF0sECAAZEjFmcwWQKZrkyeACNyRFemkwEh",
    "TI7pYDpI8HFTAef8tZA3Z8fBkX9w+ikXn3XicZdIMstlQHzVZJueYRYReSZPLM/MOXMGX/Xb2y5/4Mlnjkgmk6GjDINL2xkzMuLg",
    "kWLN8gw4jQ0YLBB5BkQnAWYxBsRCRggwJkeAAdFJ5BmTJYGNECbHEJnWtLjz7Ri/mVBIc6aAivLyxt9c9IOT9t5lpwdZjck2q6sP",
    "P50+4td33nX+H554emxrMlMQxEJiiti4X8Qug9rZYUAbI/pBPBQghDFCYhGzgAGRI4EBY/IEBmFMlkAWYEAgkycMiDwBbWnx0Htw",
    "w+shn7ckALP1Jhu9ceNPLz56nUGD/sVqTrb56hgQX9b8+vo+j/752bEPPfPssW9MnLRZ5IwcRdgRJWGawpiQWMBIwgYEIsuAwAZk",
    "sEDk2eQJMCA6iA4yWHQQYEDkCZH8/83BC9ClB0Ee4Oc9/+6GZBNiwGCDBoUsYhyQS+3QNKVVHFAIqC2dSolVbCstQUGk6gAD6uCI",
    "DBTSypYMMEYN96BSzRRtKcWI4arAFEcohjCxiIEECLBLwv7/eft959vz3/bsJRDaPM88vrS+z7xznc+19eALH/Dhp1z6I5c/8XGP",
    "vTLJ3F1Y2lqlrSTufEVMahKnoq13vOd9j/+Ry575lo35xkxmqKUkqJZYioXUsUJrU1CToIgVQmshQUh1PtfOZbbHbLbmSY9/zFWX",
    "P//ZT04yt1AERXy9tJXEqUhbS23tlsTxtLVdEm0lsVMttSS0JLaJSRFbqiWJjXlnj/7Rf/XnH/rI/37w2umcff8z7T1jr6AGiZS2",
    "Ioo4KiahrcRRMQpqUKQmMSmNIiZFWkISDVrzjbr91g2fv/6QHJn79V969lOe+IOXvMogoSUxiBNpa5TEiVVLEkttJXEq0tZSW7sl",
    "sVq1dkjiWLXU2pTQktgltlRr00c/fsNDH/HP/+Wfz1PnXXRPe06fSdYIKVJtBC1ilyKCqiQUqVFQo1ioHWpQYhA7FAk1SH3+o1/0",
    "hY9/0T942MPe/Qe/8YqL2krsEhRBEW2NkmgridWqtUMSd1TaWmprlERbSZxIW9slsVotlJokdolj1ai18D/+9N2XPPGnf/aaPftn",
    "zrvoXGZBiEEpGksJVcQoMaltaqkmEdvVoAhKUEVIEZSYzLntltvc9L5bnHfuuZ/78NuuuYejkjiRtpaSOJm2Rkmcira2S1ttJdHW",
    "JEaJldraLkKs1FZCa4fEUUFNYlKj1kJiEO/+wIe+77FP/sm3zfZx/iO/mVmktDWKSW0XUWIQWhG1TdASWoOIQUqjliomNaqgMSlm",
    "0XL4b2938wc+6/73+ZYb3v37V98vsU1QxKRax0hilbZ2S+JE2totibQ1amuUxKSI3doaxSDRVhJtJbFbW0mM2holTklLYhCjw7ff",
    "tv9Bj3r8p2790uGzzjpwpnMO7Nd5URENalBbgopBQg2K2FIEVQQVSym1VOKoIkZB5zTMN/j0+2+1/oV1T730nx18wbOe8VOOUcRS",
    "W0tJnEhboyTaGiXx1UhbW4o4mbZGSZxctSRBTWJSpyZGVVde/XvP+IUXvezyzudyGvv275G1Ga1NQYugRkEdVQtF4qiIKorY0hLU",
    "JAYxCEFJmG/MzY9sOHKoOp/51m8+7/+87apXf/c9vuHsmywUsUpboyROpq0k7gxp666jJrFaDfIbb/rdp//yy17+gi8ePnzW2tqa",
    "zmZS2jmJOCqoSUtiU0tQJFZqTWIhdgkxiIXWfGND5xsuethD33PFC3/p0vPPO+96d2Fp666jJjEpYrd27tYvHbrHu97/gUe+9do/",
    "feLr/uCtT7jPWeue+tDD2jm10JBSR5XEoCZRSyGVBkVVTILarZiFvzm0z8EPnOG0fXvXX/wLz3zGdx644IPfdeF3vCtJLdQk7mrS",
    "1l1DTYLaEltqqS3iRVe8+kUveeVv/fzjDnzZwe8/RFBag4qoWoqjEm1NQkqRSKtWiEFQiqB85vA+F/32mTrb68N/9Jb7nHuPc/7a",
    "DjGpSdxVpK2vRRFfqzq5oJaq5vO45Cd+8r3v/cCH/97zLv6Sf/PQr0hmKIJKQiliEJuKlBrVJCa1FFRQRFBLVXt832vPcP3n1rzy",
    "Rb/8Y0/4gUddRawW1CT+f0tbX19FrFZ3VFtJjK7/608+4OGPe8JfdmM9b/vRQw7cYy6JSVARo5okKIJSx4qqUVDbRRRBa6HmXvjO",
    "01zxwf0e/YiL/vvrD7700fHViFNTxKkp4njS1iptJfH1U3dYq4iQ+Pe/+uIrr3zTW578d+91yJufcMhsNkNE1SSitsSkiEkdVQRF",
    "LCRoVUxqoTGptj722TXf//r9svdu87e//sqHP/DbD7zfLi2JFYIiVmkriZNpaymJU5G2ltraLYkTaWspiRNpK4m2dktiUru1dgof",
    "/IuPXHzJv37qtevrG7NXP+ZW33v+bZIYBS2CxkIspNSWoEZFCFoSSzGpXVqjqtG/+8O7+283nuGihzzoPb/3yv/0iLXZ7EhLlERr",
    "IbFNUNu1NiVxUq2aJHEybS2lraW2dkvieNpKoq0kTqxamxJaEifUktDadMutt97rMT/+b9/ziU/+zbc96ttu98rHHpb5urbUJEGp",
    "QYiVgiqNhaCIlaJaW0LLbMbHv3iGx73xDIfX1zzzJy59ybMve8rPRdVSjBLH1dohiZNqFUm0NUriVKStto4nid3aOp4ktlTrhBIr",
    "tY7Rzn3q5lu+5Uk/9axr/tdH/+rB9z7ziGuedMS97vYVWvPWDkUsRFRFjIqYVO0U1Eo1iU1BEhK/9eEzPO9/7kP6iz9z2XOf9uP/",
    "4oURS0ms0lotRKzS1m5JtDVKbBOjtrZLW0ttJXGq2lpKYrVqEdRCUCSOVZpSJGJQGvnDd7zzn/7sC37tFTfdfPO5Z+9Z97of+pLv",
    "+qa5rK3JfG5uUKpGEVSE0NYkFhKCVhFLRYyC2lKkVCUxSkhoa329nn/t6V7zl2cifvDR3/v7v/KsZ/zMvb/p3BtsKoogdmstJAZx",
    "PG0tJXEq2lpKIm3dUTVoJXF8NapBLSQGQY1qUBKDGFW1tHzsEzc8+K1vv/affPQTNz74I9ff8IC/+KuPX6hzXZ97wD2POHD2V8wy",
    "kz1rZqK2tJXQklioo2oSKwU1KElQxFJbiUEIEsR8/YjONxzpmnd8Yo+vdK+szezbt+/I33/Ig959/nl/58aHP+RBf/zYR/6jN551",
    "xulfSGY2FTGItoRYimMVMWoria9G2mprUyJWq0FruySOr1qCIqGILRXUKGL05dtv3//sF73s4Gt+5y0/1swyW1tjFkpDWt2Yo0ZJ",
    "LCSIGIQalKCIIlqDWkhsF9RSRWypSYhJQqulnTOvBJlJZhqDasl8bj7f8I3nnH3Lf3j+c572uEf+4zdSo9amhJbEIJaKoK3tkjiZ",
    "tpLYLW19PbWVGMSWIla57fbb9z/x6T9/zTvf92ff0/mGfWfPnH7P06zt3ytrM6OUzmu+MUelJrOQGCWoTa1B7RRiUIqYNCZF7BCi",
    "iqAGxbxq0LnMZsxiIaE139iw/sUNh266jY2ZtbW9felzf+6nL/3hSw4atCQ2VcSWIu58aWu3msT/W8XzX/rrL3/F665+WvbOnPug",
    "M51+zh5CM2ONICJl3rmFFiEGMUosVEQpNWiJLTEINSliU4pYaFCToEW0FYPSkAQVVFRpUfN5fO5jhx2+8TZ7Z9n4o6te9fAHPuCC",
    "P4sgJjEp4uspbS3VljixIo6viFWKWOVTn7n5Pg/7gR++/gh7zv3uc5x+r9OYz5lXS0ISo6CKoAhqpzhWBU0oYhBam4qgBpVEbSmi",
    "Ri0xSExqU1CUqoVZyMyn3/95X/7UYY/5nn/4X3/78l+7ZJYZoogqIu6oIrZURRxP2qqjWmIQ1KaSxHZVW4JSxCC0TiQxiFFbo9f9",
    "l2ue+vRf/NX/vPesmXs/4l6sRdB5aRHUKKJIYksRkyKOVQRVIaQGNWojqEoMYlI1iqAtITVJTGpSLUETaUmM2rrt5tv97Xs/67S9",
    "e9dvuO7t33C3fXsPEdROsdRWEm0lMSpiUsSkraUkRkVMiiDz1qTUJKG1UoJSm5Jo6w4LatOvvPyKy//jla99xv7z9vrGB95dZ5HZ",
    "jFZbO0ViEF+bWihiENsFNWkrMQiqjaBqlITONSZFiNhUzKvr9Ym332Rtts+7fvc1Dznwred/iGgrsdA6RhJtLQQ1iS21U2IpJm1J",
    "pK2lGhWhtV0Su9UkaGu3JKgtsdTWdkk872UvP3jFa9902Znn73POt+/XkMwktAY1iVESd64itgvqVNRuLUlMSmlLibjxj29hI659",
    "w5UXX3jBfa+zEEttjZIYtZXE8bSVRFtJUJM4nrS11NZuCS1JLFVFtCVEtLVbEm0lNrU2JdHWKOF5L335wStef/VlZ933DGffbx+t",
    "zNYEtVsERVCRGJQi8TWrQUnsUMQObSVoTaIhtRDUYF4S1tbc+PbPcKSufcNvXnzhgfteR7S1XeKoKKIqqIiltkZJbKkWIWJLtQRp",
    "i2qdUBJtJdGWoI4riVFbp+o5L7784Kvf8DuX3f3Amc6+/93YIIioktDaEuKoGKUWGoI6uYhRjWpSk6CINKoiRk0tFKmF1kIMQolJ",
    "DYpZWJu58W2f1tvWXXv1VRd/5/3vd51Ba4eEloSWhNYdljgq2lpKW22dTBJ1VOtEklhq63iSaGvpOS++/OCrXn/1ZbM9a2b7ZtqK",
    "ag1CSp1UTGoQFEGDGhWxJaJKYlJqh6AialS7BHWMoCZJSAjrh9a1c3/y5tdcfOEF97vOcSRRk5i0dSIxSCy1tUraGrW1lERbSRxP",
    "W0m0lcSJtLVdYhC7Pfcllx985WvedJnMSAixQlCb2pJI7ZQiRlURVWoQiUERS0VMapKWmDTENkUs1SQGRdAiBAmtlnadxp+8+aqL",
    "LzxwwXWOaiuJk2lrKYlT0dYoiVHm87lREm0lMSpitba2BCURx2prtyRW+eRNN93/M5/93H2MalBJ1C5FTFoERSTUJEZVsdAaJaHU",
    "qAhBERQpYqEGRQixpUgRipjUoAhKQu3SKr7jgvu972779n3BUUmcSA1aoyTakohjtTVKoq0ktst8PrdDIqgiRjGpQWuHRFAERQxa",
    "Em3tlsTJtJXEyVSphSSWihgVsdRWEidXxKitJNpK4mtTxKkoYlKDVhJtLQRFiBjVJCZtbYqFiFGRtmrQEiJq0BIilmrQ2iEGERQx",
    "aSuJtnZLYlTElrZGSZyqGrRGSexWFbHUVhJbimgriSJoa7sk2kqiKuLO1FYSqxRBW0m0NUqirYWgSEwqoq3tkiiCIm0t1W4VcSI1",
    "idXaSuLOUMSWIpaKqC1BVYRWE0ERW6qWImrQSmKVmsSpK+LO0VYSoyIoYpUitqtJkLaWithSFbFKEZOaBEXQVhJtJTGqiklFTKoi",
    "jqeIY9VSjSJGtU1LYhQUcayaBDWqiCImNYkitqtJfLWKoCpGsUurBomYFEFNYqe2kjietLVURUxKkRgFRVBE1SgmRYyCtgRFrBCU",
    "IiYlMYjtaqkmoSUxqUlQxKQUCa0ktqtRRVSNIkZtLSRiUhVRtRRRBDVoJbFUoyKoSYyCWqqdgopoS0JLUCQmNYlRUINWEm0lMapj",
    "/V9clfx16mgxNQAAAABJRU5ErkJggg=="
  ].join("");
})(typeof globalThis !== 'undefined' ? globalThis : window);

/* ==================== contracts.js ==================== */
/**
 * DuckChess Universal Browser Extension & iOS Safari Userscript
 * Stage 2 Locked Data & Module Contracts (v2.6.1 — Security Hardened)
 *
 * Compatible with:
 * - iOS / iPadOS Safari ("Userscripts" app, "Stay", "Orion Browser")
 * - Android ("Microsoft Edge", "Lemur Browser", "Firefox", "Kiwi")
 * - Desktop Windows / macOS / Linux ("Chrome", "Edge", "Cốc Cốc", "Brave", "Firefox", "Safari")
 */
(function (root) {
  "use strict";

  const NS = (root.DuckChess = root.DuckChess || {});

  NS.VERSION = "2.8.0";
  NS.STORAGE_KEY = "duckchess_universal_settings_v25";
  NS.AUTH_STORAGE_KEY = "duckchess_ext_auth_v1";
  // Locked immutable production API origin (never overridden from untrusted page globals)
  NS.API_BASE_URL = "https://duckchess.chesstutor.workers.dev";

  NS.BILLING_CONSTANTS = Object.freeze({
    FREE_DAILY_LIMIT: 5,
    CONSUME_MIN_PLY: 4,
    VIP_PRICE_VND: 20000,
    VIP_PRICE_USD_DISPLAY: "$3.99",
    VIP_DURATION_DAYS: 30,
    POLL_INTERVAL_MS: 3000
  });

  /** @enum {string} */
  NS.AccessGateCode = Object.freeze({
    ALLOWED: "ALLOWED",
    AUTH_REQUIRED: "AUTH_REQUIRED",
    DAILY_LIMIT_REACHED: "DAILY_LIMIT_REACHED",
    CHECKING: "CHECKING"
  });

  /** @enum {string} */
  NS.MoveCategory = Object.freeze({
    BOOK: "BOOK",           // 📖 Sách khai cuộc (#FACC15 gold / #A3E635 lime-gold)
    BRILLIANT: "BRILLIANT", // !! Thiên tài (#26C2A3 glowing cyan-teal)
    BEST: "BEST",           // ★ Tốt nhất (#D9FF48 electric lime)
    GOOD: "GOOD",           // ✓ Tốt (#5BCF6A emerald)
    PREMOVE: "PREMOVE"      // ⚡ Premove an toàn (#FF5C55 coral red)
  });

  /** @enum {string} */
  NS.EvalType = Object.freeze({
    CP: "CP",
    MATE: "MATE"
  });

  /** @enum {string} */
  NS.SideMode = Object.freeze({
    MY_TURN: "my_turn",     // Chỉ vẽ mũi tên khi tới lượt phe mình (mặc định chống rối mắt)
    BOTH_TURNS: "both"      // Vẽ mũi tên cho cả 2 lượt (chế độ phân tích / học cờ)
  });

  /** @enum {string} */
  NS.SpeedMode = Object.freeze({
    FAST: "fast",           // ⚡ Nhanh — Phù hợp với Siêu chớp (Bullet)
    NORMAL: "normal",       // ⚖ Bình thường — Tính toán kỹ hơn, phù hợp với Cờ chớp (Blitz)
    SLOW: "slow"            // 🧠 Chậm — Tính toán sâu, phù hợp với Cờ tiêu chuẩn
  });

  NS.DEFAULT_SETTINGS = Object.freeze({
    enabled: true,
    elo: 2600,                    // 800..3200 (3200 = Stockfish Max Strength)
    speedMode: "normal",          // "fast" | "normal" | "slow"
    sideMode: "my_turn",          // "my_turn" | "both"
    whiteOpeningKey: "",          // "" or key from OpeningBook.WHITE_OPENINGS
    blackOpeningKey: "",          // "" or key from OpeningBook.BLACK_OPENINGS
    showArrows: true,
    showEvalBar: true,
    showPremove: true,
    arrowOpacity: 88,             // 25..100 (%)
    multiPv: 3,                   // 1..3 arrows
    lang: "vi",                   // "vi" (default) | "en"
    collapsed: false,
    hudPos: null                  // { xRatio: number, yPx: number } | null
  });

  function clampInt(val, min, max, fallback) {
    const n = Number(val);
    if (!Number.isFinite(n)) return fallback;
    const r = Math.round(n);
    return r < min ? min : r > max ? max : r;
  }

  function sanitizeOpeningKey(raw) {
    if (typeof raw !== "string") return "";
    return raw.replace(/[^a-z0-9_-]/gi, "").slice(0, 40);
  }

  function sanitizeHudPos(raw) {
    if (!raw || typeof raw !== "object") return null;
    if (typeof raw.xRatio === "number" && typeof raw.yPx === "number") {
      if (!Number.isFinite(raw.xRatio) || !Number.isFinite(raw.yPx)) return null;
      return {
        xRatio: Math.min(1, Math.max(0, raw.xRatio)),
        yPx: Math.min(4000, Math.max(0, Math.round(raw.yPx)))
      };
    }
    return null;
  }

  NS.sanitizeSettings = function sanitizeSettings(raw) {
    const src = raw && typeof raw === "object" ? raw : {};
    const speedMode =
      src.speedMode === "fast" || src.speedMode === "slow" || src.speedMode === "normal"
        ? src.speedMode
        : "normal";
    const lang = src.lang === "en" ? "en" : "vi";
    return {
      enabled: src.enabled !== undefined ? Boolean(src.enabled) : true,
      elo: clampInt(src.elo, 800, 3200, 2600),
      speedMode: speedMode,
      sideMode: src.sideMode === "both" ? "both" : "my_turn",
      whiteOpeningKey: sanitizeOpeningKey(src.whiteOpeningKey),
      blackOpeningKey: sanitizeOpeningKey(src.blackOpeningKey),
      showArrows: src.showArrows !== undefined ? Boolean(src.showArrows) : true,
      showEvalBar: src.showEvalBar !== undefined ? Boolean(src.showEvalBar) : true,
      showPremove: src.showPremove !== undefined ? Boolean(src.showPremove) : true,
      arrowOpacity: clampInt(src.arrowOpacity, 25, 100, 88),
      multiPv: clampInt(src.multiPv, 1, 3, 3),
      lang: lang,
      collapsed: Boolean(src.collapsed),
      hudPos: sanitizeHudPos(src.hudPos)
    };
  };

  // Private in-memory fallback vault for unprivileged environments (NEVER touches page localStorage)
  const _memAuthVault = new Map();

  function getExtStorageArea() {
    if (
      typeof chrome !== "undefined" &&
      chrome &&
      chrome.storage &&
      chrome.storage.local &&
      typeof chrome.storage.local.get === "function"
    ) {
      return { kind: "chrome", area: chrome.storage.local };
    }
    if (
      typeof browser !== "undefined" &&
      browser &&
      browser.storage &&
      browser.storage.local &&
      typeof browser.storage.local.get === "function"
    ) {
      return { kind: "browser", area: browser.storage.local };
    }
    return null;
  }

  // Proactively scrub any legacy v2.6.0 auth token from page localStorage
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.removeItem(NS.AUTH_STORAGE_KEY);
    }
  } catch (_) {}

  /**
   * Reads sensitive auth session EXCLUSIVELY from isolated extension/userscript storage
   * (`chrome.storage.local` -> `GM_getValue` / `GM.getValue` -> private memory vault).
   * NEVER reads from `window.localStorage` of `chess.com` / `lichess.org`.
   */
  NS.readIsolatedAuthString = async function readIsolatedAuthString(key) {
    const extStore = getExtStorageArea();
    if (extStore) {
      try {
        if (extStore.kind === "browser") {
          const obj = await extStore.area.get(key);
          const v = obj && obj[key];
          return v ? (typeof v === "string" ? v : JSON.stringify(v)) : null;
        }
        const val = await new Promise((resolve) => {
          try {
            extStore.area.get([key], (items) => {
              resolve(items && items[key] ? items[key] : null);
            });
          } catch (_) {
            resolve(null);
          }
        });
        return val ? (typeof val === "string" ? val : JSON.stringify(val)) : null;
      } catch (_) {}
    }

    try {
      if (typeof GM_getValue === "function") {
        const gmVal = GM_getValue(key, null);
        if (gmVal) return typeof gmVal === "string" ? gmVal : JSON.stringify(gmVal);
        return null;
      }
      if (typeof GM !== "undefined" && GM && typeof GM.getValue === "function") {
        const gmAsync = await GM.getValue(key, null);
        if (gmAsync) return typeof gmAsync === "string" ? gmAsync : JSON.stringify(gmAsync);
        return null;
      }
    } catch (_) {}

    return _memAuthVault.has(key) ? _memAuthVault.get(key) : null;
  };

  /**
   * Writes sensitive auth session EXCLUSIVELY to isolated extension/userscript storage.
   * NEVER writes to `window.localStorage` of `chess.com` / `lichess.org`.
   */
  NS.writeIsolatedAuthString = async function writeIsolatedAuthString(key, value) {
    const str = value === null || value === undefined ? "" : String(value);

    // Ensure page localStorage never holds any auth key
    try {
      if (typeof localStorage !== "undefined") {
        localStorage.removeItem(key);
      }
    } catch (_) {}

    const extStore = getExtStorageArea();
    if (extStore) {
      try {
        if (extStore.kind === "browser") {
          if (!str) await extStore.area.remove(key);
          else await extStore.area.set({ [key]: str });
          return;
        }
        await new Promise((resolve) => {
          try {
            if (!str) extStore.area.remove([key], () => resolve());
            else extStore.area.set({ [key]: str }, () => resolve());
          } catch (_) {
            resolve();
          }
        });
        return;
      } catch (_) {}
    }

    try {
      if (typeof GM_setValue === "function") {
        GM_setValue(key, str);
        return;
      }
      if (typeof GM !== "undefined" && GM && typeof GM.setValue === "function") {
        await GM.setValue(key, str);
        return;
      }
    } catch (_) {}

    if (!str) _memAuthVault.delete(key);
    else _memAuthVault.set(key, str);
  };

  // Non-sensitive UI settings (ELO, arrow opacity, selected opening)
  NS.readPersistedString = function readPersistedString(key) {
    if (key === NS.AUTH_STORAGE_KEY) return null;
    try {
      if (typeof GM_getValue === "function") {
        const gmVal = GM_getValue(key, null);
        if (gmVal) return typeof gmVal === "string" ? gmVal : JSON.stringify(gmVal);
      }
    } catch (_) {}
    try {
      if (typeof localStorage !== "undefined") {
        return localStorage.getItem(key);
      }
    } catch (_) {}
    return null;
  };

  NS.writePersistedString = function writePersistedString(key, value) {
    if (key === NS.AUTH_STORAGE_KEY) return;
    const str = value === null || value === undefined ? "" : String(value);
    try {
      if (typeof GM_setValue === "function") {
        GM_setValue(key, str);
      }
    } catch (_) {}
    try {
      if (typeof localStorage !== "undefined") {
        if (!str) localStorage.removeItem(key);
        else localStorage.setItem(key, str);
      }
    } catch (_) {}
  };

  NS.loadSettings = function loadSettings() {
    try {
      const raw = NS.readPersistedString(NS.STORAGE_KEY);
      if (!raw) return NS.sanitizeSettings(NS.DEFAULT_SETTINGS);
      const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
      return NS.sanitizeSettings(parsed);
    } catch (_) {
      return NS.sanitizeSettings(NS.DEFAULT_SETTINGS);
    }
  };

  NS.saveSettings = function saveSettings(nextSettings) {
    const clean = NS.sanitizeSettings(Object.assign({}, NS.DEFAULT_SETTINGS, nextSettings || {}));
    NS.writePersistedString(NS.STORAGE_KEY, JSON.stringify(clean));
    return clean;
  };
})(typeof globalThis !== "undefined" ? globalThis : window);

/* ==================== i18n.js ==================== */
/**
 * DuckChess Universal Browser Extension & iOS Safari Userscript
 * Stage 2 Locked Bilingual i18n Dictionary & Language Resolver (`vi` / `en`, v2.8.0)
 *
 * Behavior:
 * - Defaults to Vietnamese (`"vi"`) across all browsers and OS locales (`"auto"` / unset -> `"vi"`).
 * - Users can still toggle `VI | EN` in 1 click (`langSetting === "en"` -> `"en"`).
 */
(function (root) {
  "use strict";

  const NS = (root.DuckChess = root.DuckChess || {});

  NS.detectBrowserLang = function detectBrowserLang() {
    return "vi";
  };

  NS.resolveLang = function resolveLang(langSetting) {
    return langSetting === "en" ? "en" : "vi";
  };

  const DICT = {
    vi: {
      sideWhite: "Trắng",
      sideBlack: "Đen",
      toggleArrowsShow: "Hiện mũi tên gợi ý (Alt+A)",
      toggleArrowsHide: "Ẩn mũi tên gợi ý (Alt+A)",
      resyncTitle: "Đồng bộ lại bàn cờ (Alt+R)",
      settingsTitle: "Mở/đóng bảng cài đặt",
      collapseTitle: "Thu gọn thành bong bóng (Alt+H)",
      langSwitchTitle: "Chuyển ngôn ngữ Giao diện (VI / EN)",

      statusSyncingSession: "Đang đồng bộ phiên...",
      statusSyncingAccount: "Đang đồng bộ tài khoản DuckChess...",
      statusAuthRequired: "Đăng nhập để mở gợi ý",
      statusAuthSub: "Hỗ trợ Đăng nhập Google & Tài khoản DuckChess",
      statusLimitReached: "Đã hết lượt miễn phí hôm nay",
      statusLimitSub: "Tự động hồi lượt lúc 00:00 · Hoặc mở khóa VIP không giới hạn",
      statusPausedArrows: "Đã tạm ẩn mũi tên (Alt+A để bật lại)",
      statusWaitingBoard: "Đang tìm bàn cờ...",
      statusOpenBoardHint: "Mở ván cờ trên Chess.com hoặc Lichess",
      statusReviewMode: "Đang xem lại nước cũ · Tạm ẩn mũi tên",
      statusWaitingOpponent: "Chờ đối thủ đi...",
      statusCalculating: "Đang tính nước tối ưu...",
      statusAnalyzing: "Đang phân tích bàn cờ...",
      statusEngineBooting: "Đang khởi động Stockfish...",
      statusReady: "Đang theo dõi bàn cờ",
      statusEloMax: "ELO Tối đa",
      statusAutoSync: "Tự động đồng bộ",

      authCardTitle: "Đăng nhập để bật gợi ý nước đi",
      authCardDesc: "Đồng bộ nhanh bằng Google (1 chạm) hoặc tài khoản DuckChess của bạn.",
      authGoogleBtn: "Đăng nhập Google / DuckChess",
      authTokenToggle: "Safari chặn cửa sổ? Nhập mã đăng nhập",
      authTokenPlaceholder: "Dán mã phiên đăng nhập 64 ký tự...",
      authTokenApply: "Áp dụng",

      quotaVipBadge: "VIP Không giới hạn · Còn {days} ngày",
      quotaVipUpgradeMore: "Gia hạn",
      quotaFreeLeft: "Miễn phí hôm nay: Còn {left}/{limit} ván",
      quotaFreeExhausted: "Hết {limit}/{limit} ván miễn phí hôm nay (hồi 00:00)",
      quotaUnlockVipBtn: "Mở khóa VIP",

      payVipTitleLimit: "Đã hết {limit}/{limit} ván miễn phí hôm nay",
      payVipTitleNormal: "Mở khóa DuckChess VIP Không giới hạn",
      payVipDescVn: "Hồi lại {limit} ván lúc 00:00 giờ VN — hoặc quét VietQR 20.000đ chơi không giới hạn suốt 30 ngày!",
      payVipDescIntl: "Hồi lại {limit} ván lúc 00:00 giờ VN — hoặc mở khóa VIP Không giới hạn 30 ngày qua Apple Pay / Thẻ Quốc tế ($3.99/tháng)!",
      payMethodTabVn: "VietQR (20.000đ)",
      payMethodTabIntl: "Apple Pay / Thẻ ($3.99)",
      payRowAmount: "Số tiền:",
      payAmountVn: "20.000đ / 30 ngày",
      payRowAccount: "Tài khoản:",
      payRowMemo: "Nội dung CK:",
      payCopyBtn: "Sao chép",
      payCopiedBtn: "Đã chép!",
      payAutoWaitVn: "Đang chờ nhận tiền tự động (mở khóa ngay trên bàn cờ)...",
      payCheckNowVn: "↻ Đã chuyển khoản? Kiểm tra ngay",
      payCheckingBtn: "Đang kiểm tra...",
      payLaterBtn: "Để sau",
      payUnconfiguredVn: "Chủ sở hữu đang cập nhật tài khoản VietQR. Vui lòng thử lại sau ít phút.",
      payIntlBadges: "Apple Pay · Google Pay · Visa / Mastercard",
      payIntlPriceLine: "$3.99 / tháng · Mở khóa tức thì trên mọi thiết bị",
      payIntlPerks: "Không giới hạn số ván · Stockfish 19 NNUE tối đa · 47 Khai cuộc · Tự động kích hoạt ngay sau khi thanh toán",
      payIntlCheckoutBtn: "Thanh toán $3.99 — Apple Pay / Thẻ",
      payIntlOpeningBtn: "Đang mở trang thanh toán...",
      payIntlWaitHint: "Sau khi thanh toán xong, bàn cờ này sẽ tự động mở khóa VIP trong vài giây!",
      payIntlCheckBtn: "↻ Đã thanh toán? Kiểm tra VIP ngay",
      payRedeemLabel: "🎁 Có mã kích hoạt?",
      payRedeemPlaceholder: "Nhập mã (VD: DC1H-XXXX-XXXX)",
      payRedeemBtn: "Kích hoạt",
      payRedeemBusy: "Đang xử lý...",
      payRedeemEmpty: "Vui lòng nhập mã kích hoạt.",
      payRedeemErr: "Mã kích hoạt không hợp lệ hoặc đã dùng.",

      groupEngine: "Cấu hình Engine",
      speedLabel: "Tốc độ đi cờ",
      speedFast: "Nhanh",
      speedNormal: "Bình thường",
      speedSlow: "Chậm",
      speedFastHint: "Phù hợp với Siêu chớp",
      speedNormalHint: "Phù hợp với Cờ chớp",
      speedSlowHint: "Phù hợp với Cờ tiêu chuẩn",
      speedFastTip: "Nhanh (~70ms · độ sâu 9) — Phản hồi tức thì, phù hợp với Siêu chớp (Bullet)",
      speedNormalTip: "Bình thường (~280ms · độ sâu 13) — Tính toán kỹ hơn, phù hợp với Cờ chớp (Blitz)",
      speedSlowTip: "Chậm (~900ms · độ sâu 17) — Tính toán sâu chuẩn Đại kiện tướng, phù hợp với Cờ tiêu chuẩn",

      eloTitle: "Sức mạnh Engine (ELO)",
      eloMaxVal: "3200 · Tối đa",
      sideModeLabel: "Chế độ gợi ý",
      sideModeMine: "Theo phe mình",
      sideModeBoth: "Cả 2 bên",

      groupOpening: "Tủ sách Khai cuộc",
      openingSearchPlaceholder: "Tìm khai cuộc: London, Alien, Sicilian...",
      openingAutoDefault: "Mặc định (Tự do / Theo Engine)",

      groupDisplay: "Hiển thị trên bàn cờ",
      chipArrows: "Mũi tên",
      chipEval: "Thanh Eval",
      chipPremove: "Gợi ý Premove",
      opacityLabel: "Độ đậm mũi tên",

      acctGuestName: "Chưa đăng nhập",
      acctGuestSub: "Đăng nhập để mở khóa gợi ý trên bàn cờ",
      acctSignInBtn: "Đăng nhập",
      acctSignOutBtn: "Đăng xuất",
      acctVipSub: "VIP hiệu lực còn {days} ngày",
      acctFreeSub: "Còn {left}/{limit} ván miễn phí hôm nay",
      shortcutsFooter: "Alt+A: Ẩn mũi tên · Alt+H: Thu gọn · Alt+R: Đồng bộ",

      catBook: "Khai cuộc",
      catBrilliant: "Thiên tài !!",
      catBest: "Tốt nhất",
      catGood: "Nước tốt",
      catPremove: "Premove",

      pieceK: "Vua",
      pieceQ: "Hậu",
      pieceR: "Xe",
      pieceB: "Tượng",
      pieceN: "Mã",
      pieceP: "Tốt",
      castleKing: "Nhập thành ngắn (O-O)",
      castleQueen: "Nhập thành dài (O-O-O)"
    },

    en: {
      sideWhite: "White",
      sideBlack: "Black",
      toggleArrowsShow: "Show move arrows (Alt+A)",
      toggleArrowsHide: "Hide move arrows (Alt+A)",
      resyncTitle: "Resync board (Alt+R)",
      settingsTitle: "Toggle settings panel",
      collapseTitle: "Minimize to floating badge (Alt+H)",
      langSwitchTitle: "Switch UI Language (EN / VI)",

      statusSyncingSession: "Syncing session...",
      statusSyncingAccount: "Syncing your DuckChess account...",
      statusAuthRequired: "Sign in to unlock hints",
      statusAuthSub: "1-click Google Sign-In & DuckChess Account",
      statusLimitReached: "Daily free limit reached",
      statusLimitSub: "Resets daily · Or unlock unlimited VIP access",
      statusPausedArrows: "Arrows paused (press Alt+A to resume)",
      statusWaitingBoard: "Waiting for chessboard...",
      statusOpenBoardHint: "Open a game on Chess.com or Lichess",
      statusReviewMode: "Reviewing past move · Arrows paused",
      statusWaitingOpponent: "Waiting for opponent...",
      statusCalculating: "Calculating best move...",
      statusAnalyzing: "Analyzing position...",
      statusEngineBooting: "Booting Stockfish NNUE...",
      statusReady: "Live board connected",
      statusEloMax: "Max ELO",
      statusAutoSync: "Auto-sync active",

      authCardTitle: "Sign in to activate AI move trainer",
      authCardDesc: "Connect in 1 click with Google or your DuckChess account (5 free games every day).",
      authGoogleBtn: "Continue with Google / DuckChess",
      authTokenToggle: "Safari popup blocked? Paste login code",
      authTokenPlaceholder: "Paste 64-character session code...",
      authTokenApply: "Connect",

      quotaVipBadge: "VIP Unlimited · {days}d left",
      quotaVipUpgradeMore: "Manage",
      quotaFreeLeft: "Free today: {left}/{limit} games left",
      quotaFreeExhausted: "{limit}/{limit} free games used today",
      quotaUnlockVipBtn: "Unlock VIP",

      payVipTitleLimit: "You've used {limit}/{limit} free games today",
      payVipTitleNormal: "Unlock DuckChess VIP Unlimited",
      payVipDescVn: "Free games reset daily — or scan VietQR (20,000 VND) for 30 days of unlimited access!",
      payVipDescIntl: "Play & train unlimited games every day across iOS Safari, PC, Mac & Android — instant activation!",
      payMethodTabVn: "VN Banking (VietQR)",
      payMethodTabIntl: "Apple Pay / Card ($3.99)",
      payRowAmount: "Price:",
      payAmountVn: "20,000 VND / 30 days",
      payRowAccount: "Account:",
      payRowMemo: "Transfer Memo:",
      payCopyBtn: "Copy",
      payCopiedBtn: "Copied!",
      payAutoWaitVn: "Waiting for automatic bank confirmation...",
      payCheckNowVn: "↻ Paid? Check VIP status now",
      payCheckingBtn: "Checking...",
      payLaterBtn: "Maybe later",
      payUnconfiguredVn: "VietQR payment is being updated. Please use Card / Apple Pay or try again shortly.",
      payIntlBadges: "Apple Pay · Google Pay · Visa / Mastercard",
      payIntlPriceLine: "$3.99 / month · Cancel anytime",
      payIntlPerks: "Unlimited daily games · Full Stockfish 19 NNUE 3200 ELO · 47 Opening Repertoires · Instant unlock on all devices",
      payIntlCheckoutBtn: "Unlock VIP — $3.99 / month",
      payIntlOpeningBtn: "Opening secure checkout...",
      payIntlWaitHint: "Complete Apple Pay / Card checkout in the popup — VIP unlocks here automatically within seconds!",
      payIntlCheckBtn: "↻ Completed payment? Verify VIP now",
      payRedeemLabel: "🎁 Have an activation code?",
      payRedeemPlaceholder: "Enter code (e.g. DC1H-XXXX-XXXX)",
      payRedeemBtn: "Redeem",
      payRedeemBusy: "Activating...",
      payRedeemEmpty: "Please enter an activation code.",
      payRedeemErr: "Invalid or already used activation code.",

      groupEngine: "Engine Configuration",
      speedLabel: "Move Speed",
      speedFast: "Fast",
      speedNormal: "Balanced",
      speedSlow: "Deep",
      speedFastHint: "Best for Bullet",
      speedNormalHint: "Best for Blitz",
      speedSlowHint: "Best for Rapid / Classical",
      speedFastTip: "Fast (~70ms · depth 9) — Instant response, ideal for Bullet & Hyperbullet",
      speedNormalTip: "Balanced (~280ms · depth 13) — Strong tactical accuracy, ideal for Blitz",
      speedSlowTip: "Deep (~900ms · depth 17) — Grandmaster-depth calculation, ideal for Rapid & Classical",

      eloTitle: "Engine Strength (ELO)",
      eloMaxVal: "3200 · Max",
      sideModeLabel: "Hint Mode",
      sideModeMine: "My Turn",
      sideModeBoth: "Both Sides",

      groupOpening: "Opening Repertoire",
      openingSearchPlaceholder: "Search openings: London, Alien, Sicilian...",
      openingAutoDefault: "Default (Free Play / Engine Best)",

      groupDisplay: "Board Overlays",
      chipArrows: "Arrows",
      chipEval: "Eval Bar",
      chipPremove: "Premove Hint",
      opacityLabel: "Arrow Opacity",

      acctGuestName: "Not signed in",
      acctGuestSub: "Sign in to enable live board hints",
      acctSignInBtn: "Sign in",
      acctSignOutBtn: "Sign out",
      acctVipSub: "VIP active · {days} days remaining",
      acctFreeSub: "{left}/{limit} free games left today",
      shortcutsFooter: "Alt+A: Arrows · Alt+H: Minimize · Alt+R: Resync",

      catBook: "Book Move",
      catBrilliant: "Brilliant !!",
      catBest: "Best Move",
      catGood: "Good Move",
      catPremove: "Premove",

      pieceK: "King",
      pieceQ: "Queen",
      pieceR: "Rook",
      pieceB: "Bishop",
      pieceN: "Knight",
      pieceP: "Pawn",
      castleKing: "Castle Kingside (O-O)",
      castleQueen: "Castle Queenside (O-O-O)"
    }
  };

  NS.I18N = DICT;

  NS.t = function translate(key, langOrSetting, vars) {
    const lang = NS.resolveLang(langOrSetting);
    const table = DICT[lang] || DICT.vi;
    let str = table[key] !== undefined ? table[key] : (DICT.vi[key] !== undefined ? DICT.vi[key] : key);
    if (vars && typeof vars === "object") {
      for (const k of Object.keys(vars)) {
        str = str.split("{" + k + "}").join(String(vars[k]));
      }
    }
    return str;
  };
})(typeof globalThis !== "undefined" ? globalThis : window);

/* ==================== chess-core.js ==================== */
/**
 * DuckChess Universal Browser Extension & iOS Safari Userscript
 * Core Chess Rules, Legal Move Generator, SAN/Figurine/Vietnamese Parser & GameStateSynchronizer
 *
 * Square indexing: sq = rank * 8 + file (a1 = 0, b1 = 1, ..., h1 = 7, ..., a8 = 56, ..., h8 = 63).
 */
(function (root) {
  "use strict";

  const NS = (root.DuckChess = root.DuckChess || {});

  const STARTING_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
  const STARTING_BOARD_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR";

  const CASTLE_WK = 1;
  const CASTLE_WQ = 2;
  const CASTLE_BK = 4;
  const CASTLE_BQ = 8;

  const MAX_FEN_LENGTH = 160;
  const MAX_HALFMOVE_CLOCK = 1000;
  const MAX_FULLMOVE_NUMBER = 10000;

  const KNIGHT_DELTAS = [
    [-2, -1], [-2, 1],
    [-1, -2], [-1, 2],
    [1, -2], [1, 2],
    [2, -1], [2, 1]
  ];

  const ORTHO_DIRS = [
    [-1, 0], [1, 0], [0, -1], [0, 1]
  ];

  const DIAG_DIRS = [
    [-1, -1], [-1, 1], [1, -1], [1, 1]
  ];

  const PROMO_CHARS = ["q", "r", "b", "n"];

  const VN_PIECE_NAMES = {
    n: "Mã",
    b: "Tượng",
    r: "Xe",
    q: "Hậu",
    k: "Vua",
    p: "Tốt"
  };

  const SAN_PIECE_MAP = {
    N: "n",
    B: "b",
    R: "r",
    Q: "q",
    K: "k",
    M: "n", // Mã
    T: "b", // Tượng
    X: "r", // Xe
    H: "q", // Hậu
    V: "k"  // Vua
  };

  function isUpperPiece(ch) {
    return ch >= "A" && ch <= "Z";
  }

  function isLowerPiece(ch) {
    return ch >= "a" && ch <= "z";
  }

  function squareName(sq) {
    if (typeof sq !== "number" || sq < 0 || sq > 63) return "-";
    const file = String.fromCharCode(97 + (sq & 7));
    const rank = String.fromCharCode(49 + (sq >> 3));
    return file + rank;
  }

  function parseSquare(name) {
    if (typeof name !== "string") return -1;
    const s = name.trim().toLowerCase();
    if (s.length !== 2) return -1;
    const f = s.charCodeAt(0) - 97;
    const r = s.charCodeAt(1) - 49;
    if (f < 0 || f > 7 || r < 0 || r > 7) return -1;
    return (r << 3) + f;
  }

  function parseBoardPlacement(placement) {
    if (typeof placement !== "string") return null;
    const ranks = placement.trim().split("/");
    if (ranks.length !== 8) return null;
    const board = new Array(64).fill(".");
    for (let rIdx = 0; rIdx < 8; rIdx++) {
      const rank = 7 - rIdx;
      const row = ranks[rIdx];
      let file = 0;
      for (let i = 0; i < row.length; i++) {
        const ch = row[i];
        if (ch >= "1" && ch <= "8") {
          file += ch.charCodeAt(0) - 48;
        } else if ("PNBRQKpnbrqk".indexOf(ch) !== -1) {
          if (file >= 8) return null;
          board[(rank << 3) + file] = ch;
          file++;
        } else {
          return null;
        }
      }
      if (file !== 8) return null;
    }
    return board;
  }

  function inferHomeCastlingMask(boardInput) {
    let board = boardInput;
    if (typeof boardInput === "string") {
      board = parseBoardPlacement(boardInput.split(/\s+/)[0]);
    } else if (boardInput && Array.isArray(boardInput._board)) {
      board = boardInput._board;
    }
    if (!Array.isArray(board) || board.length < 64) return 0;
    let mask = 0;
    if (board[4] === "K") {
      if (board[7] === "R") mask |= CASTLE_WK;
      if (board[0] === "R") mask |= CASTLE_WQ;
    }
    if (board[60] === "k") {
      if (board[63] === "r") mask |= CASTLE_BK;
      if (board[56] === "r") mask |= CASTLE_BQ;
    }
    return mask;
  }

  function formatCastlingMask(mask) {
    if (!mask) return "-";
    let out = "";
    if (mask & CASTLE_WK) out += "K";
    if (mask & CASTLE_WQ) out += "Q";
    if (mask & CASTLE_BK) out += "k";
    if (mask & CASTLE_BQ) out += "q";
    return out || "-";
  }

  function inferHomeCastlingFen(boardArray) {
    return formatCastlingMask(inferHomeCastlingMask(boardArray));
  }

  function isRayClear(board, from, to) {
    if (!board) return true;
    const srcFile = from & 7;
    const srcRank = from >> 3;
    const dstFile = to & 7;
    const dstRank = to >> 3;
    const stepFile = Math.max(-1, Math.min(1, dstFile - srcFile));
    const stepRank = Math.max(-1, Math.min(1, dstRank - srcRank));
    let r = srcRank + stepRank;
    let f = srcFile + stepFile;
    while (r !== dstRank || f !== dstFile) {
      if (board[(r << 3) + f] !== ".") return false;
      r += stepRank;
      f += stepFile;
    }
    return true;
  }

  function checkMoveGeometry(src, dst, movedPiece, board) {
    if (!movedPiece || movedPiece === "." || src < 0 || src > 63 || dst < 0 || dst > 63 || src === dst) {
      return false;
    }
    const srcFile = src & 7;
    const srcRank = src >> 3;
    const dstFile = dst & 7;
    const dstRank = dst >> 3;
    const fileDelta = Math.abs(dstFile - srcFile);
    const rankDelta = dstRank - srcRank;
    const absRankDelta = Math.abs(rankDelta);
    const isWhite = isUpperPiece(movedPiece);
    const kind = movedPiece.toLowerCase();

    switch (kind) {
      case "p": {
        if (srcRank === 0 || srcRank === 7) return false;
        const dir = isWhite ? 1 : -1;
        const startRank = isWhite ? 1 : 6;
        if (rankDelta === dir && fileDelta <= 1) return true;
        if (srcRank === startRank && rankDelta === 2 * dir && fileDelta === 0) {
          return isRayClear(board, src, dst);
        }
        return false;
      }
      case "n":
        return (fileDelta === 1 && absRankDelta === 2) || (fileDelta === 2 && absRankDelta === 1);
      case "b":
        return fileDelta === absRankDelta && fileDelta > 0 && isRayClear(board, src, dst);
      case "r":
        return ((fileDelta === 0) !== (absRankDelta === 0)) && isRayClear(board, src, dst);
      case "q":
        return (
          ((fileDelta === absRankDelta && fileDelta > 0) || ((fileDelta === 0) !== (absRankDelta === 0))) &&
          isRayClear(board, src, dst)
        );
      case "k": {
        if (Math.max(fileDelta, absRankDelta) === 1) return true;
        if (isWhite) {
          if ((src === 4 && dst === 6) || (src === 4 && dst === 7) || (src === 7 && dst === 4)) {
            return (
              !board ||
              (board[6] === "K" && board[5] === "R" && board[4] === ".") ||
              (board[4] === "K" && board[5] === "." && board[6] === "." && board[7] === "R")
            );
          }
          if ((src === 4 && dst === 2) || (src === 4 && dst === 0) || (src === 0 && dst === 4)) {
            return (
              !board ||
              (board[2] === "K" && board[3] === "R" && board[4] === ".") ||
              (board[4] === "K" && board[3] === "." && board[2] === "." && board[1] === "." && board[0] === "R")
            );
          }
          return false;
        } else {
          if ((src === 60 && dst === 62) || (src === 60 && dst === 63) || (src === 63 && dst === 60)) {
            return (
              !board ||
              (board[62] === "k" && board[61] === "r" && board[60] === ".") ||
              (board[60] === "k" && board[61] === "." && board[62] === "." && board[63] === "r")
            );
          }
          if ((src === 60 && dst === 58) || (src === 60 && dst === 56) || (src === 56 && dst === 60)) {
            return (
              !board ||
              (board[58] === "k" && board[59] === "r" && board[60] === ".") ||
              (board[60] === "k" && board[59] === "." && board[58] === "." && board[57] === "." && board[56] === "r")
            );
          }
          return false;
        }
      }
      default:
        return false;
    }
  }

  class ChessMove {
    constructor(from, to, promotion) {
      this.from = from | 0;
      this.to = to | 0;
      this.promotion = promotion ? String(promotion).toLowerCase() : "";
      Object.freeze(this);
    }

    uci() {
      const base = squareName(this.from) + squareName(this.to);
      return this.promotion ? base + this.promotion : base;
    }

    equals(other) {
      return Boolean(
        other &&
        this.from === other.from &&
        this.to === other.to &&
        (this.promotion || "") === (other.promotion || "")
      );
    }

    toString() {
      return this.uci();
    }
  }

  class ChessPosition {
    constructor(rawBoard, whiteToMove, castlingMask, epSquare, halfmoveClock, fullmoveNumber) {
      this._board = rawBoard;
      this.whiteToMove = Boolean(whiteToMove);
      this.castlingMask = castlingMask | 0;
      this.epSquare = typeof epSquare === "number" ? epSquare | 0 : -1;
      this.halfmoveClock = Math.max(0, Math.min(MAX_HALFMOVE_CLOCK, halfmoveClock | 0));
      this.fullmoveNumber = Math.max(1, Math.min(MAX_FULLMOVE_NUMBER, fullmoveNumber | 0 || 1));
      this._boardFenCache = null;
      this._legalMovesCache = null;
    }

    get board() {
      return this._board.slice();
    }

    copy() {
      return new ChessPosition(
        this._board.slice(),
        this.whiteToMove,
        this.castlingMask,
        this.epSquare,
        this.halfmoveClock,
        this.fullmoveNumber
      );
    }

    withTurn(newWhiteToMove) {
      const target = Boolean(newWhiteToMove);
      if (target === this.whiteToMove) return this;
      return new ChessPosition(
        this._board.slice(),
        target,
        this.castlingMask,
        -1,
        this.halfmoveClock,
        this.fullmoveNumber
      );
    }

    withInferredHomeCastlingRights() {
      const inferred = this.castlingMask | inferHomeCastlingMask(this._board);
      if (inferred === this.castlingMask) return this;
      return new ChessPosition(
        this._board.slice(),
        this.whiteToMove,
        inferred,
        this.epSquare,
        this.halfmoveClock,
        this.fullmoveNumber
      );
    }

    boardFen() {
      if (this._boardFenCache !== null) return this._boardFenCache;
      let out = "";
      for (let rank = 7; rank >= 0; rank--) {
        let empty = 0;
        const rowBase = rank << 3;
        for (let file = 0; file < 8; file++) {
          const ch = this._board[rowBase + file];
          if (ch === ".") {
            empty++;
          } else {
            if (empty > 0) {
              out += empty;
              empty = 0;
            }
            out += ch;
          }
        }
        if (empty > 0) out += empty;
        if (rank > 0) out += "/";
      }
      this._boardFenCache = out;
      return out;
    }

    toFen() {
      const turn = this.whiteToMove ? "w" : "b";
      const castle = formatCastlingMask(this.castlingMask);
      const ep = this.epSquare >= 0 && this.epSquare <= 63 ? squareName(this.epSquare) : "-";
      return `${this.boardFen()} ${turn} ${castle} ${ep} ${this.halfmoveClock} ${this.fullmoveNumber}`;
    }

    posKey() {
      return `${this.boardFen()}|${this.whiteToMove ? "w" : "b"}`;
    }

    pieceAt(sq) {
      if (sq < 0 || sq > 63) return ".";
      return this._board[sq];
    }

    kingSquare(isWhite) {
      const white = isWhite === undefined ? this.whiteToMove : Boolean(isWhite);
      const target = white ? "K" : "k";
      for (let sq = 0; sq < 64; sq++) {
        if (this._board[sq] === target) return sq;
      }
      return -1;
    }

    occupiedCount() {
      let count = 0;
      for (let sq = 0; sq < 64; sq++) {
        if (this._board[sq] !== ".") count++;
      }
      return count;
    }

    whiteCount() {
      let count = 0;
      for (let sq = 0; sq < 64; sq++) {
        const ch = this._board[sq];
        if (ch !== "." && isUpperPiece(ch)) count++;
      }
      return count;
    }

    blackCount() {
      let count = 0;
      for (let sq = 0; sq < 64; sq++) {
        const ch = this._board[sq];
        if (ch !== "." && isLowerPiece(ch)) count++;
      }
      return count;
    }

    isAttackedBy(sq, byWhite) {
      if (sq < 0 || sq > 63) return false;
      const attackerWhite = Boolean(byWhite);
      const targetRank = sq >> 3;
      const targetFile = sq & 7;
      const b = this._board;

      // Pawn attacks
      const enemyPawn = attackerWhite ? "P" : "p";
      const pawnSourceRank = attackerWhite ? targetRank - 1 : targetRank + 1;
      if (pawnSourceRank >= 0 && pawnSourceRank <= 7) {
        const rowBase = pawnSourceRank << 3;
        if (targetFile - 1 >= 0 && b[rowBase + targetFile - 1] === enemyPawn) return true;
        if (targetFile + 1 < 8 && b[rowBase + targetFile + 1] === enemyPawn) return true;
      }

      // Knight attacks
      const enemyKnight = attackerWhite ? "N" : "n";
      for (let i = 0; i < 8; i++) {
        const d = KNIGHT_DELTAS[i];
        const nr = targetRank + d[0];
        const nf = targetFile + d[1];
        if (nr >= 0 && nr <= 7 && nf >= 0 && nf <= 7 && b[(nr << 3) + nf] === enemyKnight) {
          return true;
        }
      }

      // King attacks
      const enemyKing = attackerWhite ? "K" : "k";
      for (let dr = -1; dr <= 1; dr++) {
        const nr = targetRank + dr;
        if (nr < 0 || nr > 7) continue;
        for (let df = -1; df <= 1; df++) {
          if (dr === 0 && df === 0) continue;
          const nf = targetFile + df;
          if (nf >= 0 && nf <= 7 && b[(nr << 3) + nf] === enemyKing) return true;
        }
      }

      // Rook / Queen orthogonal rays
      const enemyRook = attackerWhite ? "R" : "r";
      const enemyQueen = attackerWhite ? "Q" : "q";
      for (let i = 0; i < 4; i++) {
        const dir = ORTHO_DIRS[i];
        let nr = targetRank + dir[0];
        let nf = targetFile + dir[1];
        while (nr >= 0 && nr <= 7 && nf >= 0 && nf <= 7) {
          const ch = b[(nr << 3) + nf];
          if (ch !== ".") {
            if (ch === enemyRook || ch === enemyQueen) return true;
            break;
          }
          nr += dir[0];
          nf += dir[1];
        }
      }

      // Bishop / Queen diagonal rays
      const enemyBishop = attackerWhite ? "B" : "b";
      for (let i = 0; i < 4; i++) {
        const dir = DIAG_DIRS[i];
        let nr = targetRank + dir[0];
        let nf = targetFile + dir[1];
        while (nr >= 0 && nr <= 7 && nf >= 0 && nf <= 7) {
          const ch = b[(nr << 3) + nf];
          if (ch !== ".") {
            if (ch === enemyBishop || ch === enemyQueen) return true;
            break;
          }
          nr += dir[0];
          nf += dir[1];
        }
      }

      return false;
    }

    isInCheck(isWhite) {
      const white = isWhite === undefined ? this.whiteToMove : Boolean(isWhite);
      const kSq = this.kingSquare(white);
      return kSq >= 0 && this.isAttackedBy(kSq, !white);
    }

    isValid() {
      let wk = 0;
      let bk = 0;
      let wkSq = -1;
      let bkSq = -1;
      for (let sq = 0; sq < 64; sq++) {
        const ch = this._board[sq];
        if (ch === "K") {
          wk++;
          wkSq = sq;
        } else if (ch === "k") {
          bk++;
          bkSq = sq;
        } else if (ch === "P" || ch === "p") {
          const rank = sq >> 3;
          if (rank === 0 || rank === 7) return false;
        }
      }
      if (wk !== 1 || bk !== 1) return false;
      const kingDist = Math.max(
        Math.abs((wkSq >> 3) - (bkSq >> 3)),
        Math.abs((wkSq & 7) - (bkSq & 7))
      );
      if (kingDist < 2) return false;
      if (this.isInCheck(!this.whiteToMove)) return false;
      return true;
    }

    _getLegalMovesInternal() {
      if (this._legalMovesCache !== null) return this._legalMovesCache;

      const pseudo = [];
      const b = this._board;
      const sideWhite = this.whiteToMove;

      for (let sq = 0; sq < 64; sq++) {
        const ch = b[sq];
        if (ch === ".") continue;
        const isW = isUpperPiece(ch);
        if (isW !== sideWhite) continue;

        const rank = sq >> 3;
        const file = sq & 7;
        const kind = ch.toLowerCase();

        if (kind === "p") {
          const dir = isW ? 1 : -1;
          const startRank = isW ? 1 : 6;
          const promoRank = isW ? 7 : 0;
          const r1 = rank + dir;
          if (r1 >= 0 && r1 <= 7) {
            const fSq = (r1 << 3) + file;
            if (b[fSq] === ".") {
              if (r1 === promoRank) {
                for (let p = 0; p < 4; p++) pseudo.push(new ChessMove(sq, fSq, PROMO_CHARS[p]));
              } else {
                pseudo.push(new ChessMove(sq, fSq, ""));
                if (rank === startRank) {
                  const r2 = rank + 2 * dir;
                  const fSq2 = (r2 << 3) + file;
                  if (b[fSq2] === ".") {
                    pseudo.push(new ChessMove(sq, fSq2, ""));
                  }
                }
              }
            }
            for (let df = -1; df <= 1; df += 2) {
              const nf = file + df;
              if (nf < 0 || nf > 7) continue;
              const cSq = (r1 << 3) + nf;
              const target = b[cSq];
              if (target !== "." && isUpperPiece(target) !== isW) {
                if (r1 === promoRank) {
                  for (let p = 0; p < 4; p++) pseudo.push(new ChessMove(sq, cSq, PROMO_CHARS[p]));
                } else {
                  pseudo.push(new ChessMove(sq, cSq, ""));
                }
              } else if (cSq === this.epSquare) {
                pseudo.push(new ChessMove(sq, cSq, ""));
              }
            }
          }
        } else if (kind === "n") {
          for (let i = 0; i < 8; i++) {
            const d = KNIGHT_DELTAS[i];
            const nr = rank + d[0];
            const nf = file + d[1];
            if (nr >= 0 && nr <= 7 && nf >= 0 && nf <= 7) {
              const tSq = (nr << 3) + nf;
              const target = b[tSq];
              if (target === "." || isUpperPiece(target) !== isW) {
                pseudo.push(new ChessMove(sq, tSq, ""));
              }
            }
          }
        } else if (kind === "b") {
          this._addSlidingMoves(pseudo, sq, rank, file, isW, DIAG_DIRS);
        } else if (kind === "r") {
          this._addSlidingMoves(pseudo, sq, rank, file, isW, ORTHO_DIRS);
        } else if (kind === "q") {
          this._addSlidingMoves(pseudo, sq, rank, file, isW, DIAG_DIRS);
          this._addSlidingMoves(pseudo, sq, rank, file, isW, ORTHO_DIRS);
        } else if (kind === "k") {
          for (let dr = -1; dr <= 1; dr++) {
            const nr = rank + dr;
            if (nr < 0 || nr > 7) continue;
            for (let df = -1; df <= 1; df++) {
              if (dr === 0 && df === 0) continue;
              const nf = file + df;
              if (nf >= 0 && nf <= 7) {
                const tSq = (nr << 3) + nf;
                const target = b[tSq];
                if (target === "." || isUpperPiece(target) !== isW) {
                  pseudo.push(new ChessMove(sq, tSq, ""));
                }
              }
            }
          }
          // Castling
          if (isW && sq === 4) {
            if (
              (this.castlingMask & CASTLE_WK) !== 0 &&
              b[5] === "." && b[6] === "." && b[7] === "R" &&
              !this.isAttackedBy(4, false) && !this.isAttackedBy(5, false) && !this.isAttackedBy(6, false)
            ) {
              pseudo.push(new ChessMove(4, 6, ""));
            }
            if (
              (this.castlingMask & CASTLE_WQ) !== 0 &&
              b[3] === "." && b[2] === "." && b[1] === "." && b[0] === "R" &&
              !this.isAttackedBy(4, false) && !this.isAttackedBy(3, false) && !this.isAttackedBy(2, false)
            ) {
              pseudo.push(new ChessMove(4, 2, ""));
            }
          } else if (!isW && sq === 60) {
            if (
              (this.castlingMask & CASTLE_BK) !== 0 &&
              b[61] === "." && b[62] === "." && b[63] === "r" &&
              !this.isAttackedBy(60, true) && !this.isAttackedBy(61, true) && !this.isAttackedBy(62, true)
            ) {
              pseudo.push(new ChessMove(60, 62, ""));
            }
            if (
              (this.castlingMask & CASTLE_BQ) !== 0 &&
              b[59] === "." && b[58] === "." && b[57] === "." && b[56] === "r" &&
              !this.isAttackedBy(60, true) && !this.isAttackedBy(59, true) && !this.isAttackedBy(58, true)
            ) {
              pseudo.push(new ChessMove(60, 58, ""));
            }
          }
        }
      }

      const legal = [];
      for (let i = 0; i < pseudo.length; i++) {
        const m = pseudo[i];
        const next = this.applyMoveUnchecked(m);
        if (!next.isInCheck(sideWhite)) {
          legal.push(m);
        }
      }
      this._legalMovesCache = legal;
      return legal;
    }

    _addSlidingMoves(list, sq, rank, file, isW, dirs) {
      const b = this._board;
      for (let i = 0; i < dirs.length; i++) {
        const dir = dirs[i];
        let nr = rank + dir[0];
        let nf = file + dir[1];
        while (nr >= 0 && nr <= 7 && nf >= 0 && nf <= 7) {
          const tSq = (nr << 3) + nf;
          const target = b[tSq];
          if (target === ".") {
            list.push(new ChessMove(sq, tSq, ""));
          } else {
            if (isUpperPiece(target) !== isW) {
              list.push(new ChessMove(sq, tSq, ""));
            }
            break;
          }
          nr += dir[0];
          nf += dir[1];
        }
      }
    }

    legalMoves() {
      return this._getLegalMovesInternal().slice();
    }

    _resolveMoveArg(moveOrUci) {
      if (!moveOrUci) return null;
      if (typeof moveOrUci === "string") return this.parseUciMove(moveOrUci);
      if (typeof moveOrUci.from === "number" && typeof moveOrUci.to === "number") {
        return moveOrUci instanceof ChessMove
          ? moveOrUci
          : new ChessMove(moveOrUci.from, moveOrUci.to, moveOrUci.promotion || "");
      }
      return null;
    }

    parseUciMove(uci) {
      if (typeof uci !== "string") return null;
      const s = uci.trim().toLowerCase();
      if (s.length < 4 || s.length > 5) return null;
      const from = parseSquare(s.slice(0, 2));
      const to = parseSquare(s.slice(2, 4));
      if (from < 0 || to < 0) return null;
      const promo = s.length === 5 ? s[4] : "";
      const legal = this._getLegalMovesInternal();
      for (let i = 0; i < legal.length; i++) {
        const m = legal[i];
        if (m.from === from && m.to === to && m.promotion === promo) {
          return m;
        }
      }
      return null;
    }

    isLegal(move) {
      const m = this._resolveMoveArg(move);
      if (!m) return false;
      const legal = this._getLegalMovesInternal();
      for (let i = 0; i < legal.length; i++) {
        if (legal[i].equals(m)) return true;
      }
      return false;
    }

    isCapture(move) {
      const m = this._resolveMoveArg(move);
      if (!m) return false;
      if (this._board[m.to] !== ".") return true;
      const moving = this._board[m.from];
      return moving !== "." && moving.toLowerCase() === "p" && m.to === this.epSquare;
    }

    givesCheck(move) {
      const m = this._resolveMoveArg(move);
      if (!m) return false;
      return this.applyMoveUnchecked(m).isInCheck(!this.whiteToMove);
    }

    isCheckmate() {
      return this.isInCheck(this.whiteToMove) && this._getLegalMovesInternal().length === 0;
    }

    isStalemate() {
      return !this.isInCheck(this.whiteToMove) && this._getLegalMovesInternal().length === 0;
    }

    isGameOver() {
      return this._getLegalMovesInternal().length === 0;
    }

    applyMove(move) {
      const m = this._resolveMoveArg(move);
      if (!m) throw new Error("Invalid chess move: " + String(move));
      return this.applyMoveUnchecked(m);
    }

    applyUci(uci) {
      const m = this.parseUciMove(uci);
      if (!m) return null;
      return this.applyMoveUnchecked(m);
    }

    applyMoveUnchecked(move) {
      const nextBoard = this._board.slice();
      const moving = nextBoard[move.from];
      const captured = nextBoard[move.to];
      const movingLower = moving.toLowerCase();
      let nextCastle = this.castlingMask;
      let nextEp = -1;

      // En passant capture
      const isEpCapture = movingLower === "p" && move.to === this.epSquare && captured === ".";
      if (isEpCapture) {
        const capSq = this.whiteToMove ? move.to - 8 : move.to + 8;
        if (capSq >= 0 && capSq <= 63) {
          nextBoard[capSq] = ".";
        }
      }

      // Castling rook shift
      if (moving === "K" && move.from === 4) {
        if (move.to === 6) {
          nextBoard[7] = ".";
          nextBoard[5] = "R";
        } else if (move.to === 2) {
          nextBoard[0] = ".";
          nextBoard[3] = "R";
        }
      } else if (moving === "k" && move.from === 60) {
        if (move.to === 62) {
          nextBoard[63] = ".";
          nextBoard[61] = "r";
        } else if (move.to === 58) {
          nextBoard[56] = ".";
          nextBoard[59] = "r";
        }
      }

      // Double pawn push sets epSquare
      if (movingLower === "p" && Math.abs(move.to - move.from) === 16) {
        nextEp = (move.from + move.to) >> 1;
      }

      nextBoard[move.from] = ".";
      if (move.promotion) {
        nextBoard[move.to] = this.whiteToMove
          ? move.promotion.toUpperCase()
          : move.promotion.toLowerCase();
      } else {
        nextBoard[move.to] = moving;
      }

      // Update castling rights
      if (moving === "K") nextCastle &= ~(CASTLE_WK | CASTLE_WQ);
      if (moving === "k") nextCastle &= ~(CASTLE_BK | CASTLE_BQ);
      if (move.from === 0 || move.to === 0) nextCastle &= ~CASTLE_WQ;
      if (move.from === 7 || move.to === 7) nextCastle &= ~CASTLE_WK;
      if (move.from === 56 || move.to === 56) nextCastle &= ~CASTLE_BQ;
      if (move.from === 63 || move.to === 63) nextCastle &= ~CASTLE_BK;

      const resetClock = movingLower === "p" || captured !== "." || isEpCapture;
      const nextHalf = resetClock ? 0 : Math.min(MAX_HALFMOVE_CLOCK, this.halfmoveClock + 1);
      const nextFull = this.whiteToMove
        ? this.fullmoveNumber
        : Math.min(MAX_FULLMOVE_NUMBER, this.fullmoveNumber + 1);

      return new ChessPosition(
        nextBoard,
        !this.whiteToMove,
        nextCastle,
        nextEp,
        nextHalf,
        nextFull
      );
    }

    matchesMoveGeometry(src, dst, movedPiece) {
      const piece = movedPiece !== undefined
        ? movedPiece
        : (dst >= 0 && dst <= 63 ? this._board[dst] : ".");
      return checkMoveGeometry(src, dst, piece, this._board);
    }

    _checkSuffix(afterPos) {
      if (!afterPos.isInCheck(afterPos.whiteToMove)) return "";
      return afterPos._getLegalMovesInternal().length === 0 ? "#" : "+";
    }

    _disambiguationPrefix(move, moving) {
      const legal = this._getLegalMovesInternal();
      const peers = [];
      for (let i = 0; i < legal.length; i++) {
        const cand = legal[i];
        if (cand.to === move.to && cand.from !== move.from && this._board[cand.from] === moving) {
          peers.push(cand);
        }
      }
      if (peers.length === 0) return "";
      const fromFile = move.from & 7;
      const fromRank = move.from >> 3;
      let sameFile = false;
      let sameRank = false;
      for (let i = 0; i < peers.length; i++) {
        if ((peers[i].from & 7) === fromFile) sameFile = true;
        if ((peers[i].from >> 3) === fromRank) sameRank = true;
      }
      const fileChar = String.fromCharCode(97 + fromFile);
      const rankChar = String.fromCharCode(49 + fromRank);
      if (!sameFile) return fileChar;
      if (!sameRank) return rankChar;
      return fileChar + rankChar;
    }

    toSan(move) {
      const m = this._resolveMoveArg(move);
      if (!m) return "";
      const moving = this._board[m.from];
      if (!moving || moving === ".") return m.uci();
      const kind = moving.toLowerCase();
      const after = this.applyMoveUnchecked(m);
      const suffix = this._checkSuffix(after);

      if (kind === "k" && Math.abs((m.to & 7) - (m.from & 7)) === 2) {
        return ((m.to & 7) === 6 ? "O-O" : "O-O-O") + suffix;
      }

      const isCap = this.isCapture(m);
      if (kind === "p") {
        let out = "";
        if (isCap) {
          out += String.fromCharCode(97 + (m.from & 7)) + "x";
        }
        out += squareName(m.to);
        if (m.promotion) {
          out += "=" + m.promotion.toUpperCase();
        }
        return out + suffix;
      }

      let out = kind.toUpperCase() + this._disambiguationPrefix(m, moving);
      if (isCap) out += "x";
      out += squareName(m.to);
      return out + suffix;
    }

    toDisplayMove(move) {
      const m = this._resolveMoveArg(move);
      if (!m) return "";
      const moving = this._board[m.from];
      if (!moving || moving === ".") return m.uci();
      const kind = moving.toLowerCase();
      const after = this.applyMoveUnchecked(m);
      const suffix = this._checkSuffix(after);

      if (kind === "k" && Math.abs((m.to & 7) - (m.from & 7)) === 2) {
        return ((m.to & 7) === 6 ? "Nhập thành O-O" : "Nhập thành O-O-O") + suffix;
      }

      const isCap = this.isCapture(m);
      const toSq = squareName(m.to);

      if (kind === "p") {
        const capPrefix = isCap ? String.fromCharCode(97 + (m.from & 7)) + "x" : "";
        if (m.promotion) {
          const promoName = VN_PIECE_NAMES[m.promotion.toLowerCase()] || m.promotion.toUpperCase();
          return `${capPrefix}${toSq}=${promoName}${suffix}`;
        }
        if (isCap) {
          return `Tốt ${capPrefix}${toSq}${suffix}`;
        }
        return `${toSq}${suffix}`;
      }

      const pieceLabel = VN_PIECE_NAMES[kind] || kind.toUpperCase();
      const disambig = this._disambiguationPrefix(m, moving);
      const capMark = isCap ? "x" : "";
      return `${pieceLabel} ${disambig}${capMark}${toSq}${suffix}`;
    }

    parseSanMove(rawToken) {
      if (typeof rawToken !== "string") return null;
      let token = rawToken.trim();
      if (!token) return null;

      // Strip leading move number prefix (e.g. "12.", "12...", "1. ")
      token = token.replace(/^\d+\.+/, "").trim();
      // Strip trailing en-passant marker before whitespace removal
      token = token.replace(/(\s+e\.?p\.?|e\.p\.)$/i, "");
      // Normalize Vietnamese full piece names ("Nhập thành", "Mã", "Tượng", "Xe", "Hậu", "Vua", "Tốt")
      token = token
        .replace(/^Nhập\s*thành\s*(dài|O-O-O|0-0-0)/i, "O-O-O")
        .replace(/^Nhập\s*thành\s*(ngắn|O-O|0-0)?/i, "O-O")
        .replace(/^Tượng/i, "B")
        .replace(/=Tượng/gi, "=B")
        .replace(/^Mã/i, "N")
        .replace(/=Mã/gi, "=N")
        .replace(/^Hậu/i, "Q")
        .replace(/=Hậu/gi, "=Q")
        .replace(/^Vua/i, "K")
        .replace(/^Xe/i, "R")
        .replace(/=Xe/gi, "=R")
        .replace(/^Tốt/i, "");
      // Replace Unicode dash variants and strip annotations/whitespace
      token = token
        .replace(/[\u2010-\u2015\u2212]/g, "-")
        .replace(/[+#!?✓★📖⚡]+/g, "")
        .replace(/\s+/g, "");

      if (!token) return null;

      // Replace Unicode chess figurines with standard piece letters
      token = token
        .replace(/[♘♞]/g, "N")
        .replace(/[♗♝]/g, "B")
        .replace(/[♖♜]/g, "R")
        .replace(/[♕♛]/g, "Q")
        .replace(/[♔♚]/g, "K")
        .replace(/[♙♟]/g, "");

      const legal = this._getLegalMovesInternal();
      if (legal.length === 0) return null;

      // Castling: O-O / 0-0 / O-O-O / 0-0-0
      const upper = token.toUpperCase();
      if (upper === "O-O-O" || upper === "0-0-0") {
        for (let i = 0; i < legal.length; i++) {
          const m = legal[i];
          if (this._board[m.from].toLowerCase() === "k" && Math.abs((m.to & 7) - (m.from & 7)) === 2 && (m.to & 7) === 2) {
            return m;
          }
        }
        return null;
      }
      if (upper === "O-O" || upper === "0-0") {
        for (let i = 0; i < legal.length; i++) {
          const m = legal[i];
          if (this._board[m.from].toLowerCase() === "k" && Math.abs((m.to & 7) - (m.from & 7)) === 2 && (m.to & 7) === 6) {
            return m;
          }
        }
        return null;
      }

      // Standard / Vietnamese SAN regex: [Piece]? [fromFile]? [fromRank]? [x]? [dstSquare] [=Promo]?
      const match = /^([NBRQKMTXHV])?([a-h])?([1-8])?[x×:]?([a-h][1-8])(?:=?([NBRQMTXHnbrqmtxh]))?$/.exec(token);
      if (match) {
        const rawPiece = match[1];
        const kind = rawPiece ? SAN_PIECE_MAP[rawPiece] : "p";
        const fromFile = match[2] ? match[2].charCodeAt(0) - 97 : -1;
        const fromRank = match[3] ? match[3].charCodeAt(0) - 49 : -1;
        const dstSq = parseSquare(match[4]);
        const rawPromo = match[5] ? match[5].toUpperCase() : "";
        const promoKind = rawPromo ? (SAN_PIECE_MAP[rawPromo] || rawPromo.toLowerCase()) : "";

        const candidates = [];
        for (let i = 0; i < legal.length; i++) {
          const m = legal[i];
          if (m.to !== dstSq) continue;
          if (this._board[m.from].toLowerCase() !== kind) continue;
          if (fromFile !== -1 && (m.from & 7) !== fromFile) continue;
          if (fromRank !== -1 && (m.from >> 3) !== fromRank) continue;
          if (promoKind) {
            if (m.promotion !== promoKind) continue;
          } else if (m.promotion && m.promotion !== "q") {
            continue;
          } else if (m.promotion === "q" && kind === "p" && rawPromo === "") {
            // Only match implicit promotion if '=' was omitted in sloppy notation; standard SAN has '=Q'
            candidates.push(m);
            continue;
          }
          candidates.push(m);
        }

        // Prefer exact non-implicit promotion match first
        const exact = candidates.filter((m) => (m.promotion || "") === promoKind);
        if (exact.length === 1) return exact[0];
        if (candidates.length === 1) return candidates[0];
      }

      // Fallback if token was already a raw 4-5 char UCI coordinate move
      return this.parseUciMove(token);
    }

    static start() {
      return ChessPosition.fromFen(STARTING_FEN);
    }

    static fromFen(fen) {
      if (typeof fen !== "string" || fen.length > MAX_FEN_LENGTH) return null;
      const trimmed = fen.trim();
      if (!trimmed) return null;
      const parts = trimmed.split(/\s+/);
      if (parts.length === 0) return null;

      const board = parseBoardPlacement(parts[0]);
      if (!board) return null;

      const whiteToMove = parts.length >= 2 ? parts[1] !== "b" : true;
      let castle = 0;
      if (parts.length >= 3 && parts[2] !== "-") {
        const cStr = parts[2];
        for (let i = 0; i < cStr.length; i++) {
          switch (cStr[i]) {
            case "K": castle |= CASTLE_WK; break;
            case "Q": castle |= CASTLE_WQ; break;
            case "k": castle |= CASTLE_BK; break;
            case "q": castle |= CASTLE_BQ; break;
            default: break;
          }
        }
      }

      const rawEp = parts.length >= 4 && parts[3] !== "-" ? parseSquare(parts[3]) : -1;
      const ep =
        (whiteToMove && rawEp >= 40 && rawEp <= 47) ||
        (!whiteToMove && rawEp >= 16 && rawEp <= 23)
          ? rawEp
          : -1;

      let half = 0;
      if (parts.length >= 5) {
        const parsedHalf = parseInt(parts[4], 10);
        if (!Number.isNaN(parsedHalf)) {
          half = Math.max(0, Math.min(MAX_HALFMOVE_CLOCK, parsedHalf));
        }
      }

      let full = 1;
      if (parts.length >= 6) {
        const parsedFull = parseInt(parts[5], 10);
        if (!Number.isNaN(parsedFull)) {
          full = Math.max(1, Math.min(MAX_FULLMOVE_NUMBER, parsedFull));
        }
      }

      return new ChessPosition(board, whiteToMove, castle, ep, half, full);
    }

    static parseSquare(name) {
      return parseSquare(name);
    }

    static squareName(sq) {
      return squareName(sq);
    }

    static inferHomeCastlingMask(boardArray) {
      return inferHomeCastlingMask(boardArray);
    }

    static inferHomeCastlingFen(boardArray) {
      return inferHomeCastlingFen(boardArray);
    }

    static matchesMoveGeometry(src, dst, movedPiece, boardArray) {
      return checkMoveGeometry(src, dst, movedPiece, boardArray || null);
    }
  }

  ChessPosition.STARTING_FEN = STARTING_FEN;
  ChessPosition.STARTING_BOARD_FEN = STARTING_BOARD_FEN;
  ChessPosition.CASTLE_WK = CASTLE_WK;
  ChessPosition.CASTLE_WQ = CASTLE_WQ;
  ChessPosition.CASTLE_BK = CASTLE_BK;
  ChessPosition.CASTLE_BQ = CASTLE_BQ;
  ChessPosition.Move = ChessMove;

  // ============================================================================
  // GameStateSynchronizer
  // ============================================================================

  function boardSquareDiff(boardA, boardB) {
    let diff = 0;
    for (let sq = 0; sq < 64; sq++) {
      if (boardA[sq] !== boardB[sq]) diff++;
    }
    return diff;
  }

  function hasPairSquares(pair, a, b) {
    return (pair[0] === a && pair[1] === b) || (pair[0] === b && pair[1] === a);
  }

  function highlightMatchesMove(move, movingPiece, hlPair) {
    if (!Array.isArray(hlPair) || hlPair.length < 2) return false;
    if (hasPairSquares(hlPair, move.from, move.to)) return true;
    if (movingPiece === "K" && move.from === 4) {
      if (move.to === 6 && hasPairSquares(hlPair, 4, 7)) return true;
      if (move.to === 2 && hasPairSquares(hlPair, 4, 0)) return true;
    } else if (movingPiece === "k" && move.from === 60) {
      if (move.to === 62 && hasPairSquares(hlPair, 60, 63)) return true;
      if (move.to === 58 && hasPairSquares(hlPair, 60, 56)) return true;
    }
    return false;
  }

  function analyzeHighlightOnBoard(pos, hlPair) {
    if (!Array.isArray(hlPair) || hlPair.length < 2) return null;
    const s1 = hlPair[0] | 0;
    const s2 = hlPair[1] | 0;
    if (s1 < 0 || s1 > 63 || s2 < 0 || s2 > 63 || s1 === s2) return null;

    // 1. Castling highlight patterns (Chess.com king-start/king-end or Lichess king-start/rook-start)
    if ((hasPairSquares(hlPair, 4, 6) || hasPairSquares(hlPair, 4, 7)) &&
        pos.pieceAt(4) === "." && pos.pieceAt(6) === "K" && pos.pieceAt(5) === "R") {
      return { whiteToMove: false, lastMoveUci: "e1g1", epSquare: -1, clearWhiteCastle: true, clearBlackCastle: false };
    }
    if ((hasPairSquares(hlPair, 4, 2) || hasPairSquares(hlPair, 4, 0)) &&
        pos.pieceAt(4) === "." && pos.pieceAt(2) === "K" && pos.pieceAt(3) === "R") {
      return { whiteToMove: false, lastMoveUci: "e1c1", epSquare: -1, clearWhiteCastle: true, clearBlackCastle: false };
    }
    if ((hasPairSquares(hlPair, 60, 62) || hasPairSquares(hlPair, 60, 63)) &&
        pos.pieceAt(60) === "." && pos.pieceAt(62) === "k" && pos.pieceAt(61) === "r") {
      return { whiteToMove: true, lastMoveUci: "e8g8", epSquare: -1, clearWhiteCastle: false, clearBlackCastle: true };
    }
    if ((hasPairSquares(hlPair, 60, 58) || hasPairSquares(hlPair, 60, 56)) &&
        pos.pieceAt(60) === "." && pos.pieceAt(58) === "k" && pos.pieceAt(59) === "r") {
      return { whiteToMove: true, lastMoveUci: "e8c8", epSquare: -1, clearWhiteCastle: false, clearBlackCastle: true };
    }

    // 2. Standard 1-empty-origin + 1-occupied-destination highlight
    const p1 = pos.pieceAt(s1);
    const p2 = pos.pieceAt(s2);
    if ((p1 === ".") !== (p2 === ".")) {
      const src = p1 === "." ? s1 : s2;
      const dst = p1 === "." ? s2 : s1;
      const dstPiece = pos.pieceAt(dst);
      const dstIsWhite = isUpperPiece(dstPiece);
      let epSquare = -1;
      if (dstPiece === "P" && (src >> 3) === 1 && (dst >> 3) === 3 && (src & 7) === (dst & 7) && pos.pieceAt((src + dst) >> 1) === ".") {
        epSquare = (src + dst) >> 1;
      } else if (dstPiece === "p" && (src >> 3) === 6 && (dst >> 3) === 4 && (src & 7) === (dst & 7) && pos.pieceAt((src + dst) >> 1) === ".") {
        epSquare = (src + dst) >> 1;
      }
      return {
        whiteToMove: !dstIsWhite,
        lastMoveUci: squareName(src) + squareName(dst),
        epSquare: epSquare,
        clearWhiteCastle: dstPiece === "K",
        clearBlackCastle: dstPiece === "k",
        geometryValid: pos.matchesMoveGeometry(src, dst, dstPiece)
      };
    }

    return null;
  }

  class GameStateSynchronizer {
    constructor() {
      this.currentPos = null;
      this.movesUci = [];
      this.lastMoveUci = null;
      this._hasFullHistory = false;
    }

    reset() {
      this.currentPos = null;
      this.movesUci = [];
      this.lastMoveUci = null;
      this._hasFullHistory = false;
    }

    _buildResult(pos, snapshot, movesUci, lastMoveUci) {
      const orientation = snapshot.orientation === "black" ? "black" : "white";
      const turn = pos.whiteToMove ? "w" : "b";
      const isMyTurn =
        (orientation === "white" && turn === "w") ||
        (orientation === "black" && turn === "b");
      return {
        fen: pos.toFen(),
        boardFen: pos.boardFen(),
        turn: turn,
        orientation: orientation,
        isMyTurn: isMyTurn,
        movesUci: movesUci.slice(),
        lastMoveUci: lastMoveUci || null,
        isViewingHistory: Boolean(snapshot.isViewingHistory)
      };
    }

    _searchLegalPath(startPos, targetBoard, targetBoardFen, hlPair, maxPlies) {
      let frontier = [{ pos: startPos, moves: [], lastMovingPiece: "." }];
      let fallbackShorter = null;

      for (let depth = 1; depth <= maxPlies; depth++) {
        const rem = maxPlies - depth;
        const nextFrontier = [];
        const depthMatches = [];

        for (let f = 0; f < frontier.length; f++) {
          const parent = frontier[f];
          const legal = parent.pos._getLegalMovesInternal();
          for (let i = 0; i < legal.length; i++) {
            const m = legal[i];
            const movingPiece = parent.pos.pieceAt(m.from);
            const nextPos = parent.pos.applyMoveUnchecked(m);
            const sqDiff = boardSquareDiff(nextPos._board, targetBoard);
            if (sqDiff === 0 && nextPos.boardFen() === targetBoardFen) {
              depthMatches.push({
                pos: nextPos,
                moves: parent.moves.concat(m),
                lastMove: m,
                lastMovingPiece: movingPiece
              });
            } else if (rem > 0 && sqDiff <= 4 * rem && nextFrontier.length < 2500) {
              nextFrontier.push({
                pos: nextPos,
                moves: parent.moves.concat(m),
                lastMovingPiece: movingPiece
              });
            }
          }
        }

        if (depthMatches.length > 0) {
          if (Array.isArray(hlPair) && hlPair.length >= 2) {
            const hlMatched = depthMatches.filter((n) =>
              highlightMatchesMove(n.lastMove, n.lastMovingPiece, hlPair)
            );
            if (hlMatched.length > 0) {
              const picked = this._pickUniqueCandidate(hlMatched);
              if (picked) return picked;
            } else if (depth < maxPlies && nextFrontier.length > 0) {
              if (!fallbackShorter) fallbackShorter = depthMatches;
              frontier = nextFrontier;
              continue;
            }
          }
          const unique = this._pickUniqueCandidate(depthMatches);
          if (unique) return unique;
          return null;
        }

        frontier = nextFrontier;
        if (frontier.length === 0) break;
      }

      if (fallbackShorter) {
        return this._pickUniqueCandidate(fallbackShorter);
      }
      return null;
    }

    _pickUniqueCandidate(candidates) {
      if (!candidates || candidates.length === 0) return null;
      if (candidates.length === 1) return candidates[0];
      const map = new Map();
      for (let i = 0; i < candidates.length; i++) {
        const c = candidates[i];
        const key = `${c.pos.boardFen()}|${c.pos.whiteToMove}|${c.pos.castlingMask}|${c.pos.epSquare}`;
        if (!map.has(key)) map.set(key, c);
      }
      if (map.size === 1) {
        return map.values().next().value;
      }
      return null;
    }

    sync(snapshot) {
      if (!snapshot || typeof snapshot.boardFen !== "string") return null;
      const targetBoardFen = snapshot.boardFen.trim();
      if (!targetBoardFen) return null;

      // Validate basic board geometry & presence of both Kings
      const probe = ChessPosition.fromFen(`${targetBoardFen} w - - 0 1`);
      if (!probe) return null;
      const wkSq = probe.kingSquare(true);
      const bkSq = probe.kingSquare(false);
      if (wkSq < 0 || bkSq < 0) return null;
      const kingDist = Math.max(
        Math.abs((wkSq >> 3) - (bkSq >> 3)),
        Math.abs((wkSq & 7) - (bkSq & 7))
      );
      if (kingDist < 2) return null;
      for (let sq = 0; sq < 64; sq++) {
        const ch = probe.pieceAt(sq);
        if ((ch === "P" || ch === "p") && ((sq >> 3) === 0 || (sq >> 3) === 7)) {
          return null;
        }
      }

      const hlPair =
        Array.isArray(snapshot.highlightPair) && snapshot.highlightPair.length >= 2
          ? snapshot.highlightPair
          : null;
      const sanMoves = Array.isArray(snapshot.sanMoves) ? snapshot.sanMoves : [];

      // 1. Standard starting board reset when no moves or highlights exist
      if (targetBoardFen === STARTING_BOARD_FEN && !hlPair && sanMoves.length === 0) {
        const startPos = ChessPosition.start();
        this.currentPos = startPos;
        this.movesUci = [];
        this.lastMoveUci = null;
        this._hasFullHistory = true;
        return this._buildResult(startPos, snapshot, this.movesUci, this.lastMoveUci);
      }

      // 2. Priority 1: Full SAN Replay from Move 1
      if (sanMoves.length > 0) {
        let pos = ChessPosition.start();
        const replayUci = [];
        let replayOk = true;
        let matchedHistoryPrefix = null;

        for (let i = 0; i < sanMoves.length; i++) {
          const raw = sanMoves[i];
          if (typeof raw !== "string") continue;
          const cleanedCheck = raw.replace(/^\d+\.+/, "").trim();
          if (!cleanedCheck || cleanedCheck === "..." || cleanedCheck === "*") continue;
          const mv = pos.parseSanMove(cleanedCheck);
          if (!mv) {
            replayOk = false;
            break;
          }
          const movingPiece = pos.pieceAt(mv.from);
          replayUci.push(mv.uci());
          pos = pos.applyMoveUnchecked(mv);
          if (snapshot.isViewingHistory && pos.boardFen() === targetBoardFen) {
            if (!hlPair || highlightMatchesMove(mv, movingPiece, hlPair) || !matchedHistoryPrefix) {
              matchedHistoryPrefix = {
                pos: pos,
                movesUci: replayUci.slice(),
                lastMoveUci: replayUci[replayUci.length - 1]
              };
            }
          }
        }

        const premoveTrustSan =
          Boolean(snapshot.hasActivePremove) &&
          !snapshot.isViewingHistory &&
          replayUci.length > 0;

        if (replayOk && (pos.boardFen() === targetBoardFen || premoveTrustSan) && pos.isValid()) {
          const lastUci = replayUci.length > 0 ? replayUci[replayUci.length - 1] : null;
          if (!snapshot.isViewingHistory) {
            this.currentPos = pos;
            this.movesUci = replayUci;
            this.lastMoveUci = lastUci;
            this._hasFullHistory = true;
          }
          return this._buildResult(pos, snapshot, replayUci, lastUci);
        }

        if (snapshot.isViewingHistory && matchedHistoryPrefix && matchedHistoryPrefix.pos.isValid()) {
          return this._buildResult(
            matchedHistoryPrefix.pos,
            snapshot,
            matchedHistoryPrefix.movesUci,
            matchedHistoryPrefix.lastMoveUci
          );
        }
      }

      // 3. Priority 2: Incremental Legal Diff (1..3 plies) from currentPos
      if (this.currentPos && !snapshot.isViewingHistory) {
        if (this.currentPos.boardFen() === targetBoardFen) {
          if (hlPair) {
            const hlInfo = analyzeHighlightOnBoard(this.currentPos, hlPair);
            if (hlInfo && hlInfo.geometryValid !== false) {
              if (hlInfo.whiteToMove !== this.currentPos.whiteToMove) {
                let nextCastle = this.currentPos.castlingMask;
                if (hlInfo.clearWhiteCastle) nextCastle &= ~(CASTLE_WK | CASTLE_WQ);
                if (hlInfo.clearBlackCastle) nextCastle &= ~(CASTLE_BK | CASTLE_BQ);
                const epStr = hlInfo.epSquare >= 0 ? squareName(hlInfo.epSquare) : "-";
                const turnStr = hlInfo.whiteToMove ? "w" : "b";
                let repaired = ChessPosition.fromFen(
                  `${targetBoardFen} ${turnStr} ${formatCastlingMask(nextCastle)} ${epStr} 0 ${this.currentPos.fullmoveNumber}`
                );
                if (!repaired || !repaired.isValid()) {
                  repaired = ChessPosition.fromFen(
                    `${targetBoardFen} ${turnStr} ${formatCastlingMask(nextCastle)} - 0 ${this.currentPos.fullmoveNumber}`
                  );
                }
                if (repaired && repaired.isValid()) {
                  this.currentPos = repaired;
                  this.lastMoveUci = hlInfo.lastMoveUci || this.lastMoveUci;
                }
              } else if (!this.lastMoveUci && hlInfo.lastMoveUci) {
                this.lastMoveUci = hlInfo.lastMoveUci;
              }
            }
          }
          return this._buildResult(this.currentPos, snapshot, this.movesUci, this.lastMoveUci);
        }

        let foundPath = this._searchLegalPath(this.currentPos, probe._board, targetBoardFen, hlPair, 3);

        // If mid-game synced position lacked inferred castling or had inverted initial turn, try recovery
        if (!foundPath && !this._hasFullHistory) {
          const withCastle = this.currentPos.withInferredHomeCastlingRights();
          if (withCastle.castlingMask !== this.currentPos.castlingMask) {
            foundPath = this._searchLegalPath(withCastle, probe._board, targetBoardFen, hlPair, 3);
          }
          if (!foundPath) {
            const flipped = withCastle.withTurn(!this.currentPos.whiteToMove);
            if (flipped.isValid()) {
              foundPath = this._searchLegalPath(flipped, probe._board, targetBoardFen, hlPair, 1);
            }
          }
        }

        if (foundPath && foundPath.pos.isValid()) {
          this.currentPos = foundPath.pos;
          const newUcis = foundPath.moves.map((m) => m.uci());
          this.lastMoveUci = newUcis[newUcis.length - 1] || null;
          if (this._hasFullHistory) {
            this.movesUci = this.movesUci.concat(newUcis);
          } else {
            this.movesUci = [];
          }
          return this._buildResult(this.currentPos, snapshot, this.movesUci, this.lastMoveUci);
        }
      }

      // 4. Priority 3: Mid-game / Puzzle Instant Sync without move history
      const whiteInCheck = probe.isInCheck(true);
      const blackInCheck = probe.isInCheck(false);
      if (whiteInCheck && blackInCheck) return null;

      const hlInfo = hlPair ? analyzeHighlightOnBoard(probe, hlPair) : null;

      let inferredWhiteToMove;
      if (whiteInCheck) {
        inferredWhiteToMove = true;
      } else if (blackInCheck) {
        inferredWhiteToMove = false;
      } else if (hlInfo) {
        inferredWhiteToMove = hlInfo.whiteToMove;
      } else if (snapshot.clockTurnHint === "w" || snapshot.clockTurnHint === "b") {
        inferredWhiteToMove = snapshot.clockTurnHint === "w";
      } else {
        inferredWhiteToMove = snapshot.orientation !== "black";
      }

      const castleStr = inferHomeCastlingFen(probe._board);
      const estFullmove =
        targetBoardFen === STARTING_BOARD_FEN
          ? 1
          : Math.max(1, 1 + Math.floor((32 - probe.occupiedCount()) / 2));

      const turnCandidates = [inferredWhiteToMove, !inferredWhiteToMove];
      for (let i = 0; i < turnCandidates.length; i++) {
        const candWhite = turnCandidates[i];
        const turnChar = candWhite ? "w" : "b";
        const useEp =
          candWhite === inferredWhiteToMove && hlInfo && hlInfo.epSquare >= 0
            ? squareName(hlInfo.epSquare)
            : "-";

        let synced = ChessPosition.fromFen(
          `${targetBoardFen} ${turnChar} ${castleStr} ${useEp} 0 ${estFullmove}`
        );
        if (!synced || !synced.isValid()) {
          synced = ChessPosition.fromFen(
            `${targetBoardFen} ${turnChar} ${castleStr} - 0 ${estFullmove}`
          );
        }
        if (!synced || !synced.isValid()) {
          synced = ChessPosition.fromFen(
            `${targetBoardFen} ${turnChar} - - 0 ${estFullmove}`
          );
        }

        if (synced && synced.isValid()) {
          const isStartBoard = targetBoardFen === STARTING_BOARD_FEN && candWhite;
          let syncedMovesUci = [];
          let syncedLastMove = candWhite === inferredWhiteToMove && hlInfo ? hlInfo.lastMoveUci : null;
          let fullHist = isStartBoard;

          // If this is literally 1 ply after standard starting board (e.g. Black joined right after 1.e4), recover full 1-ply history!
          if (!isStartBoard && !candWhite && probe.occupiedCount() === 32) {
            const onePlyFromStart = this._searchLegalPath(
              ChessPosition.start(),
              probe._board,
              targetBoardFen,
              hlPair,
              1
            );
            if (onePlyFromStart && onePlyFromStart.moves.length === 1) {
              synced = onePlyFromStart.pos;
              syncedLastMove = onePlyFromStart.moves[0].uci();
              syncedMovesUci = [syncedLastMove];
              fullHist = true;
            }
          }

          if (!snapshot.isViewingHistory) {
            this.currentPos = synced;
            this.movesUci = syncedMovesUci;
            this.lastMoveUci = syncedLastMove;
            this._hasFullHistory = fullHist;
          }
          return this._buildResult(synced, snapshot, syncedMovesUci, syncedLastMove);
        }
      }

      return null;
    }
  }

  NS.ChessPosition = ChessPosition;
  NS.GameStateSynchronizer = GameStateSynchronizer;
})(typeof globalThis !== "undefined" ? globalThis : window);

/* ==================== opening-book.js ==================== */
/**
 * DuckChess Universal Browser Extension & iOS Safari Userscript
 * 47-Opening Book (25 White + 22 Black + Dynamic Alien Gambit Sacrifice Hunter)
 * & MoveQualityClassifier (Brilliant !! / Best ★ / Good ✓ / Premove ⚡)
 */
(function (root) {
  "use strict";

  const NS = (root.DuckChess = root.DuckChess || {});

  const MoveCategory = NS.MoveCategory || {
    BOOK: "BOOK",
    BRILLIANT: "BRILLIANT",
    BEST: "BEST",
    GOOD: "GOOD",
    PREMOVE: "PREMOVE"
  };

  const EvalType = NS.EvalType || {
    CP: "CP",
    MATE: "MATE"
  };

  function getChessPositionClass() {
    if (!NS.ChessPosition) {
      throw new Error("DuckChess.ChessPosition must be loaded before OpeningBook");
    }
    return NS.ChessPosition;
  }

  function ensurePosition(posOrFen) {
    const ChessPosition = getChessPositionClass();
    if (posOrFen instanceof ChessPosition) return posOrFen;
    if (typeof posOrFen === "string") return ChessPosition.fromFen(posOrFen);
    if (posOrFen && typeof posOrFen.fen === "string") return ChessPosition.fromFen(posOrFen.fen);
    return null;
  }

  // ============================================================================
  // 1. OpeningBook (25 White Openings + 22 Black Openings)
  // ============================================================================

  const WARNING_OPENING_KEYS = new Set(["alien_gambit", "bongcloud", "dog_gambit"]);
  WARNING_OPENING_KEYS.includes = function (key) {
    return WARNING_OPENING_KEYS.has(key);
  };

  const WHITE_OPENINGS = Object.freeze([
    Object.freeze({ label: "Không (Mặc định)", key: "" }),
    Object.freeze({ label: "Italian Game (1.e4 e5 2.Nf3 Nc6 3.Bc4)", key: "italian" }),
    Object.freeze({ label: "Ruy Lopez (1.e4 e5 2.Nf3 Nc6 3.Bb5)", key: "ruy_lopez" }),
    Object.freeze({ label: "Queen's Gambit (1.d4 d5 2.c4)", key: "queens_gambit" }),
    Object.freeze({ label: "London System (1.d4 ... 2.Bf4 3.e3)", key: "london" }),
    Object.freeze({ label: "English Opening (1.c4)", key: "english" }),
    Object.freeze({ label: "Vienna Game (1.e4 e5 2.Nc3)", key: "vienna" }),
    Object.freeze({ label: "Scotch Game (1.e4 e5 2.Nf3 Nc6 3.d4)", key: "scotch" }),
    Object.freeze({ label: "King's Gambit (1.e4 e5 2.f4)", key: "kings_gambit" }),
    Object.freeze({ label: "Evans Gambit (1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.b4)", key: "evans_gambit" }),
    Object.freeze({ label: "Four Knights — Tứ Mã (1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6)", key: "four_knights" }),
    Object.freeze({ label: "Ponziani Opening (1.e4 e5 2.Nf3 Nc6 3.c3)", key: "ponziani" }),
    Object.freeze({ label: "Sicilian Alapin (1.e4 c5 2.c3)", key: "alapin" }),
    Object.freeze({ label: "Smith-Morra Gambit (1.e4 c5 2.d4 cxd4 3.c3)", key: "smith_morra" }),
    Object.freeze({ label: "Grand Prix Attack (1.e4 c5 2.Nc3 ... 3.f4)", key: "grand_prix" }),
    Object.freeze({ label: "Catalan Opening (1.d4 Nf6 2.c4 e6 3.g3)", key: "catalan" }),
    Object.freeze({ label: "Jobava London (1.d4 ... 2.Nc3 3.Bf4)", key: "jobava_london" }),
    Object.freeze({ label: "Trompowsky Attack (1.d4 Nf6 2.Bg5)", key: "trompowsky" }),
    Object.freeze({ label: "Réti Opening (1.Nf3 d5 2.c4)", key: "reti" }),
    Object.freeze({ label: "King's Indian Attack (1.Nf3 ... 2.g3 3.Bg2)", key: "kia" }),
    Object.freeze({ label: "Nimzo-Larsen Attack (1.b3)", key: "nimzo_larsen" }),
    Object.freeze({ label: "Colle System (1.d4 d5 2.Nf3 Nf6 3.e3)", key: "colle_system" }),
    Object.freeze({ label: "⚠ Alien Gambit — Bắt Buộc Thí Mã (Ng5 → Nxf7!!)", key: "alien_gambit" }),
    Object.freeze({ label: "⚠ Bongcloud — Troll (1.e4 ... 2.Ke2)", key: "bongcloud" }),
    Object.freeze({ label: "⚠ Dog Gambit — Troll (1.c3 ... 2.Na3 3.Nc2)", key: "dog_gambit" })
  ]);

  const BLACK_OPENINGS = Object.freeze([
    Object.freeze({ label: "Không (Mặc định)", key: "" }),
    Object.freeze({ label: "Sicilian Defense (1.e4 c5)", key: "sicilian" }),
    Object.freeze({ label: "French Defense (1.e4 e6 2...d5)", key: "french" }),
    Object.freeze({ label: "Caro-Kann Defense (1.e4 c6 2...d5)", key: "caro_kann" }),
    Object.freeze({ label: "King's Indian Defense (1...Nf6 2...g6 3...Bg7)", key: "kings_indian" }),
    Object.freeze({ label: "Queen's Gambit Declined (1.d4 d5 2...e6)", key: "queens_gambit_declined" }),
    Object.freeze({ label: "Scandinavian Defense (1.e4 d5)", key: "scandinavian" }),
    Object.freeze({ label: "Pirc Defense (1...d6 2...Nf6 3...g6)", key: "pirc" }),
    Object.freeze({ label: "Sicilian Najdorf (1.e4 c5 ... 5...a6)", key: "sicilian_najdorf" }),
    Object.freeze({ label: "Sicilian Dragon — Con Rồng (1.e4 c5 ... 5...g6)", key: "sicilian_dragon" }),
    Object.freeze({ label: "Accelerated Dragon — Con Rồng Nhanh (1.e4 c5 2.Nf3 Nc6 3.d4 cxd4 4.Nxd4 g6)", key: "accelerated_dragon" }),
    Object.freeze({ label: "Petrov — Phòng thủ Nga (1.e4 e5 2.Nf3 Nf6)", key: "petrov" }),
    Object.freeze({ label: "Philidor Defense (1.e4 e5 2.Nf3 d6)", key: "philidor" }),
    Object.freeze({ label: "Stafford Gambit (1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nc6)", key: "stafford" }),
    Object.freeze({ label: "Alekhine Defense (1.e4 Nf6)", key: "alekhine" }),
    Object.freeze({ label: "Modern Defense (1.e4 g6 2.d4 Bg7)", key: "modern" }),
    Object.freeze({ label: "Slav Defense (1.d4 d5 2.c4 c6)", key: "slav" }),
    Object.freeze({ label: "Queen's Gambit Accepted (1.d4 d5 2.c4 dxc4)", key: "queens_gambit_accepted" }),
    Object.freeze({ label: "Nimzo-Indian Defense (1.d4 Nf6 2.c4 e6 3.Nc3 Bb4)", key: "nimzo_indian" }),
    Object.freeze({ label: "Grünfeld Defense (1.d4 Nf6 2.c4 g6 3.Nc3 d5)", key: "grunfeld" }),
    Object.freeze({ label: "Dutch Defense — Phòng thủ Hà Lan (1.d4 f5)", key: "dutch" }),
    Object.freeze({ label: "Budapest Gambit (1.d4 Nf6 2.c4 e5)", key: "budapest" })
  ]);

  const bongcloudReplies = ["e7e5", "c7c5", "e7e6", "c7c6", "d7d5", "g8f6", "b8c6", "g7g6", "d7d6"];
  const dogReplies = ["e7e5", "d7d5", "c7c5", "e7e6", "c7c6", "g8f6", "g7g6", "d7d6", "b8c6"];

  const alienGambitLines = [
    // 1. Witty_Alien's signature Caro-Kann Alien Gambit + Rxe6!! Immortal line
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "h7h6", "g5f7", "e8f7", "g1f3", "e7e6", "f1c4", "c6c5", "f3e5", "f7g8", "e1g1", "b8c6", "e5g6", "c5d4", "f1e1", "f8d6", "e1e6", "c8e6", "c4e6", "g8h7", "d1d3"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "h7h6", "g5f7", "e8f7", "g1f3", "e7e6", "f1c4", "f8d6", "e1g1", "h8e8", "f3e5", "f7g8", "f1e1"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "h7h6", "g5f7", "e8f7", "g1f3", "e7e6", "f1c4", "b8d7", "e1g1", "f8d6", "f1e1", "h8e8", "f3e5", "f7g8", "c1f4"],

    // 2. GothamChess 7...Bg4?? trap (#1 most common online blunder — wins Bishop)
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "h7h6", "g5f7", "e8f7", "g1f3", "c8g4", "f3e5", "f7g8", "e5g4", "f6g4", "d1g4"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "h7h6", "g5f7", "e8f7", "g1f3", "c8g4", "f3e5", "f7e8", "e5g4", "f6g4", "d1g4"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "h7h6", "g5f7", "e8f7", "g1f3", "c8g4", "f3e5", "f7e6", "f1c4", "f6d5", "d1g4"],

    // 3. GothamChess 7...Bf5 active Bishop refutation (8.Ne5+! 9.Bc4+! 10.g4! / 10.Qd3!)
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "h7h6", "g5f7", "e8f7", "g1f3", "c8f5", "f3e5", "f7g8", "f1c4", "e7e6", "g2g4", "f5e4", "c4e6", "g8h7", "g4g5"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "h7h6", "g5f7", "e8f7", "g1f3", "c8f5", "f3e5", "f7g8", "f1c4", "e7e6", "g2g4", "f5h7", "c4e6"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "h7h6", "g5f7", "e8f7", "g1f3", "c8f5", "f3e5", "f7g8", "f1c4", "g8h7", "d1d3", "d8c8", "c4f7"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "h7h6", "g5f7", "e8f7", "g1f3", "c8f5", "f3e5", "f7g8", "f1c4", "f6d5", "e1g1", "e7e6", "d1h5"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "h7h6", "g5f7", "e8f7", "g1f3", "c8f5", "f3e5", "f7e8", "f1c4", "e7e6", "g2g4", "f5h7", "c4e6"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "h7h6", "g5f7", "e8f7", "g1f3", "c8f5", "f3e5", "f7e6", "f1c4", "f6d5", "e1g1"],

    // 4. GothamChess 7...Nbd7 Turtle/Cocoon setup (8.Bd3! e6 9.O-O Bd6 10.Re1! -> Bxh6!!)
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "h7h6", "g5f7", "e8f7", "g1f3", "b8d7", "f1d3", "e7e6", "e1g1", "f8d6", "f1e1", "h8f8", "f3e5", "f7g8", "c2c4", "d6e5", "d4e5", "f6d5", "d1h5", "d8e8", "c1h6"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "h7h6", "g5f7", "e8f7", "g1f3", "b8d7", "f1d3", "e7e6", "e1g1", "f8d6", "f1e1", "h8e8", "f3e5", "f7g8", "c2c4", "d6e5", "d4e5"],

    // 5. Other 7th-move Black responses after 6.Nxf7!! Kxf7 7.Nf3
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "h7h6", "g5f7", "e8f7", "g1f3", "f7g8", "f1c4", "e7e6", "e1g1"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "h7h6", "g5f7", "e8f7", "g1f3", "f7g8", "f1c4", "f6d5", "f3e5"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "h7h6", "g5f7", "e8f7", "g1f3", "f7e8", "f3e5", "b8d7", "f1d3"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "h7h6", "g5f7", "e8f7", "g1f3", "g7g6", "f3e5", "f7g7", "f1c4"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "h7h6", "g5f7", "e8f7", "g1f3", "d8d5", "f3e5", "f7g8", "f1c4"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "h7h6", "g5f7", "e8f7", "g1f3", "c6c5", "f1c4", "e7e6", "f3e5", "f7g8", "e1g1"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "h7h6", "g5f7", "e8f7", "g1f3", "c8e6", "f3e5", "f7g8", "f1d3"],

    // 6. All other 5th-move Black replies after 4...Nf6 5.Ng5 -> ALWAYS 6.Nxf7!! (or 6.Bd2 -> 7.Nxf7!! vs Qa5+)
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "c8f5", "g5f7", "e8f7", "g1f3", "b8d7", "f1c4", "e7e6", "e1g1"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "c8g4", "g5f7", "g4d1", "f7d8", "e8d8", "e1d1"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "c8g4", "g5f7", "e8f7", "g1f3"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "e7e6", "g5f7", "e8f7", "g1f3", "f8d6", "f1d3", "h8e8", "f3e5", "f7g8", "e1g1"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "b8d7", "g5f7", "e8f7", "g1f3", "e7e6", "f1c4"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "g7g6", "g5f7", "e8f7", "f1c4", "f7g7", "g1f3"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "c6c5", "g5f7", "e8f7", "f1c4", "e7e6", "g1f3"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "d8d5", "g5f7", "d5f7", "g1f3"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "d8a5", "c1d2", "a5d5", "g5f7", "d5f7", "g1f3"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "d8a5", "c1d2", "h7h6", "g5f7", "e8f7", "f1c4"],

    // 7. Classical Caro-Kann (4...Bf5) & Karpov Caro-Kann (4...Nd7) -> 5.Ng5! -> Nxf7!! / Ne6!!
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "c8f5", "e4g5", "h7h6", "g5f7", "e8f7", "g1f3", "b8d7", "f1c4", "e7e6", "e1g1"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "c8f5", "e4g5", "g8f6", "g5f7", "e8f7", "g1f3", "e7e6", "f3e5", "f7g8", "f1c4"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "c8f5", "e4g5", "e7e6", "g5f7", "e8f7", "g1f3", "g8f6", "f3e5", "f7g8", "f1c4"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "c8f5", "e4g5", "b8d7", "g5f7", "e8f7", "f1c4", "e7e6", "g1f3"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "c8f5", "e4g5", "f5g6", "g5f7", "g6f7", "g1f3", "g8f6", "f1d3"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "b8d7", "e4g5", "g8f6", "g5f7", "e8f7", "g1f3", "e7e6", "f1c4"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "b8d7", "e4g5", "h7h6", "g5e6", "f7e6", "d1h5", "g7g6", "h5g6"],
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "b8d7", "e4g5", "e7e6", "g5f7", "e8f7", "g1f3", "g8f6", "f3g5", "f7g8", "f1c4"],

    // 8. Transposition support if player manually chose 3.Nd2
    ["e2e4", "c7c6", "d2d4", "d7d5", "b1d2", "d5e4", "d2e4", "g8f6", "e4g5", "h7h6", "g5f7", "e8f7", "g1f3"],

    // 9. French Defense (1...e6) -> French Alien Gambit Nxf7!!
    ["e2e4", "e7e6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "h7h6", "g5f7", "e8f7", "g1f3", "f8d6", "f1d3"],
    ["e2e4", "e7e6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "b8d7", "e4g5", "g8f6", "g5f7", "e8f7", "g1f3"],
    ["e2e4", "e7e6", "d2d4", "d7d5", "b1c3", "g8f6", "e4e5", "f6d7", "g1f3", "c7c5", "f3g5", "h7h6", "g5f7", "e8f7", "f1d3"],
    ["e2e4", "e7e6", "d2d4", "d7d5", "b1c3", "f8b4", "g1f3", "d5e4", "f3g5", "g8f6", "g5f7", "e8f7", "f1c4"],
    ["e2e4", "e7e6", "d2d4", "d7d5", "b1c3", "f8b4", "g1f3", "g8f6", "f3g5", "h7h6", "g5f7", "e8f7", "f1d3"],

    // 10. Open Game (1...e5) -> Fried Liver / Cochrane / Italian Alien Nxf7!!
    ["e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "g8f6", "f3g5", "d7d5", "e4d5", "f6d5", "g5f7", "e8f7", "d1f3", "f7e6", "b1c3"],
    ["e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "g8f6", "f3g5", "d7d5", "e4d5", "c6a5", "g5f7", "e8f7", "c4b3"],
    ["e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "g8f6", "f3g5", "f8c5", "g5f7", "c5f2", "e1f2", "f6e4", "f2g1"],
    ["e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "g8f6", "f3g5", "h7h6", "g5f7", "d8e7", "f7h8"],
    ["e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "f8c5", "d2d3", "g8f6", "f3g5", "e8g8", "g5f7", "f8f7", "c4f7", "g8f7"],
    ["e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "f8c5", "d2d3", "d7d6", "f3g5", "g8h6", "g5f7", "h6f7", "c4f7", "e8f7"],
    ["e2e4", "e7e5", "g1f3", "g8f6", "f3e5", "d7d6", "e5f7", "e8f7", "f1c4", "c8e6", "c4e6", "f7e6", "d2d4"],
    ["e2e4", "e7e5", "g1f3", "g8f6", "f3e5", "b8c6", "e5f7", "e8f7", "f1c4"],
    ["e2e4", "e7e5", "g1f3", "g8f6", "f3e5", "f6e4", "e5f7", "d8e7", "f7h8"],
    ["e2e4", "e7e5", "g1f3", "d7d6", "d2d4", "e5d4", "f3g5", "g8f6", "g5f7", "e8f7", "f1c4"],
    ["e2e4", "e7e5", "g1f3", "d7d6", "d2d4", "g8f6", "f3g5", "h7h6", "g5f7", "e8f7", "f1c4"],

    // 11. Sicilian Defense (1...c5) -> Sicilian Alien Nxf7!!
    ["e2e4", "c7c5", "g1f3", "b8c6", "d2d4", "c5d4", "f3g5", "h7h6", "g5f7", "e8f7", "f1c4", "e7e6", "e1g1"],
    ["e2e4", "c7c5", "g1f3", "b8c6", "d2d4", "c5d4", "f3g5", "g8f6", "g5f7", "e8f7", "f1c4", "e7e6", "e1g1"],
    ["e2e4", "c7c5", "g1f3", "b8c6", "d2d4", "c5d4", "f3g5", "e7e6", "g5f7", "e8f7", "f1d3"],
    ["e2e4", "c7c5", "g1f3", "d7d6", "d2d4", "c5d4", "f3g5", "g8f6", "g5f7", "e8f7", "f1c4", "e7e6", "e1g1"],
    ["e2e4", "c7c5", "g1f3", "d7d6", "d2d4", "c5d4", "f3g5", "h7h6", "g5f7", "e8f7", "f1c4"],
    ["e2e4", "c7c5", "g1f3", "e7e6", "d2d4", "c5d4", "f3g5", "h7h6", "g5f7", "e8f7", "f1d3"],
    ["e2e4", "c7c5", "g1f3", "e7e6", "d2d4", "c5d4", "f3g5", "g8f6", "g5f7", "e8f7", "f1d3"],

    // 12. Scandinavian (1...d5), Pirc (1...d6), Modern (1...g6), Alekhine (1...Nf6), Nimzowitsch (1...Nc6)
    ["e2e4", "d7d5", "e4d5", "d8d5", "b1c3", "d5a5", "d2d4", "g8f6", "g1f3", "c7c6", "f3g5", "h7h6", "g5f7", "e8f7", "f1c4"],
    ["e2e4", "d7d5", "e4d5", "d8d5", "b1c3", "d5d8", "d2d4", "g8f6", "g1f3", "c7c6", "f3g5", "h7h6", "g5f7", "e8f7", "f1c4"],
    ["e2e4", "d7d5", "e4d5", "g8f6", "b1c3", "f6d5", "g1f3", "c8f5", "f3g5", "h7h6", "g5f7", "e8f7", "f1c4"],
    ["e2e4", "d7d6", "d2d4", "g8f6", "b1c3", "g7g6", "g1f3", "f8g7", "f3g5", "h7h6", "g5f7", "e8f7", "f1c4"],
    ["e2e4", "g7g6", "d2d4", "f8g7", "g1f3", "d7d6", "f3g5", "h7h6", "g5f7", "e8f7", "f1c4"],
    ["e2e4", "g8f6", "b1c3", "d7d5", "e4d5", "f6d5", "g1f3", "c8f5", "f3g5", "h7h6", "g5f7", "e8f7", "f1c4"],
    ["e2e4", "b8c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "g8f6", "e4g5", "h7h6", "g5f7", "e8f7", "g1f3"]
  ];

  const whiteLines = {
    italian: [
      ["e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "f8c5", "c2c3", "g8f6", "d2d4"],
      ["e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "f8c5", "d2d3", "g8f6", "e1g1"],
      ["e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "g8f6", "d2d3", "f8c5", "c2c3"],
      ["e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "g8f6", "f3g5", "d7d5", "e4d5"],
      ["e2e4", "e7e5", "g1f3", "d7d6", "f1c4", "f8e7", "d2d4"],
      ["e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "f8e7", "d2d4"]
    ],
    ruy_lopez: [
      ["e2e4", "e7e5", "g1f3", "b8c6", "f1b5", "a7a6", "b5a4", "g8f6", "e1g1", "f8e7", "f1e1"],
      ["e2e4", "e7e5", "g1f3", "b8c6", "f1b5", "a7a6", "b5a4", "d7d6", "c2c3"],
      ["e2e4", "e7e5", "g1f3", "b8c6", "f1b5", "g8f6", "e1g1", "f6e4", "d2d4"],
      ["e2e4", "e7e5", "g1f3", "b8c6", "f1b5", "d7d6", "d2d4"],
      ["e2e4", "e7e5", "g1f3", "b8c6", "f1b5", "f8c5", "c2c3"]
    ],
    queens_gambit: [
      ["d2d4", "d7d5", "c2c4", "e7e6", "b1c3", "g8f6", "c1g5", "f8e7", "e2e3"],
      ["d2d4", "d7d5", "c2c4", "e7e6", "b1c3", "g8f6", "c4d5", "e6d5", "c1g5"],
      ["d2d4", "d7d5", "c2c4", "c7c6", "g1f3", "g8f6", "b1c3"],
      ["d2d4", "d7d5", "c2c4", "c7c6", "b1c3", "g8f6", "g1f3"],
      ["d2d4", "d7d5", "c2c4", "d5c4", "g1f3", "g8f6", "e2e3"],
      ["d2d4", "d7d5", "c2c4", "d5c4", "e2e3", "g8f6", "f1c4"],
      ["d2d4", "g8f6", "c2c4", "e7e6", "b1c3"],
      ["d2d4", "g8f6", "c2c4", "g7g6", "b1c3"]
    ],
    london: [
      ["d2d4", "d7d5", "c1f4", "g8f6", "e2e3", "e7e6", "g1f3", "f8d6", "f4g3"],
      ["d2d4", "d7d5", "c1f4", "c7c5", "e2e3", "b8c6", "c2c3"],
      ["d2d4", "d7d5", "c1f4", "c7c5", "c2c3", "b8c6", "e2e3"],
      ["d2d4", "g8f6", "c1f4", "g7g6", "e2e3", "f8g7", "g1f3"],
      ["d2d4", "g8f6", "c1f4", "e7e6", "e2e3", "d7d5", "g1f3"],
      ["d2d4", "g8f6", "c1f4", "d7d5", "e2e3"]
    ],
    english: [
      ["c2c4", "e7e5", "b1c3", "g8f6", "g2g3", "f8b4", "f1g2"],
      ["c2c4", "e7e5", "b1c3", "b8c6", "g2g3", "g7g6", "f1g2"],
      ["c2c4", "c7c5", "b1c3", "b8c6", "g2g3", "g7g6", "f1g2"],
      ["c2c4", "g8f6", "b1c3", "e7e6", "g1f3"],
      ["c2c4", "e7e6", "b1c3", "d7d5", "d2d4"]
    ],
    vienna: [
      ["e2e4", "e7e5", "b1c3", "g8f6", "f1c4", "f6e4", "d1h5"],
      ["e2e4", "e7e5", "b1c3", "g8f6", "f2f4", "d7d5", "f4e5"],
      ["e2e4", "e7e5", "b1c3", "b8c6", "f1c4", "f8c5", "d1g4"],
      ["e2e4", "e7e5", "b1c3", "f8c5", "f1c4", "g8f6", "d2d3"]
    ],
    scotch: [
      ["e2e4", "e7e5", "g1f3", "b8c6", "d2d4", "e5d4", "f3d4", "f8c5", "c1e3"],
      ["e2e4", "e7e5", "g1f3", "b8c6", "d2d4", "e5d4", "f3d4", "f8c5", "d4c6"],
      ["e2e4", "e7e5", "g1f3", "b8c6", "d2d4", "e5d4", "f3d4", "g8f6", "d4c6"]
    ],
    kings_gambit: [
      ["e2e4", "e7e5", "f2f4", "e5f4", "g1f3", "g7g5"],
      ["e2e4", "e7e5", "f2f4", "e5f4", "f1c4", "g8f6"]
    ],
    evans_gambit: [
      ["e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "f8c5", "b2b4", "c5b4"],
      ["e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "f8c5", "b2b4", "c5b6", "d2d4"]
    ],
    four_knights: [
      ["e2e4", "e7e5", "g1f3", "b8c6", "b1c3", "g8f6", "f1b5", "f8b4"],
      ["e2e4", "e7e5", "g1f3", "b8c6", "b1c3", "g8f6", "d2d4", "e5d4"]
    ],
    ponziani: [
      ["e2e4", "e7e5", "g1f3", "b8c6", "c2c3", "g8f6"],
      ["e2e4", "e7e5", "g1f3", "b8c6", "c2c3", "f8c5"]
    ],
    alapin: [
      ["e2e4", "c7c5", "c2c3", "g8f6", "e4e5", "f6d5"],
      ["e2e4", "c7c5", "c2c3", "d7d5", "e4d5", "d8d5"]
    ],
    smith_morra: [
      ["e2e4", "c7c5", "d2d4", "c5d4", "c2c3", "d4c3", "b1c3", "b8c6"],
      ["e2e4", "c7c5", "d2d4", "c5d4", "c2c3", "d4c3", "b1c3", "d7d6"]
    ],
    grand_prix: [
      ["e2e4", "c7c5", "b1c3", "d7d6", "f2f4", "g8f6"],
      ["e2e4", "c7c5", "b1c3", "b8c6", "f2f4", "g7g6"]
    ],
    catalan: [
      ["d2d4", "g8f6", "c2c4", "e7e6", "g2g3", "d7d5", "f1g2", "f8e7"],
      ["d2d4", "g8f6", "c2c4", "e7e6", "g2g3", "d7d5", "f1g2", "d5c4"]
    ],
    jobava_london: [
      ["d2d4", "g8f6", "b1c3", "d7d5", "c1f4", "c7c6"],
      ["d2d4", "g8f6", "b1c3", "e7e6", "c1f4", "d7d5"]
    ],
    trompowsky: [
      ["d2d4", "g8f6", "c1g5", "d7d5", "e2e3", "c7c5"],
      ["d2d4", "g8f6", "c1g5", "f6e4", "g5h4", "d7d5"]
    ],
    reti: [
      ["g1f3", "d7d5", "c2c4", "d5d4", "b2b4", "g8f6"],
      ["g1f3", "d7d5", "c2c4", "e7e6", "g2g3", "g8f6"]
    ],
    kia: [
      ["g1f3", "d7d5", "g2g3", "g8f6", "f1g2", "e7e6"],
      ["g1f3", "g8f6", "g2g3", "g7g6", "f1g2", "f8g7"]
    ],
    nimzo_larsen: [
      ["b2b3", "d7d5", "c1b2", "g8f6", "g1f3", "e7e6"],
      ["b2b3", "e7e5", "c1b2", "b8c6", "g1f3", "f8d6"]
    ],
    colle_system: [
      ["d2d4", "d7d5", "g1f3", "g8f6", "e2e3", "e7e6", "f1d3", "c7c5", "c2c3", "b8c6", "b1d2"],
      ["d2d4", "g8f6", "g1f3", "d7d5", "e2e3", "c7c5", "c2c3", "b8c6", "f1d3"],
      ["d2d4", "d7d5", "g1f3", "c7c5", "e2e3", "b8c6", "c2c3", "g8f6", "f1d3"]
    ],
    alien_gambit: alienGambitLines,
    bongcloud: bongcloudReplies
      .map((reply) => ["e2e4", reply, "e1e2"])
      .concat([
        ["e2e4", "e7e5", "e1e2", "b8c6", "e2e3", "g8f6", "d2d3"],
        ["e2e4", "e7e5", "e1e2", "g8f6", "e2e3", "b8c6", "d2d3"],
        ["e2e4", "e7e5", "e1e2", "d7d5", "e4d5", "d8d5", "e2e1"]
      ]),
    dog_gambit: dogReplies
      .map((reply) => ["c2c3", reply, "b1a3"])
      .concat([
        ["c2c3", "e7e5", "b1a3", "d7d5", "a3c2", "g8f6", "d2d4"],
        ["c2c3", "e7e5", "b1a3", "g8f6", "a3c2", "b8c6", "d2d4"],
        ["c2c3", "e7e5", "b1a3", "b8c6", "a3c2", "g8f6", "d2d4"],
        ["c2c3", "d7d5", "b1a3", "e7e5", "a3c2", "g8f6", "d2d4"],
        ["c2c3", "d7d5", "b1a3", "g8f6", "a3c2", "c7c5", "d2d4"],
        ["c2c3", "c7c5", "b1a3", "b8c6", "a3c2", "g8f6", "d2d4"],
        ["c2c3", "g8f6", "b1a3", "d7d5", "a3c2", "c7c5", "d2d4"],
        ["c2c3", "g8f6", "b1a3", "e7e5", "a3c2", "b8c6", "d2d4"]
      ])
  };

  const blackLines = {
    sicilian: [
      ["e2e4", "c7c5", "g1f3", "d7d6", "d2d4", "c5d4", "f3d4", "g8f6", "b1c3", "a7a6"],
      ["e2e4", "c7c5", "g1f3", "b8c6", "d2d4", "c5d4", "f3d4", "g8f6"],
      ["e2e4", "c7c5", "b1c3", "b8c6", "g2g3", "g7g6"]
    ],
    french: [
      ["e2e4", "e7e6", "d2d4", "d7d5", "b1c3", "g8f6"],
      ["e2e4", "e7e6", "d2d4", "d7d5", "e4e5", "c7c5"],
      ["e2e4", "e7e6", "d2d4", "d7d5", "e4d5", "e6d5"]
    ],
    caro_kann: [
      ["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "c8f5"],
      ["e2e4", "c7c6", "d2d4", "d7d5", "e4e5", "c8f5"],
      ["e2e4", "c7c6", "d2d4", "d7d5", "e4d5", "c6d5"]
    ],
    kings_indian: [
      ["d2d4", "g8f6", "c2c4", "g7g6", "b1c3", "f8g7", "e2e4", "d7d6", "g1f3", "e8g8"],
      ["c2c4", "g8f6", "b1c3", "g7g6", "d2d4", "f8g7"]
    ],
    queens_gambit_declined: [
      ["d2d4", "d7d5", "c2c4", "e7e6", "b1c3", "g8f6", "c1g5", "f8e7", "e2e3", "e8g8"],
      ["d2d4", "d7d5", "g1f3", "g8f6", "c2c4", "e7e6"]
    ],
    scandinavian: [
      ["e2e4", "d7d5", "e4d5", "d8d5", "b1c3", "d5a5"],
      ["e2e4", "d7d5", "e4d5", "g8f6"]
    ],
    pirc: [
      ["e2e4", "d7d6", "d2d4", "g8f6", "b1c3", "g7g6", "g1f3", "f8g7"]
    ],
    sicilian_najdorf: [
      ["e2e4", "c7c5", "g1f3", "d7d6", "d2d4", "c5d4", "f3d4", "g8f6", "b1c3", "a7a6"],
      ["e2e4", "c7c5", "g1f3", "d7d6", "d2d4", "c5d4", "f3d4", "g8f6", "b1c3", "e7e5"]
    ],
    sicilian_dragon: [
      ["e2e4", "c7c5", "g1f3", "d7d6", "d2d4", "c5d4", "f3d4", "g8f6", "b1c3", "g7g6", "c1e3", "f8g7"],
      ["e2e4", "c7c5", "g1f3", "d7d6", "d2d4", "c5d4", "f3d4", "g8f6", "b1c3", "g7g6", "f1e2", "f8g7"]
    ],
    accelerated_dragon: [
      ["e2e4", "c7c5", "g1f3", "b8c6", "d2d4", "c5d4", "f3d4", "g7g6", "b1c3", "f8g7"],
      ["e2e4", "c7c5", "g1f3", "b8c6", "d2d4", "c5d4", "f3d4", "g7g6", "c2c4", "f8g7"]
    ],
    petrov: [
      ["e2e4", "e7e5", "g1f3", "g8f6", "f3e5", "d7d6"],
      ["e2e4", "e7e5", "g1f3", "g8f6", "f3e5", "d8e7"]
    ],
    philidor: [
      ["e2e4", "e7e5", "g1f3", "d7d6", "d2d4", "e5d4"],
      ["e2e4", "e7e5", "g1f3", "d7d6", "f1c4", "c7c6"]
    ],
    stafford: [
      ["e2e4", "e7e5", "g1f3", "g8f6", "f3e5", "b8c6", "e5c6", "d7c6"],
      ["e2e4", "e7e5", "g1f3", "g8f6", "f3e5", "b8c6", "d2d4", "d7d6"]
    ],
    alekhine: [
      ["e2e4", "g8f6", "e4e5", "f6d5", "d2d4", "d7d6"],
      ["e2e4", "g8f6", "e4e5", "f6d5", "g1f3", "d7d6"]
    ],
    modern: [
      ["e2e4", "g7g6", "d2d4", "f8g7", "b1c3", "d7d6"],
      ["e2e4", "g7g6", "d2d4", "f8g7", "g1f3", "d7d6"]
    ],
    slav: [
      ["d2d4", "d7d5", "c2c4", "c7c6", "g1f3", "g8f6"],
      ["d2d4", "d7d5", "c2c4", "c7c6", "b1c3", "g8f6"]
    ],
    queens_gambit_accepted: [
      ["d2d4", "d7d5", "c2c4", "d5c4", "e2e3", "g8f6"],
      ["d2d4", "d7d5", "c2c4", "d5c4", "g1f3", "g8f6"]
    ],
    nimzo_indian: [
      ["d2d4", "g8f6", "c2c4", "e7e6", "b1c3", "f8b4", "e2e3", "e8g8"],
      ["d2d4", "g8f6", "c2c4", "e7e6", "b1c3", "f8b4", "a2a3", "b4c3"]
    ],
    grunfeld: [
      ["d2d4", "g8f6", "c2c4", "g7g6", "b1c3", "d7d5", "c4d5", "f6d5"],
      ["d2d4", "g8f6", "c2c4", "g7g6", "b1c3", "d7d5", "e2e4", "d5e4"]
    ],
    dutch: [
      ["d2d4", "f7f5", "c2c4", "g8f6", "b1c3", "e7e6"],
      ["d2d4", "f7f5", "g1f3", "g8f6", "g2g3", "e7e6"]
    ],
    budapest: [
      ["d2d4", "g8f6", "c2c4", "e7e5", "d4e5", "f6g4"],
      ["d2d4", "g8f6", "c2c4", "e7e5", "d4e5", "f6e4"]
    ]
  };

  let whiteBookCache = null;
  let blackBookCache = null;

  function buildBook(linesByOpening) {
    const ChessPosition = getChessPositionClass();
    const book = new Map();
    const keys = Object.keys(linesByOpening);
    for (let k = 0; k < keys.length; k++) {
      const openingKey = keys[k];
      const moveLines = linesByOpening[openingKey];
      const positions = new Map();
      for (let i = 0; i < moveLines.length; i++) {
        const line = moveLines[i];
        let pos = ChessPosition.start();
        for (let j = 0; j < line.length; j++) {
          const uci = line[j];
          const posKey = pos.posKey();
          const move = pos.parseUciMove(uci);
          if (!move) break;
          if (!positions.has(posKey)) {
            positions.set(posKey, uci);
          }
          pos = pos.applyMove(move);
        }
      }
      book.set(openingKey, positions);
    }
    return book;
  }

  function getWhiteBook() {
    if (!whiteBookCache) whiteBookCache = buildBook(whiteLines);
    return whiteBookCache;
  }

  function getBlackBook() {
    if (!blackBookCache) blackBookCache = buildBook(blackLines);
    return blackBookCache;
  }

  const ALIEN_BRILLIANT_SAC_MOVES = new Set([
    "g5f7", "e5f7", "g5e6", "e1e6", "c1h6", "c4f7"
  ]);

  function classifyBookGuidance(pos, move, uci, openingKey) {
    if (openingKey === "alien_gambit") {
      const piece = pos.pieceAt(move.from);
      if ((piece === "N" && move.to === 53) || uci === "g5f7" || uci === "e5f7") {
        return {
          category: MoveCategory.BRILLIANT,
          reason: "Alien Gambit · Bắt buộc thí Mã f7!!"
        };
      }
      if ((piece === "N" && move.to === 44) || uci === "g5e6") {
        return {
          category: MoveCategory.BRILLIANT,
          reason: "Alien Gambit · Bắt buộc thí Mã e6!!"
        };
      }
      if (ALIEN_BRILLIANT_SAC_MOVES.has(uci) || (uci === "c4e6" && pos.pieceAt(44) === "p")) {
        return {
          category: MoveCategory.BRILLIANT,
          reason: "Alien Gambit · Bắt buộc thí Mã f7!!"
        };
      }
      return {
        category: MoveCategory.BOOK,
        reason: "Chỉ dẫn Alien Gambit"
      };
    }
    return {
      category: MoveCategory.BOOK,
      reason: "Trong sách khai cuộc"
    };
  }

  function countWhiteKnights(pos) {
    let count = 0;
    for (let sq = 0; sq < 64; sq++) {
      if (pos.pieceAt(sq) === "N") count++;
    }
    return count;
  }

  function isAttackedByBlackPawn(pos, sq) {
    const r = sq >> 3;
    const f = sq & 7;
    if (r + 1 <= 7) {
      if (f - 1 >= 0 && pos.pieceAt(((r + 1) << 3) + (f - 1)) === "p") return true;
      if (f + 1 < 8 && pos.pieceAt(((r + 1) << 3) + (f + 1)) === "p") return true;
    }
    return false;
  }

  function isAttackedByBlackNonQueen(pos, sq) {
    if (isAttackedByBlackPawn(pos, sq)) return true;
    const r = sq >> 3;
    const f = sq & 7;

    const knightDeltas = [
      [-2, -1], [-2, 1], [-1, -2], [-1, 2],
      [1, -2], [1, 2], [2, -1], [2, 1]
    ];
    for (let i = 0; i < 8; i++) {
      const nr = r + knightDeltas[i][0];
      const nf = f + knightDeltas[i][1];
      if (nr >= 0 && nr <= 7 && nf >= 0 && nf <= 7 && pos.pieceAt((nr << 3) + nf) === "n") {
        return true;
      }
    }

    for (let dr = -1; dr <= 1; dr++) {
      for (let df = -1; df <= 1; df++) {
        if (dr === 0 && df === 0) continue;
        const nr = r + dr;
        const nf = f + df;
        if (nr >= 0 && nr <= 7 && nf >= 0 && nf <= 7 && pos.pieceAt((nr << 3) + nf) === "k") {
          return true;
        }
      }
    }

    const ortho = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    for (let i = 0; i < 4; i++) {
      let nr = r + ortho[i][0];
      let nf = f + ortho[i][1];
      while (nr >= 0 && nr <= 7 && nf >= 0 && nf <= 7) {
        const p = pos.pieceAt((nr << 3) + nf);
        if (p !== ".") {
          if (p === "r") return true;
          break;
        }
        nr += ortho[i][0];
        nf += ortho[i][1];
      }
    }

    const diag = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
    for (let i = 0; i < 4; i++) {
      let nr = r + diag[i][0];
      let nf = f + diag[i][1];
      while (nr >= 0 && nr <= 7 && nf >= 0 && nf <= 7) {
        const p = pos.pieceAt((nr << 3) + nf);
        if (p !== ".") {
          if (p === "b") return true;
          break;
        }
        nr += diag[i][0];
        nf += diag[i][1];
      }
    }
    return false;
  }

  function isSafeAlienLaunchpad(pos, mv) {
    const after = pos.applyMove(mv);
    const dst = mv.to;
    if (!after.isAttackedBy(dst, false)) return true;
    return !isAttackedByBlackNonQueen(after, dst) && after.isAttackedBy(dst, true);
  }

  function isSafeSetupMove(pos, mv) {
    const movedPiece = pos.pieceAt(mv.from);
    const captured = pos.pieceAt(mv.to);
    const after = pos.applyMove(mv);
    const dst = mv.to;
    if (!after.isAttackedBy(dst, false)) return true;
    if (movedPiece === "P") {
      return captured !== "." || after.isAttackedBy(dst, true);
    }
    if (isAttackedByBlackPawn(after, dst)) return false;
    return captured !== "." || after.isAttackedBy(dst, true) || !isAttackedByBlackNonQueen(after, dst);
  }

  function findDynamicAlienGambitMove(rawPos) {
    const pos = ensurePosition(rawPos);
    if (!pos || !pos.whiteToMove || pos.fullmoveNumber > 12) return null;
    const occupiedCount = pos.occupiedCount();
    if (occupiedCount < 26) return null;

    const legal = pos.legalMoves();
    if (legal.length === 0) return null;

    const legalByUci = new Map();
    for (let i = 0; i < legal.length; i++) {
      legalByUci.set(legal[i].uci(), legal[i]);
    }

    const whiteKnights = countWhiteKnights(pos);
    const blackKingSq = pos.kingSquare(false);
    const sacrificePending =
      whiteKnights >= 2 &&
      occupiedCount >= 27 &&
      (blackKingSq === 60 || pos.pieceAt(53) === "p");

    if (!sacrificePending) {
      if (whiteKnights === 1 && pos.fullmoveNumber <= 10 && pos.pieceAt(6) === "N" && !pos.isInCheck(true)) {
        const nf3 = legalByUci.get("g1f3");
        if (nf3 && isSafeSetupMove(pos, nf3)) {
          return { uci: "g1f3", category: MoveCategory.BOOK, reason: "Chỉ dẫn Alien Gambit" };
        }
      }
      return null;
    }

    // 1. MANDATORY KNIGHT SACRIFICE ON f7 (sq 53)!
    for (let i = 0; i < legal.length; i++) {
      const m = legal[i];
      if (pos.pieceAt(m.from) === "N" && m.to === 53) {
        return {
          uci: m.uci(),
          category: MoveCategory.BRILLIANT,
          reason: "Alien Gambit · Bắt buộc thí Mã f7!!"
        };
      }
    }

    // 2. Alternative Knight sacrifice on e6 (sq 44) / h7 (sq 55) if Knight is already on g5 (sq 38)
    if (pos.pieceAt(38) === "N") {
      if (legalByUci.has("g5e6")) {
        return {
          uci: "g5e6",
          category: MoveCategory.BRILLIANT,
          reason: "Alien Gambit · Bắt buộc thí Mã e6!!"
        };
      }
      if (legalByUci.has("g5h7") && pos.pieceAt(55) !== ".") {
        return {
          uci: "g5h7",
          category: MoveCategory.BRILLIANT,
          reason: "Alien Gambit · Bắt buộc thí Mã h7!!"
        };
      }
    }

    // 3. If in check while a Knight is poised on g5 (38) or e5 (36), answer check without retreating that Knight
    if (pos.isInCheck(true) && (pos.pieceAt(38) === "N" || pos.pieceAt(36) === "N")) {
      const checkReplies = ["c1d2", "c2c3", "b1c3", "f1e2", "d1d2"];
      for (let i = 0; i < checkReplies.length; i++) {
        const pref = checkReplies[i];
        if (legalByUci.has(pref)) {
          return { uci: pref, category: MoveCategory.BOOK, reason: "Chỉ dẫn Alien Gambit" };
        }
      }
      for (let i = 0; i < legal.length; i++) {
        if (legal[i].from !== 38 && legal[i].from !== 36) {
          return { uci: legal[i].uci(), category: MoveCategory.BOOK, reason: "Chỉ dẫn Alien Gambit" };
        }
      }
    }

    // 4. Jump a Knight to Launchpad g5 (sq 38) or e5 (sq 36) -> 1 move away from Nxf7!!
    const launchCandidates = ["e4g5", "f3g5", "h3g5", "f3e5", "c4e5", "d3e5", "g4e5"];
    for (let i = 0; i < launchCandidates.length; i++) {
      const uci = launchCandidates[i];
      const mv = legalByUci.get(uci);
      if (mv && pos.pieceAt(mv.from) === "N" && isSafeAlienLaunchpad(pos, mv)) {
        return { uci: uci, category: MoveCategory.BOOK, reason: "Chỉ dẫn Alien Gambit · Đưa Mã dọa thí f7" };
      }
    }
    for (let i = 0; i < legal.length; i++) {
      const mv = legal[i];
      if (pos.pieceAt(mv.from) === "N" && (mv.to === 38 || mv.to === 36) && isSafeAlienLaunchpad(pos, mv)) {
        return { uci: mv.uci(), category: MoveCategory.BOOK, reason: "Chỉ dẫn Alien Gambit · Đưa Mã dọa thí f7" };
      }
    }

    // 5. Fastest setup moves toward Ng5 / Ne5 -> Nxf7!!
    const e2e4 = legalByUci.get("e2e4");
    if (e2e4 && isSafeSetupMove(pos, e2e4)) {
      return { uci: "e2e4", category: MoveCategory.BOOK, reason: "Chỉ dẫn Alien Gambit" };
    }
    const centerKnights = ["c3e4", "d2e4", "f3e4"];
    for (let i = 0; i < centerKnights.length; i++) {
      const uci = centerKnights[i];
      const mv = legalByUci.get(uci);
      if (mv && pos.pieceAt(mv.from) === "N" && isSafeSetupMove(pos, mv)) {
        return { uci: uci, category: MoveCategory.BOOK, reason: "Chỉ dẫn Alien Gambit" };
      }
    }
    if (pos.pieceAt(11) === "P" && pos.pieceAt(35) === "p" && legalByUci.has("e4d5")) {
      return { uci: "e4d5", category: MoveCategory.BOOK, reason: "Chỉ dẫn Alien Gambit" };
    }
    const setupOrder = ["d2d4", "g1f3", "b1c3", "f1c4", "d2d3", "b1d2", "f1d3"];
    for (let i = 0; i < setupOrder.length; i++) {
      const uci = setupOrder[i];
      const mv = legalByUci.get(uci);
      if (mv && isSafeSetupMove(pos, mv)) {
        return { uci: uci, category: MoveCategory.BOOK, reason: "Chỉ dẫn Alien Gambit" };
      }
    }

    // 6. Forced Troll Knight Sacrifice Breaker against anti-g5/e5 pawn walls
    for (let i = 0; i < legal.length; i++) {
      const mv = legal[i];
      if (pos.pieceAt(mv.from) === "N" && (mv.to === 43 || mv.to === 45) && pos.applyMove(mv).isInCheck(false)) {
        return { uci: mv.uci(), category: MoveCategory.BRILLIANT, reason: "Alien Gambit · Bắt buộc lao Mã thí!!" };
      }
    }
    for (let i = 0; i < legal.length; i++) {
      const mv = legal[i];
      if (pos.pieceAt(mv.from) === "N" && (mv.to === 36 || mv.to === 38)) {
        return { uci: mv.uci(), category: MoveCategory.BRILLIANT, reason: "Alien Gambit · Bắt buộc lao Mã thí!!" };
      }
    }

    return null;
  }

  function preferredOpeningMoves(rawPos, openingKey) {
    if (!openingKey) return [];
    const pos = ensurePosition(rawPos);
    if (!pos || pos.fullmoveNumber > 16) return [];

    const book = pos.whiteToMove ? getWhiteBook() : getBlackBook();
    const openingMap = book.get(openingKey);
    const uci = openingMap ? openingMap.get(pos.posKey()) : null;
    if (uci && pos.parseUciMove(uci)) {
      return [uci];
    }

    if (openingKey === "alien_gambit" && pos.whiteToMove) {
      const dyn = findDynamicAlienGambitMove(pos);
      if (dyn) return [dyn.uci];
    }

    return [];
  }

  function applyOpeningPreference(rawPos, suggestions, openingKey) {
    const list = Array.isArray(suggestions) ? suggestions : [];
    if (!openingKey) return list;
    const pos = ensurePosition(rawPos);
    if (!pos) return list;

    const byMove = new Map();
    for (let i = 0; i < list.length; i++) {
      if (list[i] && list[i].move) byMove.set(list[i].move, list[i]);
    }
    const fallbackEval = list.length > 0 ? list[0].evaluation : null;

    // 1. Exact single-arrow book guidance (up to Move 16)
    if (pos.fullmoveNumber <= 16) {
      const book = pos.whiteToMove ? getWhiteBook() : getBlackBook();
      const openingMap = book.get(openingKey);
      const uci = openingMap ? openingMap.get(pos.posKey()) : null;
      if (uci) {
        const move = pos.parseUciMove(uci);
        if (move) {
          const existing = byMove.get(uci);
          const classified = classifyBookGuidance(pos, move, uci, openingKey);
          return [
            {
              move: uci,
              san: existing && existing.san ? existing.san : pos.toSan(move),
              displayMove: pos.toDisplayMove(move),
              category: classified.category,
              evaluation: existing && existing.evaluation ? existing.evaluation : fallbackEval,
              depth: existing ? existing.depth : 0,
              lossCp: existing ? existing.lossCp : 0,
              reason: classified.reason,
              pv: existing && Array.isArray(existing.pv) && existing.pv.length > 0 ? existing.pv.slice() : [uci]
            }
          ];
        }
      }
    }

    // 2. Mandatory Alien Gambit Knight-Sacrifice Guide when opponent deviates off-book
    if (openingKey === "alien_gambit" && pos.whiteToMove) {
      const dyn = findDynamicAlienGambitMove(pos);
      if (dyn) {
        const move = pos.parseUciMove(dyn.uci);
        if (move) {
          const existing = byMove.get(dyn.uci);
          return [
            {
              move: dyn.uci,
              san: existing && existing.san ? existing.san : pos.toSan(move),
              displayMove: pos.toDisplayMove(move),
              category: dyn.category,
              evaluation: existing && existing.evaluation ? existing.evaluation : fallbackEval,
              depth: existing ? existing.depth : 0,
              lossCp: existing ? existing.lossCp : 0,
              reason: dyn.reason,
              pv: existing && Array.isArray(existing.pv) && existing.pv.length > 0 ? existing.pv.slice() : [dyn.uci]
            }
          ];
        }
      }

      if (pos.fullmoveNumber <= 10 && pos.occupiedCount() >= 24 && list.length > 0) {
        return [list[0]];
      }
    }

    return list;
  }

  const OpeningBook = Object.freeze({
    WARNING_OPENING_KEYS: WARNING_OPENING_KEYS,
    WHITE_OPENINGS: WHITE_OPENINGS,
    BLACK_OPENINGS: BLACK_OPENINGS,
    allWhiteLines: function () { return whiteLines; },
    allBlackLines: function () { return blackLines; },
    preferredOpeningMoves: preferredOpeningMoves,
    applyOpeningPreference: applyOpeningPreference,
    findDynamicAlienGambitMove: findDynamicAlienGambitMove
  });

  // ============================================================================
  // 2. MoveQualityClassifier
  // ============================================================================

  const PIECE_VALUES = {
    p: 1,
    n: 3,
    b: 3,
    r: 5,
    q: 9,
    k: 20
  };

  function makePairResult(firstKey, firstVal, secondKey, secondVal, extra) {
    const obj = Object.assign({ [firstKey]: firstVal, [secondKey]: secondVal }, extra || {});
    Object.defineProperty(obj, Symbol.iterator, {
      enumerable: false,
      value: function* () {
        yield firstVal;
        yield secondVal;
      }
    });
    return obj;
  }

  function scoreForSideToMove(rawPos, evaluation) {
    const pos = ensurePosition(rawPos);
    if (!pos || !evaluation || typeof evaluation.value !== "number") return null;
    const sign = pos.whiteToMove ? 1 : -1;
    if (evaluation.type === EvalType.MATE || evaluation.type === "MATE") {
      const clampedMate = Math.max(-1000, Math.min(1000, evaluation.value));
      const relMate = clampedMate * sign;
      if (relMate > 0) return 100000 - Math.min(9000, Math.abs(relMate) * 100);
      if (relMate < 0) return -100000 + Math.min(9000, Math.abs(relMate) * 100);
      return 0;
    }
    return Math.max(-100000, Math.min(100000, evaluation.value)) * sign;
  }

  function analyzeSacrificeKind(rawPos, moveUci) {
    const pos = ensurePosition(rawPos);
    if (!pos || typeof moveUci !== "string") return "none";
    const move = pos.parseUciMove(moveUci);
    if (!move) return "none";
    const piece = pos.pieceAt(move.from);
    if (piece === ".") return "none";
    const kind = piece.toLowerCase();

    const moverIsWhite = pos.whiteToMove;
    const captured = pos.pieceAt(move.to);
    const capturedValue =
      captured !== "."
        ? (PIECE_VALUES[captured.toLowerCase()] || 0)
        : (pos.isCapture(move) ? 1 : 0);
    const movedValue = PIECE_VALUES[kind] || 0;

    const after = pos.applyMove(move);
    if (after.isCheckmate()) return "none";

    const replies = after.legalMoves();
    const directCandidate =
      kind !== "p" &&
      kind !== "k" &&
      movedValue >= 3 &&
      movedValue - capturedValue >= 2;

    if (directCandidate) {
      for (let i = 0; i < replies.length; i++) {
        const reply = replies[i];
        if (reply.to !== move.to || !after.isCapture(reply)) continue;
        const attacker = after.pieceAt(reply.from);
        const attackerValue = PIECE_VALUES[attacker.toLowerCase()] || 99;
        if (
          !after.isAttackedBy(move.to, moverIsWhite) ||
          (attackerValue < movedValue && movedValue - capturedValue - attackerValue >= -1)
        ) {
          return "direct";
        }
      }
    }

    for (let sq = 0; sq < 64; sq++) {
      const victim = after.pieceAt(sq);
      if (
        victim === "." ||
        (victim >= "A" && victim <= "Z") !== moverIsWhite ||
        sq === move.to ||
        victim.toLowerCase() === "k"
      ) {
        continue;
      }
      const victimValue = PIECE_VALUES[victim.toLowerCase()] || 0;
      if (victimValue < 3 || capturedValue >= victimValue - 1) continue;

      let attackedByCheaperOrHanging = false;
      for (let i = 0; i < replies.length; i++) {
        const reply = replies[i];
        if (reply.to !== sq || !after.isCapture(reply)) continue;
        if (!after.isAttackedBy(sq, moverIsWhite)) {
          attackedByCheaperOrHanging = true;
          break;
        }
        const attacker = after.pieceAt(reply.from);
        const attackerVal = PIECE_VALUES[attacker.toLowerCase()] || 99;
        if (attackerVal <= victimValue - 2) {
          attackedByCheaperOrHanging = true;
          break;
        }
      }
      if (!attackedByCheaperOrHanging) continue;

      const rootLegal = pos.legalMoves();
      for (let i = 0; i < rootLegal.length; i++) {
        const alt = rootLegal[i];
        if (alt.equals(move)) continue;
        const altAfter = pos.applyMove(alt);
        const altReplies = altAfter.legalMoves();
        let stillCaptured = false;
        for (let j = 0; j < altReplies.length; j++) {
          if (altReplies[j].to === sq && altAfter.isCapture(altReplies[j])) {
            stillCaptured = true;
            break;
          }
        }
        if (!stillCaptured) return "indirect";
      }
    }

    return "none";
  }

  function isSacrifice(rawPos, moveUci) {
    return analyzeSacrificeKind(rawPos, moveUci) !== "none";
  }

  function isForcingLine(rawPos, pv) {
    let cur = ensurePosition(rawPos);
    if (!cur || !Array.isArray(pv)) return false;
    let forcing = 0;
    const limit = Math.min(5, pv.length);
    for (let i = 0; i < limit; i++) {
      const move = cur.parseUciMove(pv[i]);
      if (!move) break;
      if (cur.givesCheck(move) || cur.isCapture(move) || Boolean(move.promotion)) {
        forcing++;
      }
      cur = cur.applyMove(move);
    }
    return forcing >= 2;
  }

  function classifyBestMoveQuality(rawPos, lines) {
    const pos = ensurePosition(rawPos);
    if (!pos || !Array.isArray(lines) || lines.length < 2 || !lines[0] || !lines[0].move) {
      return makePairResult("category", MoveCategory.BEST, "reason", null);
    }

    const minDepth = Math.min(lines[0].depth || 0, lines[1].depth || 0);
    if (minDepth < 15) {
      return makePairResult("category", MoveCategory.BEST, "reason", null);
    }

    const topScore = scoreForSideToMove(pos, lines[0].evaluation);
    if (topScore === null) {
      return makePairResult("category", MoveCategory.BEST, "reason", null);
    }

    const sacKind = analyzeSacrificeKind(pos, lines[0].move);
    if (sacKind === "none") {
      return makePairResult("category", MoveCategory.BEST, "reason", null);
    }

    const topPv = Array.isArray(lines[0].pv) ? lines[0].pv : [];
    const forcingPv = isForcingLine(pos, topPv);

    // Strict guard against false Brilliant (!!) on passive / horizon-blind unmoved-piece hangs (e.g. leaving Rook en prise)
    if (sacKind === "indirect") {
      if (minDepth < 16 || topPv.length < 4) {
        return makePairResult("category", MoveCategory.BEST, "reason", null);
      }
    }

    let bestNonSacAlt = null;
    let bestNonSacScore = -Infinity;
    for (let i = 1; i < lines.length; i++) {
      const cand = lines[i];
      if (!cand || !cand.move || !cand.evaluation) continue;
      if (analyzeSacrificeKind(pos, cand.move) !== "none") continue;
      const s = scoreForSideToMove(pos, cand.evaluation);
      if (s !== null && s > bestNonSacScore) {
        bestNonSacScore = s;
        bestNonSacAlt = cand;
      }
    }

    const compareLine = bestNonSacAlt || lines[1];
    const compareScore = scoreForSideToMove(pos, compareLine ? compareLine.evaluation : null);
    if (compareScore === null) {
      return makePairResult("category", MoveCategory.BEST, "reason", null);
    }

    if (topScore >= 90000 && compareScore < 90000) {
      return makePairResult("category", MoveCategory.BRILLIANT, "reason", "Thí quân ép chiếu hết bắt buộc");
    }

    if (sacKind === "indirect") {
      if (
        topScore >= 130 &&
        compareScore < 380 &&
        topScore - compareScore >= 115 &&
        (forcingPv || topScore - compareScore >= 180)
      ) {
        return makePairResult("category", MoveCategory.BRILLIANT, "reason", "Bỏ quân phản công tạo ưu thế quyết định");
      }
      if (topScore >= 420 && topScore - compareScore >= 250 && forcingPv) {
        return makePairResult("category", MoveCategory.BRILLIANT, "reason", "Thí quân chính xác tạo ưu thế thắng lợi");
      }
      return makePairResult("category", MoveCategory.BEST, "reason", null);
    }

    if (topScore >= -10 && compareScore < 380) {
      if (topScore >= 100 && (topScore - compareScore >= 85 || compareScore <= 20)) {
        return makePairResult("category", MoveCategory.BRILLIANT, "reason", "Thí quân chính xác tạo ưu thế quyết định");
      }
      if (topScore >= -10 && compareScore <= -180 && topPv.length >= 4) {
        return makePairResult("category", MoveCategory.BRILLIANT, "reason", "Thí quân thiên tài cứu ván cờ");
      }
    }

    if (topScore >= 400 && topScore - compareScore >= 240) {
      return makePairResult("category", MoveCategory.BRILLIANT, "reason", "Thí quân chính xác tạo ưu thế thắng lợi");
    }

    return makePairResult("category", MoveCategory.BEST, "reason", null);
  }

  function buildMoveSuggestions(rawPos, lines) {
    const pos = ensurePosition(rawPos);
    if (!pos || !Array.isArray(lines) || lines.length === 0 || !lines[0] || !lines[0].move) {
      return [];
    }

    const bestQuality = classifyBestMoveQuality(pos, lines);
    const bestScore = scoreForSideToMove(pos, lines[0].evaluation);

    const top = [];
    const good = [];
    const used = new Set();
    let hasBrilliant = bestQuality.category === MoveCategory.BRILLIANT;

    for (let index = 0; index < lines.length; index++) {
      const line = lines[index];
      if (!line || !line.move || used.has(line.move)) continue;
      used.add(line.move);

      const score = scoreForSideToMove(pos, line.evaluation);
      const loss =
        index === 0
          ? 0
          : (score !== null && bestScore !== null ? Math.max(0, bestScore - score) : null);

      if (loss === null || loss > 100) continue;

      let category;
      let reason = null;
      if (index === 0 && hasBrilliant) {
        category = MoveCategory.BRILLIANT;
        reason = bestQuality.reason;
      } else if (
        !hasBrilliant &&
        top.length < 3 &&
        index > 0 &&
        loss <= 20 &&
        score !== null && score >= 120 &&
        bestScore !== null && bestScore < 600 &&
        (line.depth || 0) >= 16 &&
        analyzeSacrificeKind(pos, line.move) === "direct" &&
        isForcingLine(pos, line.pv || [])
      ) {
        category = MoveCategory.BRILLIANT;
        reason = "Hy sinh buộc, gần như ngang nước máy tốt nhất";
        hasBrilliant = true;
      } else if (loss <= 20 && top.length < 3) {
        category = MoveCategory.BEST;
      } else if (loss > 0 && good.length < 3) {
        category = MoveCategory.GOOD;
      } else {
        continue;
      }

      const mvObj = pos.parseUciMove(line.move);
      const item = {
        move: line.move,
        san: line.san || (mvObj ? pos.toSan(mvObj) : line.move),
        displayMove: mvObj ? pos.toDisplayMove(mvObj) : (line.san || line.move),
        category: category,
        evaluation: line.evaluation || null,
        depth: line.depth || 0,
        lossCp: loss,
        reason: reason,
        pv: Array.isArray(line.pv) && line.pv.length > 0 ? line.pv.slice() : [line.move]
      };

      if (category === MoveCategory.GOOD) {
        good.push(item);
      } else {
        top.push(item);
      }
    }

    return top.concat(good);
  }

  function findMatingPremove(rawPos) {
    const pos = ensurePosition(rawPos);
    if (!pos) return null;
    const replies = pos.legalMoves();
    if (replies.length === 0) return null;

    let candidates = null;
    for (let i = 0; i < replies.length; i++) {
      const after = pos.applyMove(replies[i]);
      if (after.isGameOver()) return null;
      const pool = candidates || after.legalMoves();
      const mates = [];
      for (let j = 0; j < pool.length; j++) {
        const mv = pool[j];
        if (candidates !== null && !after.isLegal(mv)) continue;
        if (!after.givesCheck(mv)) continue;
        const after2 = after.applyMove(mv);
        if (after2.isCheckmate()) {
          mates.push(mv);
        }
      }
      if (mates.length === 0) return null;
      candidates = mates;
    }

    if (!candidates || candidates.length === 0) return null;
    const chosen = candidates[0];
    const sampleAfter = pos.applyMove(replies[0]);
    const san = sampleAfter.toSan(chosen);
    const reason = `Premove ${san} · chiếu hết sau mọi nước đáp`;
    return makePairResult("move", chosen.uci(), "reason", reason, {
      san: san,
      displayMove: sampleAfter.toDisplayMove(chosen),
      category: MoveCategory.PREMOVE
    });
  }

  function findForcedRecaptureOrReplyPremove(rawPos) {
    const pos = ensurePosition(rawPos);
    if (!pos) return null;
    const replies = pos.legalMoves();
    if (replies.length !== 1) return null;
    const forcedReply = replies[0];
    const singleReplyPos = pos.applyMove(forcedReply);
    if (singleReplyPos.isGameOver()) return null;
    singleReplyPos.forcedReplyUci = forcedReply.uci();
    singleReplyPos.forcedReplySan = pos.toSan(forcedReply);
    return singleReplyPos;
  }

  const MoveQualityClassifier = Object.freeze({
    scoreForSideToMove: scoreForSideToMove,
    classifyBestMoveQuality: classifyBestMoveQuality,
    buildMoveSuggestions: buildMoveSuggestions,
    analyzeSacrificeKind: analyzeSacrificeKind,
    isSacrifice: isSacrifice,
    isForcingLine: isForcingLine,
    findMatingPremove: findMatingPremove,
    findForcedRecaptureOrReplyPremove: findForcedRecaptureOrReplyPremove
  });

  NS.OpeningBook = OpeningBook;
  NS.MoveQualityClassifier = MoveQualityClassifier;
})(typeof globalThis !== "undefined" ? globalThis : window);

/* ==================== engine-service.js ==================== */
/**
 * DuckChess Universal Browser Extension & iOS Safari Userscript
 * 3-Tier Stockfish Engine Service & <35ms Pure-JS FallbackTacticalEngine
 *
 * Tier 1: Extension URL Mode (chrome/browser.runtime.getURL -> Preloaded-WASM Blob Worker / ASM.js Blob Worker)
 * Tier 2: Embedded Self-Contained Gzip-Base64 WASM Mode (DuckChess.EMBEDDED_ENGINE -> DecompressionStream('gzip') -> Blob Worker)
 * Tier 3: Pure-JS FallbackTacticalEngine (Negamax Alpha-Beta + Quiescence + PST + MVV-LVA, <35ms)
 */
(function (root) {
  "use strict";

  const NS = (root.DuckChess = root.DuckChess || {});

  const EvalType = NS.EvalType || {
    CP: "CP",
    MATE: "MATE"
  };

  const MoveCategory = NS.MoveCategory || {
    BOOK: "BOOK",
    BRILLIANT: "BRILLIANT",
    BEST: "BEST",
    GOOD: "GOOD",
    PREMOVE: "PREMOVE"
  };

  const MAX_CACHE_ENTRIES = 64;
  const MAX_MULTIPV = 3;
  const MAX_UCI_LINE_LEN = 4096;
  const MAX_DEPTH = 256;
  const MAX_MATE_SCORE = 1000;
  const MAX_CP_SCORE = 100000;
  const MAX_PV_MOVES = 16;

  function nowMs() {
    return typeof performance !== "undefined" && typeof performance.now === "function"
      ? performance.now()
      : Date.now();
  }

  function ensurePosition(posOrFen) {
    if (!NS.ChessPosition) {
      throw new Error("DuckChess.ChessPosition must be loaded before EngineService");
    }
    if (posOrFen instanceof NS.ChessPosition) return posOrFen;
    if (typeof posOrFen === "string") return NS.ChessPosition.fromFen(posOrFen);
    if (posOrFen && typeof posOrFen.fen === "string") return NS.ChessPosition.fromFen(posOrFen.fen);
    return null;
  }

  // ============================================================================
  // 1. Pure-JS FallbackTacticalEngine (< 35ms Negamax + Quiescence + PST + MVV-LVA)
  // ============================================================================

  const PAWN_PST = [
     0,  0,  0,  0,  0,  0,  0,  0,
     5, 10, 10,-20,-20, 10, 10,  5,
     5, -5,-10,  0,  0,-10, -5,  5,
     0,  0,  0, 22, 22,  0,  0,  0,
     5,  5, 12, 26, 26, 12,  5,  5,
    10, 10, 20, 30, 30, 20, 10, 10,
    50, 50, 50, 50, 50, 50, 50, 50,
     0,  0,  0,  0,  0,  0,  0,  0
  ];

  const KNIGHT_PST = [
   -50,-40,-30,-30,-30,-30,-40,-50,
   -40,-20,  0,  5,  5,  0,-20,-40,
   -30,  5, 12, 16, 16, 12,  5,-30,
   -30,  0, 16, 22, 22, 16,  0,-30,
   -30,  5, 16, 22, 22, 16,  5,-30,
   -30,  0, 12, 16, 16, 12,  0,-30,
   -40,-20,  0,  0,  0,  0,-20,-40,
   -50,-40,-30,-30,-30,-30,-40,-50
  ];

  function pieceVal(ch) {
    switch (ch.toLowerCase()) {
      case "p": return 100;
      case "n": return 320;
      case "b": return 330;
      case "r": return 500;
      case "q": return 900;
      default: return 0;
    }
  }

  function pstBonus(kind, sq) {
    const rank = sq >> 3;
    const file = sq & 7;
    const centerDist = Math.abs(3.5 - file) + Math.abs(3.5 - rank);
    switch (kind) {
      case "p": return PAWN_PST[sq];
      case "n": return KNIGHT_PST[sq];
      case "b": return 14 - ((centerDist * 4) | 0);
      case "r": return rank === 6 ? 22 : (file === 3 || file === 4 ? 8 : 0);
      case "q": return 10 - ((centerDist * 3) | 0);
      case "k": return rank === 0 && (file === 6 || file === 2) ? 24 : (rank > 1 ? -20 : 0);
      default: return 0;
    }
  }

  function evaluateStatic(pos) {
    let whiteScore = 0;
    const b = pos._board;
    for (let sq = 0; sq < 64; sq++) {
      const ch = b[sq];
      if (ch === ".") continue;
      const isW = ch >= "A" && ch <= "Z";
      const pstSq = isW ? sq : (((7 - (sq >> 3)) << 3) + (sq & 7));
      const v = pieceVal(ch) + pstBonus(ch.toLowerCase(), pstSq);
      if (isW) whiteScore += v;
      else whiteScore -= v;
    }
    return pos.whiteToMove ? whiteScore : -whiteScore;
  }

  function moveOrderPriority(pos, m) {
    const cap = pos.pieceAt(m.to);
    let score = 0;
    if (cap !== ".") {
      score += pieceVal(cap) * 12 - pieceVal(pos.pieceAt(m.from));
    } else if (pos.isCapture(m)) {
      score += 100 * 12 - 100;
    }
    if (m.promotion) {
      score += m.promotion === "q" ? 800 : 400;
    }
    return score;
  }

  class FallbackTacticalEngine {
    analyze(rawPos, movetimeMs, multiPv) {
      const pos = ensurePosition(rawPos);
      if (!pos) return null;

      const requestedPv = Math.max(1, Math.min(4, Number(multiPv) || 3));
      const legal = pos.legalMoves();
      if (legal.length === 0) {
        const evalScore = pos.isInCheck()
          ? { type: EvalType.MATE, value: pos.whiteToMove ? -1 : 1 }
          : { type: EvalType.CP, value: 0 };
        return {
          fen: pos.toFen(),
          tier: "fallback",
          bestMove: null,
          bestSan: null,
          evaluation: evalScore,
          depth: 0,
          lines: [],
          suggestions: []
        };
      }

      const budgetMs = Math.max(20, Math.min(85, Number(movetimeMs) || 65));
      const startTime = nowMs();
      const deadline = startTime + budgetMs;

      let orderedRoot = legal
        .map((m) => ({ move: m, prio: moveOrderPriority(pos, m), score: 0, pv: [m.uci()] }))
        .sort((a, b) => b.prio - a.prio);

      let completedDepth = 1;
      const maxTargetDepth = 3;

      for (let d = 1; d <= maxTargetDepth; d++) {
        if (d > 1 && nowMs() >= deadline) break;
        const iterScores = [];
        let aborted = false;

        for (let i = 0; i < orderedRoot.length; i++) {
          if (d > 1 && i > 0 && nowMs() >= deadline) {
            aborted = true;
            break;
          }
          const entry = orderedRoot[i];
          const next = pos.applyMoveUnchecked(entry.move);
          const s = -this._negamax(next, d - 1, -100000, 100000, deadline, d > 1);
          iterScores.push({ move: entry.move, prio: entry.prio, score: s, pv: [entry.move.uci()] });
        }

        if (!aborted && iterScores.length === orderedRoot.length) {
          iterScores.sort((a, b) => b.score - a.score || b.prio - a.prio);
          orderedRoot = iterScores;
          completedDepth = d;
          // Stop immediately if forced mate in 1 found
          if (orderedRoot[0].score >= 94000) break;
        } else {
          break;
        }
      }

      const sign = pos.whiteToMove ? 1 : -1;
      const lineCount = Math.min(orderedRoot.length, Math.max(2, requestedPv));
      const lines = [];
      for (let idx = 0; idx < lineCount; idx++) {
        const item = orderedRoot[idx];
        const whiteCp = item.score * sign;
        let evalObj;
        if (Math.abs(whiteCp) > 90000) {
          const matePlies = Math.max(1, Math.round((95005 - Math.abs(whiteCp)) / 2));
          evalObj = { type: EvalType.MATE, value: whiteCp > 0 ? matePlies : -matePlies };
        } else {
          evalObj = { type: EvalType.CP, value: whiteCp };
        }
        lines.push({
          rank: idx + 1,
          move: item.move.uci(),
          san: pos.toSan(item.move),
          evaluation: evalObj,
          depth: completedDepth,
          pv: item.pv
        });
      }

      const allSuggestions = NS.MoveQualityClassifier
        ? NS.MoveQualityClassifier.buildMoveSuggestions(pos, lines)
        : lines.map((l, i) => ({
            move: l.move,
            san: l.san,
            category: i === 0 ? MoveCategory.BEST : MoveCategory.GOOD,
            evaluation: l.evaluation,
            depth: l.depth,
            lossCp: 0,
            reason: null,
            pv: l.pv
          }));

      const suggestions = allSuggestions.slice(0, requestedPv);
      const best = lines[0] || null;
      return {
        fen: pos.toFen(),
        tier: "fallback",
        bestMove: best ? best.move : null,
        bestSan: best ? best.san : null,
        evaluation: best ? best.evaluation : null,
        depth: completedDepth,
        lines: lines.slice(0, requestedPv),
        suggestions: suggestions
      };
    }

    _negamax(pos, depth, alpha0, beta, deadline, allowAbort) {
      const inCheck = pos.isInCheck();
      if (inCheck) {
        const evasions = pos._getLegalMovesInternal();
        if (evasions.length === 0) {
          return -95000 - Math.max(0, depth);
        }
      }

      if (allowAbort && nowMs() >= deadline) {
        return evaluateStatic(pos);
      }

      if (depth <= 0) {
        return this._quiesce(pos, alpha0, beta, 3, deadline, allowAbort);
      }

      const moves = pos._getLegalMovesInternal();
      if (moves.length === 0) {
        return 0; // Stalemate (inCheck already handled above)
      }

      const ordered = moves
        .slice()
        .sort((a, b) => moveOrderPriority(pos, b) - moveOrderPriority(pos, a));

      let alpha = alpha0;
      let best = -100000;
      for (let i = 0; i < ordered.length; i++) {
        const score = -this._negamax(
          pos.applyMoveUnchecked(ordered[i]),
          depth - 1,
          -beta,
          -alpha,
          deadline,
          allowAbort
        );
        if (score > best) best = score;
        if (score > alpha) alpha = score;
        if (alpha >= beta) break;
      }
      return best;
    }

    _quiesce(pos, alpha0, beta, qDepth, deadline, allowAbort) {
      const inCheck = pos.isInCheck();
      if (inCheck) {
        const evasions = pos._getLegalMovesInternal();
        if (evasions.length === 0) return -95000;
        // Never allow standPat when in check!
        if (qDepth <= 0 || (allowAbort && nowMs() >= deadline)) return evaluateStatic(pos);
        let alpha = alpha0;
        evasions.sort((a, b) => moveOrderPriority(pos, b) - moveOrderPriority(pos, a));
        for (let i = 0; i < Math.min(evasions.length, 8); i++) {
          const score = -this._quiesce(
            pos.applyMoveUnchecked(evasions[i]),
            -beta,
            -alpha,
            qDepth - 1,
            deadline,
            allowAbort
          );
          if (score >= beta) return beta;
          if (score > alpha) alpha = score;
        }
        return alpha;
      }

      const standPat = evaluateStatic(pos);
      if (qDepth <= 0 || (allowAbort && nowMs() >= deadline)) return standPat;
      if (standPat >= beta) return beta;

      let alpha = Math.max(alpha0, standPat);
      const legal = pos._getLegalMovesInternal();
      const captures = [];
      for (let i = 0; i < legal.length; i++) {
        const m = legal[i];
        if (pos.pieceAt(m.to) !== "." || Boolean(m.promotion) || pos.isCapture(m)) {
          captures.push(m);
        }
      }
      if (captures.length === 0) return alpha;

      captures.sort((a, b) => moveOrderPriority(pos, b) - moveOrderPriority(pos, a));
      for (let i = 0; i < captures.length; i++) {
        const score = -this._quiesce(
          pos.applyMoveUnchecked(captures[i]),
          -beta,
          -alpha,
          qDepth - 1,
          deadline,
          allowAbort
        );
        if (score >= beta) return beta;
        if (score > alpha) alpha = score;
      }
      return alpha;
    }
  }

  // ============================================================================
  // 2. Preloaded-WASM Blob Worker & Gzip-Base64 Helpers
  // ============================================================================

  function getExtensionResourceUrl(relPath) {
    try {
      if (typeof chrome !== "undefined" && chrome && chrome.runtime && typeof chrome.runtime.getURL === "function") {
        return chrome.runtime.getURL(relPath);
      }
    } catch (_) {}
    try {
      if (typeof browser !== "undefined" && browser && browser.runtime && typeof browser.runtime.getURL === "function") {
        return browser.runtime.getURL(relPath);
      }
    } catch (_) {}
    return null;
  }

  function hasWebWorkerAndBlob() {
    return (
      typeof Worker === "function" &&
      typeof Blob === "function" &&
      typeof URL !== "undefined" &&
      typeof URL.createObjectURL === "function"
    );
  }

  function hasWebAssemblySupport() {
    return typeof WebAssembly === "object" && typeof WebAssembly.instantiate === "function";
  }

  function base64ToUint8Array(b64) {
    const clean = String(b64 || "").replace(/\s+/g, "");
    if (typeof atob === "function") {
      const bin = atob(clean);
      const len = bin.length;
      const out = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        out[i] = bin.charCodeAt(i);
      }
      return out;
    }
    if (typeof Buffer !== "undefined") {
      return new Uint8Array(Buffer.from(clean, "base64"));
    }
    throw new Error("Base64 decoder unavailable");
  }

  async function gunzipBase64(b64, asText) {
    const gzBytes = base64ToUint8Array(b64);
    if (typeof DecompressionStream === "function" && typeof Response === "function") {
      // Method A: Blob.stream() — safest on WebKit / iOS Safari 16.4+
      if (typeof Blob === "function") {
        try {
          const blob = new Blob([gzBytes]);
          if (typeof blob.stream === "function") {
            const decompressed = blob.stream().pipeThrough(new DecompressionStream("gzip"));
            const outResp = new Response(decompressed);
            return asText ? await outResp.text() : await outResp.arrayBuffer();
          }
        } catch (_) {}
      }
      // Method B: Response(Uint8Array).body.pipeThrough
      const srcResp = new Response(gzBytes);
      if (srcResp.body && typeof srcResp.body.pipeThrough === "function") {
        const decompressed = srcResp.body.pipeThrough(new DecompressionStream("gzip"));
        const outResp = new Response(decompressed);
        return asText ? await outResp.text() : await outResp.arrayBuffer();
      }
      const ds = new DecompressionStream("gzip");
      const writer = ds.writable.getWriter();
      writer.write(gzBytes);
      writer.close();
      const outResp = new Response(ds.readable);
      return asText ? await outResp.text() : await outResp.arrayBuffer();
    }
    throw new Error("DecompressionStream('gzip') unavailable");
  }

  function buildPreloadedWasmWorkerCode(wasmJsText) {
    const prelude = [
      "var __PRELOADED_WASM__ = null;",
      "var __EARLY_MSGS__ = [];",
      "self.addEventListener('unhandledrejection', function(ev) {",
      "  var reason = ev && ev.reason ? (ev.reason.message || String(ev.reason)) : 'wasm rejection';",
      "  try { self.postMessage('__duck_wasm_rejected__:' + reason); } catch (e) {}",
      "});",
      "if (typeof WebAssembly === 'object' && typeof WebAssembly.instantiate === 'function') {",
      "  WebAssembly.instantiateStreaming = function(source, importObject) {",
      "    return Promise.resolve(source)",
      "      .then(function(resp) { return resp.arrayBuffer(); })",
      "      .then(function(ab) { return WebAssembly.instantiate(ab, importObject); });",
      "  };",
      "}",
      "var __ORIG_FETCH__ = self.fetch ? self.fetch.bind(self) : null;",
      "self.fetch = function(input, init) {",
      "  if (__PRELOADED_WASM__) {",
      "    var handoffBuf = __PRELOADED_WASM__;",
      "    __PRELOADED_WASM__ = null;",
      "    return Promise.resolve(new Response(handoffBuf, {",
      "      status: 200,",
      "      statusText: 'OK',",
      "      headers: { 'Content-Type': 'application/wasm' }",
      "    }));",
      "  }",
      "  return __ORIG_FETCH__ ? __ORIG_FETCH__(input, init) : Promise.reject('no fetch');",
      "};",
      "self.onmessage = function(ev) {",
      "  if (ev.data && ev.data.__duck_wasm__) {",
      "    __PRELOADED_WASM__ = ev.data.__duck_wasm__;",
      "    try {",
      "      self.onmessage = null;",
      "      __BOOT_STOCKFISH__();",
      "      for (var i = 0; i < __EARLY_MSGS__.length; i++) {",
      "        if (typeof self.onmessage === 'function') self.onmessage({ data: __EARLY_MSGS__[i] });",
      "      }",
      "      __EARLY_MSGS__ = [];",
      "    } catch (bootErr) {",
      "      self.postMessage('__duck_wasm_rejected__:' + String(bootErr));",
      "    }",
      "  } else {",
      "    __EARLY_MSGS__.push(ev.data);",
      "  }",
      "};",
      "function __BOOT_STOCKFISH__() {\n"
    ].join("\n");
    return prelude + wasmJsText + "\n}\n";
  }

  function isValidUciMoveToken(token) {
    if (!token || (token.length !== 4 && token.length !== 5)) return false;
    const c0 = token.charCodeAt(0);
    const c1 = token.charCodeAt(1);
    const c2 = token.charCodeAt(2);
    const c3 = token.charCodeAt(3);
    if (c0 < 97 || c0 > 104 || c1 < 49 || c1 > 56 || c2 < 97 || c2 > 104 || c3 < 49 || c3 > 56) {
      return false;
    }
    if (token.length === 5) {
      const p = token[4];
      if (p !== "q" && p !== "r" && p !== "b" && p !== "n") return false;
    }
    return true;
  }

  function parseInfoLine(pos, line, turnSign) {
    if (!line || line.length > MAX_UCI_LINE_LEN) return null;
    const tokens = line.trim().split(/\s+/);
    let depth = 0;
    let multipv = 1;
    let evaluation = null;
    let pvStart = -1;

    for (let i = 1; i < tokens.length; i++) {
      const tok = tokens[i];
      if (tok === "depth" && i + 1 < tokens.length) {
        const d = parseInt(tokens[i + 1], 10);
        if (!Number.isNaN(d)) depth = Math.max(0, Math.min(MAX_DEPTH, d));
        i++;
      } else if (tok === "multipv" && i + 1 < tokens.length) {
        const m = parseInt(tokens[i + 1], 10);
        if (!Number.isNaN(m)) multipv = Math.max(1, Math.min(6, m));
        i++;
      } else if (tok === "score" && i + 2 < tokens.length) {
        const kind = tokens[i + 1];
        const rawVal = parseInt(tokens[i + 2], 10);
        if (!Number.isNaN(rawVal)) {
          if (kind === "mate") {
            const clamped = Math.max(-MAX_MATE_SCORE, Math.min(MAX_MATE_SCORE, rawVal));
            evaluation = { type: EvalType.MATE, value: clamped * turnSign };
          } else if (kind === "cp") {
            const clamped = Math.max(-MAX_CP_SCORE, Math.min(MAX_CP_SCORE, rawVal));
            evaluation = { type: EvalType.CP, value: clamped * turnSign };
          }
        }
        i += 2;
      } else if (tok === "pv") {
        pvStart = i + 1;
        break;
      }
    }

    if (pvStart < 0 || pvStart >= tokens.length) return null;
    const pvMoves = [];
    for (let idx = pvStart; idx < tokens.length; idx++) {
      const tok = tokens[idx];
      if (!tok) continue;
      if (!isValidUciMoveToken(tok)) break;
      pvMoves.push(tok);
      if (pvMoves.length >= MAX_PV_MOVES) break;
    }
    if (pvMoves.length === 0) return null;

    const moveObj = pos.parseUciMove(pvMoves[0]);
    if (!moveObj) return null;
    pvMoves[0] = moveObj.uci();

    return {
      rank: multipv,
      move: moveObj.uci(),
      san: pos.toSan(moveObj),
      evaluation: evaluation,
      depth: depth,
      pv: pvMoves
    };
  }

  const LOCKED_ENGINE_REQUIRE_URL = "https://duckconvitt.github.io/extension/duckchess-sf19-v277.js";
  const LOCKED_RAW_WASM_JS_URL = "https://duckconvitt.github.io/extension/engine/stockfish.wasm.js";
  const LOCKED_RAW_WASM_BIN_URL = "https://duckconvitt.github.io/extension/engine/stockfish.wasm";

  function isIosOrMobileDevice() {
    try {
      if (typeof navigator !== "undefined") {
        const ua = String(navigator.userAgent || "");
        if (/iPhone|iPad|iPod|Android|Mobile/i.test(ua)) return true;
        // iPadOS Safari Desktop-class UA ("Macintosh" with multi-touch)
        if (/Macintosh/i.test(ua) && Number(navigator.maxTouchPoints || 0) > 1) return true;
      }
      if (typeof window !== "undefined" && typeof window.innerWidth === "number" && window.innerWidth > 0) {
        if (window.innerWidth < 820) return true;
      }
    } catch (_) {}
    return false;
  }

  /**
   * Rewrites WASM Section id=5 (Memory Section) in-place to eliminate Emscripten's default
   * `maxPages = 32768` (`2.0 GB`) virtual reservation, which triggers iOS Safari WebKit
   * Wasm FastMemory Gigacage / Jetsam OOM kills (`"Đã có sự cố xảy ra liên tục"`) when
   * Chess.com simultaneously runs its own Stockfish Bot WASM Worker on the same tab.
   *
   * - Mobile / iOS Safari: `initPages = 960` (`60 MB`), `maxPages = 1024` (`64 MB`) -> 32x lower virtual reservation!
   * - Desktop browsers:    `initPages = 2048` (`128 MB`), `maxPages = 4096` (`256 MB`) -> 8x lower virtual reservation!
   */
  function capWasmMemoryBounds(rawBuffer, maxInitPages, maxAllowedPages) {
    try {
      const bytes = rawBuffer instanceof Uint8Array ? rawBuffer : new Uint8Array(rawBuffer);
      if (
        bytes.length < 32 ||
        bytes[0] !== 0x00 ||
        bytes[1] !== 0x61 ||
        bytes[2] !== 0x73 ||
        bytes[3] !== 0x6d
      ) {
        return bytes.buffer;
      }
      let off = 8;
      const readULEB = () => {
        let res = 0;
        let shift = 0;
        let b;
        do {
          b = bytes[off++];
          res |= (b & 0x7f) << shift;
          shift += 7;
        } while (b & 0x80 && off < bytes.length);
        return res >>> 0;
      };
      const encodeULEB = (val) => {
        const out = [];
        let v = val >>> 0;
        do {
          let b = v & 0x7f;
          v >>>= 7;
          if (v !== 0) b |= 0x80;
          out.push(b);
        } while (v !== 0);
        return out;
      };

      while (off < bytes.length) {
        const secStart = off;
        const id = bytes[off++];
        const secSize = readULEB();
        const secEnd = off + secSize;
        if (secEnd > bytes.length) break;

        if (id === 5) {
          const memCount = readULEB();
          if (memCount === 1) {
            const flags = readULEB();
            const origInit = readULEB();
            const origMax = flags & 1 ? readULEB() : 32768;
            const nextInit = Math.min(origInit, maxInitPages);
            const nextMax = Math.max(nextInit, Math.min(origMax, maxAllowedPages));

            if (nextInit < origInit || nextMax < origMax || !(flags & 1)) {
              const newPayload = [
                ...encodeULEB(1),
                ...encodeULEB(1),
                ...encodeULEB(nextInit),
                ...encodeULEB(nextMax)
              ];
              const newSizeBytes = encodeULEB(newPayload.length);
              const out = new Uint8Array(
                secStart + 1 + newSizeBytes.length + newPayload.length + (bytes.length - secEnd)
              );
              out.set(bytes.subarray(0, secStart + 1), 0);
              let p = secStart + 1;
              out.set(newSizeBytes, p);
              p += newSizeBytes.length;
              out.set(newPayload, p);
              p += newPayload.length;
              out.set(bytes.subarray(secEnd), p);
              return out.buffer;
            }
          }
          break;
        }
        off = secEnd;
      }
      return bytes.buffer;
    } catch (_) {
      return rawBuffer instanceof ArrayBuffer ? rawBuffer : rawBuffer.buffer;
    }
  }

  function extractChunkedBase64Field(jsSource, fieldName) {
    if (!jsSource || typeof jsSource !== "string") return "";
    const idx = jsSource.indexOf(fieldName);
    if (idx === -1) return "";
    const openBracket = jsSource.indexOf("[", idx);
    const closeBracket = openBracket !== -1 ? jsSource.indexOf("]", openBracket) : -1;
    if (openBracket === -1 || closeBracket === -1) return "";
    const slice = jsSource.slice(openBracket + 1, closeBracket);
    const matches = slice.match(/"([A-Za-z0-9+/=]+)"/g);
    if (!matches || matches.length === 0) return "";
    let out = "";
    for (let i = 0; i < matches.length; i++) {
      out += matches[i].slice(1, -1);
    }
    return out;
  }

  let _cachedRemoteEnginePayload = null;
  let _cachedRawWasmPayload = null;

  function fetchBinaryViaSingleGm(gmFn, url) {
    return new Promise((resolve) => {
      if (typeof gmFn !== "function") {
        resolve(null);
        return;
      }
      let done = false;
      const finish = (buf) => {
        if (done) return;
        done = true;
        resolve(buf || null);
      };
      const timer = setTimeout(() => finish(null), 20000);
      try {
        const maybePromise = gmFn({
          method: "GET",
          url: url,
          responseType: "arraybuffer",
          timeout: 18000,
          onload: (res) => {
            clearTimeout(timer);
            if (res && res.status >= 200 && res.status < 300) {
              const r = res.response;
              if (r instanceof ArrayBuffer && r.byteLength > 100000) {
                finish(r);
                return;
              }
              if (r && r.buffer instanceof ArrayBuffer && r.byteLength > 100000) {
                finish(r.buffer.slice(r.byteOffset || 0, (r.byteOffset || 0) + r.byteLength));
                return;
              }
            }
            finish(null);
          },
          onerror: () => {
            clearTimeout(timer);
            finish(null);
          },
          ontimeout: () => {
            clearTimeout(timer);
            finish(null);
          }
        });
        if (maybePromise && typeof maybePromise.then === "function") {
          maybePromise
            .then((res) => {
              clearTimeout(timer);
              if (res && res.status >= 200 && res.status < 300) {
                const r = res.response;
                if (r instanceof ArrayBuffer && r.byteLength > 100000) {
                  finish(r);
                } else if (r && r.buffer instanceof ArrayBuffer && r.byteLength > 100000) {
                  finish(r.buffer.slice(r.byteOffset || 0, (r.byteOffset || 0) + r.byteLength));
                }
              }
            })
            .catch(() => {
              clearTimeout(timer);
              finish(null);
            });
        }
      } catch (_) {
        clearTimeout(timer);
        finish(null);
      }
    });
  }

  async function fetchRemoteBinaryViaGm(url) {
    if (typeof fetch === "function") {
      try {
        const resp = await fetch(url, { mode: "cors", cache: "force-cache", credentials: "omit" });
        if (resp && resp.ok) {
          const ab = await resp.arrayBuffer();
          if (ab && ab.byteLength > 100000) return ab;
        }
      } catch (_) {}
    }
    const gmLegacy = typeof GM_xmlhttpRequest === "function" ? GM_xmlhttpRequest : null;
    const gmModern =
      typeof GM !== "undefined" && GM && typeof GM.xmlHttpRequest === "function"
        ? GM.xmlHttpRequest.bind(GM)
        : null;
    if (gmLegacy) {
      const ab = await fetchBinaryViaSingleGm(gmLegacy, url);
      if (ab) return ab;
    }
    if (gmModern && gmModern !== gmLegacy) {
      const ab = await fetchBinaryViaSingleGm(gmModern, url);
      if (ab) return ab;
    }
    return null;
  }

  function fetchViaSingleGm(gmFn, url) {
    return new Promise((resolve) => {
      if (typeof gmFn !== "function") {
        resolve("");
        return;
      }
      let done = false;
      const finish = (txt) => {
        if (done) return;
        done = true;
        resolve(txt || "");
      };
      const timer = setTimeout(() => finish(""), 20000);
      try {
        const maybePromise = gmFn({
          method: "GET",
          url: url,
          timeout: 18000,
          onload: (res) => {
            clearTimeout(timer);
            const body =
              res && res.status >= 200 && res.status < 300
                ? String(res.responseText || (typeof res.response === "string" ? res.response : "") || "")
                : "";
            finish(body);
          },
          onerror: () => {
            clearTimeout(timer);
            finish("");
          },
          ontimeout: () => {
            clearTimeout(timer);
            finish("");
          }
        });
        if (maybePromise && typeof maybePromise.then === "function") {
          maybePromise
            .then((res) => {
              clearTimeout(timer);
              if (res && res.status >= 200 && res.status < 300) {
                const body = String(
                  res.responseText || (typeof res.response === "string" ? res.response : "") || ""
                );
                if (body) finish(body);
              }
            })
            .catch(() => {
              clearTimeout(timer);
              finish("");
            });
        }
      } catch (_) {
        clearTimeout(timer);
        finish("");
      }
    });
  }

  async function fetchRemoteTextViaGm(url) {
    const gmLegacy = typeof GM_xmlhttpRequest === "function" ? GM_xmlhttpRequest : null;
    const gmModern =
      typeof GM !== "undefined" && GM && typeof GM.xmlHttpRequest === "function"
        ? GM.xmlHttpRequest.bind(GM)
        : null;

    if (gmLegacy) {
      const txt = await fetchViaSingleGm(gmLegacy, url);
      if (txt) return txt;
    }
    if (gmModern && gmModern !== gmLegacy) {
      const txt = await fetchViaSingleGm(gmModern, url);
      if (txt) return txt;
    }
    if (typeof fetch === "function") {
      try {
        const resp = await fetch(url, { mode: "cors", cache: "force-cache", credentials: "omit" });
        if (resp && resp.ok) {
          const txt = await resp.text();
          if (txt) return txt;
        }
      } catch (_) {}
    }
    return "";
  }

  function isMobileViewport() {
    return isIosOrMobileDevice();
  }

  // ============================================================================
  // 3. EngineService (3-Tier Stockfish Worker + LRU Cache + UCI Queue)
  // ============================================================================

  class EngineService {
    constructor() {
      this.fallbackEngine = new FallbackTacticalEngine();
      this._cache = new Map(); // 64-entry LRU keyed by `${fen}|${elo}|${multiPv}`
      this._worker = null;
      this._inProcSend = null;
      this._workerBlobUrl = null;
      this._workerReady = false;
      this._workerPermanentlyFailed = false;
      this._bootFailures = 0;
      this._nextBootRetryAt = 0;
      this._deferredBootTimer = null;
      this._readyListeners = [];
      this._tier = "fallback";
      this._bootDiag = "boot";
      this._bootPromise = null;

      this._configuredSkill = -1;
      this._configuredLimitStrength = null;
      this._configuredUciElo = -1;
      this._configuredMultiPv = -1;
      this._pendingBestMoves = 0;
      this._awaitingReadyCallbacks = [];
      this._activeJob = null;
      this._queuedJob = null;
      this._reqCounter = 0;
    }

    static isIosOrMobile() {
      return isIosOrMobileDevice();
    }

    static eloToSkillLevel(elo) {
      const clamped = Math.max(800, Math.min(3200, Number(elo) || 2600));
      if (clamped >= 2500) return 20;
      return Math.max(0, Math.min(19, Math.round(((clamped - 800) / (2500 - 800)) * 19)));
    }

    static eloToMovetimeMs(elo, speedMode) {
      const clamped = Math.max(800, Math.min(3200, Number(elo) || 2600));
      const mode = speedMode === "fast" || speedMode === "slow" ? speedMode : "normal";
      const mobile = isMobileViewport();
      let ms;

      if (mode === "fast") {
        // ⚡ Nhanh — Siêu chớp (Bullet 1+0 / 2+1): instant response (~120..270ms)
        if (clamped < 2500) {
          const ratio = (clamped - 800) / (2500 - 800);
          ms = Math.round(115 + ratio * (210 - 115));
        } else {
          const highRatio = (clamped - 2500) / (3200 - 2500);
          ms = Math.round(220 + highRatio * (270 - 220));
        }
        if (mobile && ms > 230) ms = 230;
      } else if (mode === "slow") {
        // 🧠 Chậm — Cờ tiêu chuẩn / Đấu Bot cao: deep NNUE calculation (~320..1550ms)
        if (clamped < 2500) {
          const ratio = (clamped - 800) / (2500 - 800);
          ms = Math.round(320 + ratio * (850 - 320));
        } else {
          const highRatio = (clamped - 2500) / (3200 - 2500);
          ms = Math.round(950 + highRatio * (1550 - 950));
        }
        if (mobile && ms > 950) ms = 950;
      } else {
        // ⚖ Bình thường (Default) — Cờ chớp (Blitz 3+0 / 5+0): snappy & strong (~160..620ms)
        if (clamped < 2500) {
          const ratio = (clamped - 800) / (2500 - 800);
          ms = Math.round(160 + ratio * (410 - 160));
        } else {
          const highRatio = (clamped - 2500) / (3200 - 2500);
          ms = Math.round(440 + highRatio * (620 - 440));
        }
        if (mobile && ms > 480) ms = 480;
      }

      return ms;
    }

    getActiveTier() {
      return this._workerReady ? this._tier : "fallback";
    }

    getBootDiag() {
      return this._workerReady ? `ok:${this._tier}` : (this._bootDiag || "boot");
    }

    onReady(listener) {
      if (typeof listener !== "function") return;
      if (this._readyListeners.indexOf(listener) === -1) {
        this._readyListeners.push(listener);
      }
      if (this._workerReady && this._tier !== "fallback") {
        try {
          listener(this._tier);
        } catch (_) {}
      }
    }

    _notifyReadyListeners(tier) {
      if (!tier || tier === "fallback") return;
      for (let i = 0; i < this._readyListeners.length; i++) {
        try {
          this._readyListeners[i](tier);
        } catch (_) {}
      }
    }

    init() {
      if (this._workerReady) return Promise.resolve(this._tier);
      if (this._workerPermanentlyFailed) return Promise.resolve("fallback");
      if (!this._bootPromise && Date.now() < this._nextBootRetryAt) {
        return Promise.resolve("fallback");
      }
      if (!this._bootPromise) {
        this._bootPromise = this._bootThreeTierWorker()
          .then((tier) => {
            if (!tier || tier === "fallback") {
              this._bootPromise = null;
              this._bootFailures++;
              if (this._bootFailures >= 3) {
                this._workerPermanentlyFailed = true;
              } else {
                this._nextBootRetryAt = Date.now() + 4500;
              }
            } else {
              this._bootFailures = 0;
              this._nextBootRetryAt = 0;
              this._notifyReadyListeners(tier);
            }
            return tier || "fallback";
          })
          .catch(() => {
            this._bootPromise = null;
            this._bootFailures++;
            if (this._bootFailures >= 3) {
              this._workerPermanentlyFailed = true;
            } else {
              this._nextBootRetryAt = Date.now() + 4500;
            }
            return "fallback";
          });
      }
      return this._bootPromise;
    }

    async _bootThreeTierWorker() {
      const mobileCap = isIosOrMobileDevice();
      const targetInitPages = mobileCap ? 768 : 2048;   // 48 MB on iOS/Mobile vs 128 MB on Desktop
      const targetMaxPages = mobileCap ? 1024 : 4096;   // 64 MB cap on iOS/Mobile (no 2GB Gigacage!) vs 256 MB on Desktop
      const canUseBlobWorker = hasWebWorkerAndBlob();

      // Tier 1: Extension URL Mode (MV3 Content Script / Firefox / Edge / Safari Web Extension)
      const extWasmJsUrl = getExtensionResourceUrl("engine/stockfish.wasm.js");
      const extWasmBinUrl = getExtensionResourceUrl("engine/stockfish.wasm");
      if (canUseBlobWorker && extWasmJsUrl && extWasmBinUrl && hasWebAssemblySupport() && typeof fetch === "function") {
        try {
          const [jsResp, wasmResp] = await Promise.all([fetch(extWasmJsUrl), fetch(extWasmBinUrl)]);
          if (jsResp.ok && wasmResp.ok) {
            const [jsText, rawWasmBuf] = await Promise.all([jsResp.text(), wasmResp.arrayBuffer()]);
            const cappedBuf = capWasmMemoryBounds(rawWasmBuf, targetInitPages, targetMaxPages);
            const ok = await this._spawnAndHandshakeWasmBlobWorker(jsText, cappedBuf, "wasm-ext");
            if (ok) return this._tier;
          }
        } catch (_) {}
      }

      // Tier 1b: Extension ASM.js Blob fallback (engine/stockfish.js)
      const extJsUrl = getExtensionResourceUrl("engine/stockfish.js");
      if (canUseBlobWorker && extJsUrl && typeof fetch === "function") {
        try {
          const jsResp = await fetch(extJsUrl);
          if (jsResp.ok) {
            const jsText = await jsResp.text();
            const ok = await this._spawnAndHandshakePlainJsBlobWorker(jsText, "js-ext");
            if (ok) return this._tier;
          }
        } catch (_) {}
      }

      // Tier 2a: Direct Raw Binary Stockfish 19 WASM fetch (0 Base64, 0 Regex, 0 DecompressionStream!)
      if (
        !NS.EMBEDDED_ENGINE &&
        !_cachedRemoteEnginePayload &&
        hasWebAssemblySupport()
      ) {
        try {
          if (!_cachedRawWasmPayload) {
            const rawJsText = await fetchRemoteTextViaGm(LOCKED_RAW_WASM_JS_URL);
            const rawWasmBin = rawJsText ? await fetchRemoteBinaryViaGm(LOCKED_RAW_WASM_BIN_URL) : null;
            if (rawJsText && rawWasmBin && rawWasmBin.byteLength > 500000) {
              _cachedRawWasmPayload = { jsText: rawJsText, wasmBuf: rawWasmBin };
            } else {
              this._bootDiag = rawJsText ? "rbin0" : "rjs0";
            }
          }
          if (_cachedRawWasmPayload) {
            const rJs = _cachedRawWasmPayload.jsText;
            const rClone = _cachedRawWasmPayload.wasmBuf.slice(0);
            const rCapped = capWasmMemoryBounds(rClone, targetInitPages, targetMaxPages);
            if (canUseBlobWorker) {
              const ok = await this._spawnAndHandshakeWasmBlobWorker(rJs, rCapped, "wasm-raw");
              if (ok) {
                this._bootDiag = "ok:wasm-raw";
                return this._tier;
              }
              this._bootDiag = "rwrk";
            }
            const rClone2 = _cachedRawWasmPayload.wasmBuf.slice(0);
            const rCapped2 = capWasmMemoryBounds(rClone2, targetInitPages, targetMaxPages);
            const inProcRawOk = await this._spawnAndHandshakeInProcessWasm(rJs, rCapped2, "wasm-inproc");
            if (inProcRawOk) {
              this._bootDiag = "ok:wasm-inproc";
              return this._tier;
            }
            this._bootDiag = (this._bootDiag ? this._bootDiag + "|" : "") + "rinp";
          }
        } catch (err) {
          this._bootDiag = "rerr:" + String((err && err.name) || "e").slice(0, 8);
        }
      }

      // Tier 2b: Embedded / @require / Remote-Fetched Gzip-Base64 WASM Mode (.user.js on iOS Safari Userscripts / Tampermonkey)
      let embedded = NS.EMBEDDED_ENGINE || _cachedRemoteEnginePayload;
      if (
        (!embedded || !embedded.wasmGzB64) &&
        hasWebAssemblySupport()
      ) {
        const fetchedPayload = await fetchRemoteTextViaGm(LOCKED_ENGINE_REQUIRE_URL);
        if (fetchedPayload) {
          const wasmJsGzB64 = extractChunkedBase64Field(fetchedPayload, "wasmJsGzB64");
          const wasmGzB64 = extractChunkedBase64Field(fetchedPayload, "wasmGzB64");
          if (wasmJsGzB64 && wasmGzB64) {
            embedded = { wasmJsGzB64, wasmGzB64 };
            _cachedRemoteEnginePayload = embedded;
          } else {
            this._bootDiag = "b64:0";
          }
        } else {
          const hasGm =
            typeof GM_xmlhttpRequest === "function" ||
            (typeof GM !== "undefined" && GM && typeof GM.xmlHttpRequest === "function");
          this._bootDiag = hasGm ? "dl0" : "gm0";
        }
      }
      if (
        embedded &&
        typeof embedded.wasmJsGzB64 === "string" &&
        embedded.wasmJsGzB64.length > 0 &&
        typeof embedded.wasmGzB64 === "string" &&
        embedded.wasmGzB64.length > 0 &&
        hasWebAssemblySupport()
      ) {
        try {
          const wasmJsGzB64 = embedded.wasmJsGzB64;
          const wasmGzB64 = embedded.wasmGzB64;
          let jsText;
          let rawWasmBuf;
          if (mobileCap) {
            // Sequential decompression halves transient gzip heap peak on iOS WebContent
            jsText = await gunzipBase64(wasmJsGzB64, true);
            rawWasmBuf = await gunzipBase64(wasmGzB64, false);
          } else {
            [jsText, rawWasmBuf] = await Promise.all([
              gunzipBase64(wasmJsGzB64, true),
              gunzipBase64(wasmGzB64, false)
            ]);
          }
          let cappedBuf = capWasmMemoryBounds(rawWasmBuf, targetInitPages, targetMaxPages);
          rawWasmBuf = null;

          if (canUseBlobWorker) {
            const ok = await this._spawnAndHandshakeWasmBlobWorker(jsText, cappedBuf, "wasm-embedded");
            if (ok) {
              jsText = "";
              this._bootDiag = "ok:wasm-embedded";
              if (mobileCap) NS.EMBEDDED_ENGINE = null;
              return this._tier;
            }
            this._bootDiag = "ewrk";
          }

          // Tier 2c: In-Process Stockfish 19 WASM fallback when Safari WebExtension content scripts
          // block `new Worker(blobUrl)` (`WebKitBlobResource error 1` / `safari-web-extension://` isolation)
          const freshRawWasm = await gunzipBase64(wasmGzB64, false);
          cappedBuf = capWasmMemoryBounds(freshRawWasm, targetInitPages, targetMaxPages);
          const inProcOk = await this._spawnAndHandshakeInProcessWasm(jsText, cappedBuf, "wasm-inproc");
          jsText = "";
          if (inProcOk) {
            this._bootDiag = "ok:wasm-inproc";
            if (mobileCap) NS.EMBEDDED_ENGINE = null;
            return this._tier;
          }
          this._bootDiag = (this._bootDiag ? this._bootDiag + "|" : "") + "einp";
        } catch (err) {
          this._bootDiag = "gz:" + String((err && err.name) || "e").slice(0, 8);
        }
      } else if (!hasWebAssemblySupport()) {
        this._bootDiag = "nowa";
      }

      if (canUseBlobWorker && embedded && typeof embedded.jsGzB64 === "string" && embedded.jsGzB64.length > 0) {
        try {
          const jsText = await gunzipBase64(embedded.jsGzB64, true);
          const ok = await this._spawnAndHandshakePlainJsBlobWorker(jsText, "js-embedded");
          if (ok) return this._tier;
        } catch (_) {}
      }

      // Tier 3: Pure-JS FallbackTacticalEngine (retried automatically up to 3 times with backoff)
      this._tier = "fallback";
      return "fallback";
    }

    _spawnAndHandshakeWasmBlobWorker(wasmJsText, wasmArrayBuffer, tierName) {
      return new Promise((resolve) => {
        this._terminateWorkerOnly();
        let settled = false;
        let blobUrl = null;
        let w = null;

        const finish = (success) => {
          if (settled) return;
          settled = true;
          clearTimeout(bootTimer);
          if (success) {
            this._worker = w;
            this._workerReady = true;
            this._tier = tierName;
            this._configuredSkill = -1;
            this._configuredLimitStrength = null;
            this._configuredUciElo = -1;
            this._configuredMultiPv = -1;
            this._pendingBestMoves = 0;
            this._revokeBlobUrlSafe();
            this._attachRuntimeWorkerHandlers(w);
            resolve(true);
          } else {
            this._terminateWorkerOnly();
            resolve(false);
          }
        };

        const bootTimer = setTimeout(() => finish(false), isIosOrMobileDevice() ? 12000 : 6500);

        try {
          const wrappedCode = buildPreloadedWasmWorkerCode(wasmJsText);
          const blob = new Blob([wrappedCode], { type: "application/javascript" });
          blobUrl = URL.createObjectURL(blob);
          this._workerBlobUrl = blobUrl;
          w = new Worker(blobUrl);
          this._worker = w;

          const hashMb = isIosOrMobileDevice() ? 4 : 64;
          let sawUciOk = false;
          w.onmessage = (ev) => {
            const raw = typeof ev.data === "string" ? ev.data : String(ev.data || "");
            if (raw.indexOf("__duck_wasm_rejected__:") === 0) {
              finish(false);
              return;
            }
            const lines = raw.indexOf("\n") !== -1 ? raw.split(/\r?\n/) : [raw];
            for (let i = 0; i < lines.length; i++) {
              const trimmed = lines[i].trim();
              if (!trimmed) continue;
              if (!sawUciOk && trimmed === "uciok") {
                sawUciOk = true;
                try {
                  w.postMessage("setoption name Threads value 1");
                  w.postMessage(`setoption name Hash value ${hashMb}`);
                  w.postMessage("isready");
                } catch (_) {
                  finish(false);
                  return;
                }
              } else if (sawUciOk && trimmed === "readyok") {
                finish(true);
                return;
              }
            }
          };

          w.onerror = (err) => {
            if (err && typeof err.preventDefault === "function") err.preventDefault();
            finish(false);
          };

          w.onmessageerror = () => finish(false);

          // Zero-copy transfer of wasmArrayBuffer directly into Worker (avoids +1.85 MB slice copy on iOS)
          w.postMessage({ __duck_wasm__: wasmArrayBuffer }, [wasmArrayBuffer]);
          w.postMessage("uci");
        } catch (_) {
          finish(false);
        }
      });
    }

    _spawnAndHandshakeInProcessWasm(wasmJsText, wasmArrayBuffer, tierName) {
      return new Promise((resolve) => {
        if (typeof Function !== "function" || !hasWebAssemblySupport() || !wasmArrayBuffer) {
          resolve(false);
          return;
        }
        this._terminateWorkerOnly();
        let settled = false;
        let sawUciOk = false;
        let sendFn = null;
        let active = true;

        const finish = (success) => {
          if (settled) return;
          settled = true;
          clearTimeout(bootTimer);
          if (success && typeof sendFn === "function") {
            this._inProcSend = sendFn;
            this._workerReady = true;
            this._tier = tierName;
            this._configuredSkill = -1;
            this._configuredLimitStrength = null;
            this._configuredUciElo = -1;
            this._configuredMultiPv = -1;
            this._pendingBestMoves = 0;
            resolve(true);
          } else {
            active = false;
            this._terminateWorkerOnly();
            resolve(false);
          }
        };

        const bootTimer = setTimeout(() => finish(false), 12000);
        const selfEngine = this;
        const hashMb = isIosOrMobileDevice() ? 4 : 16;

        try {
          const fakeSelf = {
            location: {
              href: "https://duckchess.local/stockfish.wasm.js",
              origin: "https://duckchess.local",
              pathname: "/stockfish.wasm.js",
              hash: ""
            },
            WorkerGlobalScope: function () {},
            crypto: typeof crypto !== "undefined" ? crypto : undefined,
            performance: typeof performance !== "undefined" ? performance : undefined,
            TextDecoder: typeof TextDecoder !== "undefined" ? TextDecoder : undefined,
            TextEncoder: typeof TextEncoder !== "undefined" ? TextEncoder : undefined,
            Uint8Array: Uint8Array,
            Int8Array: Int8Array,
            Uint16Array: Uint16Array,
            Int16Array: Int16Array,
            Uint32Array: Uint32Array,
            Int32Array: Int32Array,
            Float32Array: Float32Array,
            Float64Array: Float64Array,
            ArrayBuffer: ArrayBuffer,
            DataView: DataView,
            Promise: Promise,
            Error: Error,
            TypeError: TypeError,
            RangeError: RangeError,
            Math: Math,
            Date: Date,
            JSON: JSON,
            Object: Object,
            Array: Array,
            String: String,
            Number: Number,
            Boolean: Boolean,
            RegExp: RegExp,
            Map: Map,
            Set: Set,
            setTimeout: (...args) => setTimeout(...args),
            clearTimeout: (...args) => clearTimeout(...args),
            setInterval: (...args) => setInterval(...args),
            clearInterval: (...args) => clearInterval(...args),
            WebAssembly: {
              Memory: WebAssembly.Memory,
              Table: WebAssembly.Table,
              Module: WebAssembly.Module,
              Instance: WebAssembly.Instance,
              compile: WebAssembly.compile.bind(WebAssembly),
              validate: WebAssembly.validate.bind(WebAssembly),
              instantiate: WebAssembly.instantiate.bind(WebAssembly),
              instantiateStreaming: (src, imp) =>
                Promise.resolve(src)
                  .then((r) => r.arrayBuffer())
                  .then((ab) => WebAssembly.instantiate(ab, imp))
            },
            Headers: typeof Headers !== "undefined" ? Headers : undefined,
            Response: typeof Response !== "undefined" ? Response : undefined,
            ReadableStream: typeof ReadableStream !== "undefined" ? ReadableStream : undefined,
            fetch: () => {
              const buf = wasmArrayBuffer;
              const u8 = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
              return Promise.resolve({
                ok: true,
                status: 200,
                statusText: "OK",
                headers: typeof Headers !== "undefined" ? new Headers({ "Content-Type": "application/wasm" }) : {},
                arrayBuffer: () =>
                  Promise.resolve(u8.buffer.slice(u8.byteOffset, u8.byteOffset + u8.byteLength)),
                body: {
                  getReader: () => {
                    let readDone = false;
                    return {
                      read: () => {
                        if (readDone) return Promise.resolve({ done: true, value: undefined });
                        readDone = true;
                        return Promise.resolve({ done: false, value: u8 });
                      }
                    };
                  }
                }
              });
            },
            postMessage: (msg) => {
              if (!active) return;
              const raw = typeof msg === "string" ? msg : String(msg || "");
              const lines = raw.indexOf("\n") !== -1 ? raw.split(/\r?\n/) : [raw];
              if (!settled) {
                for (let i = 0; i < lines.length; i++) {
                  const trimmed = lines[i].trim();
                  if (!trimmed) continue;
                  if (!sawUciOk && (trimmed === "uciok" || trimmed.slice(-5) === "uciok")) {
                    sawUciOk = true;
                    setTimeout(() => {
                      if (!active || settled) return;
                      try {
                        sendFn("setoption name Threads value 1");
                        sendFn(`setoption name Hash value ${hashMb}`);
                        sendFn("isready");
                      } catch (_) {
                        finish(false);
                      }
                    }, 0);
                  } else if (sawUciOk && (trimmed === "readyok" || trimmed.slice(-7) === "readyok")) {
                    finish(true);
                    return;
                  }
                }
                return;
              }
              if (sendFn !== selfEngine._inProcSend) return;
              setTimeout(() => {
                if (!active || sendFn !== selfEngine._inProcSend) return;
                for (let i = 0; i < lines.length; i++) {
                  if (lines[i]) selfEngine._handleWorkerUciLine(lines[i]);
                }
              }, 0);
            },
            close: () => {},
            addEventListener: () => {}
          };
          fakeSelf.self = fakeSelf;

          const factory = new Function(
            "self",
            "globalThis",
            "global",
            "window",
            "document",
            "process",
            "module",
            "require",
            "WorkerGlobalScope",
            "fetch",
            "WebAssembly",
            "Headers",
            "Response",
            "ReadableStream",
            "postMessage",
            "location",
            "setTimeout",
            "clearTimeout",
            "setInterval",
            "clearInterval",
            "var onmessage = null;\n" +
              wasmJsText +
              "\nreturn function(msg){ if (typeof onmessage === 'function') onmessage({ data: msg }); };"
          );
          sendFn = factory.call(
            fakeSelf,
            fakeSelf,
            fakeSelf,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            fakeSelf.WorkerGlobalScope,
            fakeSelf.fetch,
            fakeSelf.WebAssembly,
            fakeSelf.Headers,
            fakeSelf.Response,
            fakeSelf.ReadableStream,
            fakeSelf.postMessage,
            fakeSelf.location,
            fakeSelf.setTimeout,
            fakeSelf.clearTimeout,
            fakeSelf.setInterval,
            fakeSelf.clearInterval
          );
          if (typeof sendFn !== "function") {
            finish(false);
            return;
          }
          sendFn("uci");
        } catch (_) {
          finish(false);
        }
      });
    }

    _spawnAndHandshakePlainJsBlobWorker(jsText, tierName) {
      return new Promise((resolve) => {
        this._terminateWorkerOnly();
        let settled = false;
        let blobUrl = null;
        let w = null;

        const finish = (success) => {
          if (settled) return;
          settled = true;
          clearTimeout(bootTimer);
          if (success) {
            this._worker = w;
            this._workerReady = true;
            this._tier = tierName;
            this._configuredSkill = -1;
            this._configuredMultiPv = -1;
            this._pendingBestMoves = 0;
            this._revokeBlobUrlSafe();
            this._attachRuntimeWorkerHandlers(w);
            resolve(true);
          } else {
            this._terminateWorkerOnly();
            resolve(false);
          }
        };

        const bootTimer = setTimeout(() => finish(false), 3200);

        try {
          const blob = new Blob([jsText], { type: "application/javascript" });
          blobUrl = URL.createObjectURL(blob);
          this._workerBlobUrl = blobUrl;
          w = new Worker(blobUrl);
          this._worker = w;

          let sawUciOk = false;
          w.onmessage = (ev) => {
            const raw = typeof ev.data === "string" ? ev.data : String(ev.data || "");
            const lines = raw.indexOf("\n") !== -1 ? raw.split(/\r?\n/) : [raw];
            for (let i = 0; i < lines.length; i++) {
              const trimmed = lines[i].trim();
              if (!trimmed) continue;
              if (!sawUciOk && trimmed === "uciok") {
                sawUciOk = true;
                try {
                  w.postMessage("setoption name Hash value 16");
                  w.postMessage("isready");
                } catch (_) {
                  finish(false);
                  return;
                }
              } else if (sawUciOk && trimmed === "readyok") {
                finish(true);
                return;
              }
            }
          };

          w.onerror = (err) => {
            if (err && typeof err.preventDefault === "function") err.preventDefault();
            finish(false);
          };

          w.onmessageerror = () => finish(false);
          w.postMessage("uci");
        } catch (_) {
          finish(false);
        }
      });
    }

    _attachRuntimeWorkerHandlers(w) {
      w.onmessage = (ev) => {
        if (w !== this._worker) return;
        const raw = typeof ev.data === "string" ? ev.data : String(ev.data || "");
        const lines = raw.indexOf("\n") !== -1 ? raw.split(/\r?\n/) : [raw];
        for (let i = 0; i < lines.length; i++) {
          if (lines[i]) this._handleWorkerUciLine(lines[i]);
        }
      };

      w.onerror = () => {
        if (w !== this._worker) return;
        this._handleWorkerCrash();
      };

      w.onmessageerror = () => {
        if (w !== this._worker) return;
        this._handleWorkerCrash();
      };
    }

    _handleWorkerUciLine(line) {
      const trimmed = line.trim();
      if (!trimmed) return;

      if (trimmed === "readyok") {
        if (this._awaitingReadyCallbacks.length > 0) {
          const cb = this._awaitingReadyCallbacks.shift();
          cb(true);
        }
        return;
      }

      if (trimmed.indexOf("info ") === 0 && trimmed.indexOf(" pv ") !== -1) {
        const job = this._activeJob;
        if (job && job.goSent && !job.cancelled && this._pendingBestMoves === 1) {
          const parsed = parseInfoLine(job.pos, trimmed, job.turnSign);
          if (parsed) {
            job.pvMap.set(parsed.rank, parsed);
          }
        }
        return;
      }

      if (trimmed.indexOf("bestmove ") === 0) {
        this._pendingBestMoves = Math.max(0, this._pendingBestMoves - 1);
        const job = this._activeJob;

        // Ignore stale bestmove lines from previously stopped searches until pending count hits 0
        if (this._pendingBestMoves > 0) {
          return;
        }

        if (job && job.goSent) {
          clearTimeout(job.watchdogTimer);
          this._activeJob = null;

          if (!job.cancelled) {
            const parts = trimmed.split(/\s+/);
            const rawBest = parts.length >= 2 && parts[1] !== "(none)" ? parts[1] : null;
            const validBestObj = rawBest ? job.pos.parseUciMove(rawBest) : null;
            const result = this._finalizeEngineOutput(
              job.pos,
              job.pvMap,
              validBestObj ? validBestObj.uci() : null,
              job.multiPv,
              this._tier
            );
            if (result.bestMove) {
              this._putCache(job.cacheKey, result);
            }
            job.finish(result);
          } else {
            // Cancelled job resolves gracefully with quick fallback or partial lines without polluting cache
            const fallbackRes =
              job.pvMap.size > 0
                ? this._finalizeEngineOutput(job.pos, job.pvMap, null, job.multiPv, this._tier)
                : this.fallbackEngine.analyze(job.pos, 18, job.multiPv);
            job.finish(fallbackRes);
          }
        }

        this._pumpNextQueuedJob();
      }
    }

    _handleWorkerCrash() {
      this._terminateWorkerOnly();
      this._bootPromise = null;
      while (this._awaitingReadyCallbacks.length > 0) {
        const cb = this._awaitingReadyCallbacks.shift();
        cb(false);
      }
      if (this._activeJob) {
        const job = this._activeJob;
        clearTimeout(job.watchdogTimer);
        this._activeJob = null;
        job.finish(this.fallbackEngine.analyze(job.pos, 24, job.multiPv));
      }
      if (this._queuedJob) {
        const q = this._queuedJob;
        this._queuedJob = null;
        q.finish(this.fallbackEngine.analyze(q.pos, 24, q.multiPv));
      }
    }

    _postUci(cmd) {
      if (!this._workerReady) return false;
      if (this._worker) {
        try {
          this._worker.postMessage(cmd);
          return true;
        } catch (_) {
          return false;
        }
      }
      if (typeof this._inProcSend === "function") {
        try {
          this._inProcSend(cmd);
          return true;
        } catch (_) {
          return false;
        }
      }
      return false;
    }

    _awaitReadyBarrier(timeoutMs) {
      return new Promise((resolve) => {
        if ((!this._worker && typeof this._inProcSend !== "function") || !this._workerReady) {
          resolve(false);
          return;
        }
        let done = false;
        const timer = setTimeout(() => {
          if (done) return;
          done = true;
          resolve(false);
        }, timeoutMs);

        this._awaitingReadyCallbacks.push((ok) => {
          if (done) return;
          done = true;
          clearTimeout(timer);
          resolve(ok);
        });

        if (!this._postUci("isready")) {
          if (!done) {
            done = true;
            clearTimeout(timer);
            resolve(false);
          }
        }
      });
    }

    _getCache(key) {
      if (!this._cache.has(key)) return null;
      const val = this._cache.get(key);
      // Refresh LRU insertion order
      this._cache.delete(key);
      this._cache.set(key, val);
      return val;
    }

    _putCache(key, val) {
      if (this._cache.has(key)) {
        this._cache.delete(key);
      } else if (this._cache.size >= MAX_CACHE_ENTRIES) {
        const oldestKey = this._cache.keys().next().value;
        if (oldestKey !== undefined) this._cache.delete(oldestKey);
      }
      this._cache.set(key, val);
    }

    _finalizeEngineOutput(pos, pvMap, bestMoveUci, requestedMultiPv, tier) {
      const ordered = Array.from(pvMap.values()).sort((a, b) => a.rank - b.rank);
      const baseSuggestions = NS.MoveQualityClassifier
        ? NS.MoveQualityClassifier.buildMoveSuggestions(pos, ordered).slice(0, requestedMultiPv)
        : ordered.slice(0, requestedMultiPv).map((l, idx) => ({
            move: l.move,
            san: l.san,
            category: idx === 0 ? MoveCategory.BEST : MoveCategory.GOOD,
            evaluation: l.evaluation,
            depth: l.depth,
            lossCp: 0,
            reason: null,
            pv: l.pv
          }));

      const top = ordered[0] || null;
      const bestObj =
        (bestMoveUci && pos.parseUciMove(bestMoveUci)) ||
        (top && top.move && pos.parseUciMove(top.move)) ||
        null;

      return {
        fen: pos.toFen(),
        tier: tier,
        bestMove: bestObj ? bestObj.uci() : null,
        bestSan: bestObj ? pos.toSan(bestObj) : null,
        evaluation: top ? top.evaluation : null,
        depth: top ? top.depth : 0,
        lines: ordered.slice(0, requestedMultiPv),
        suggestions: baseSuggestions
      };
    }

    _decorateWithOpeningBook(pos, baseResult, openingKey, multiPv) {
      const baseSuggestions = Array.isArray(baseResult.suggestions)
        ? baseResult.suggestions.slice(0, multiPv)
        : [];
      const finalSuggestions =
        openingKey && NS.OpeningBook
          ? NS.OpeningBook.applyOpeningPreference(pos, baseSuggestions, openingKey)
          : baseSuggestions;
      const topSug = finalSuggestions[0] || null;

      return {
        fen: baseResult.fen,
        tier: baseResult.tier,
        bestMove: topSug ? topSug.move : baseResult.bestMove,
        bestSan: topSug ? topSug.san : baseResult.bestSan,
        evaluation: baseResult.evaluation || (topSug ? topSug.evaluation : null),
        depth: baseResult.depth,
        lines: Array.isArray(baseResult.lines) ? baseResult.lines.slice(0, multiPv) : [],
        suggestions: finalSuggestions
      };
    }

    stop() {
      if (this._queuedJob) {
        const q = this._queuedJob;
        this._queuedJob = null;
        q.cancelled = true;
        q.finish(this.fallbackEngine.analyze(q.pos, 18, q.multiPv));
      }
      if (this._activeJob && !this._activeJob.cancelled) {
        this._activeJob.cancelled = true;
        if (this._activeJob.goSent && !this._activeJob.stopSent) {
          this._activeJob.stopSent = true;
          this._postUci("stop");
        }
      }
    }

    async analyzePosition(rawPos, options) {
      const pos = ensurePosition(rawPos);
      if (!pos) {
        throw new Error("Invalid position passed to EngineService.analyzePosition");
      }

      const opts = options || {};
      const elo = Math.max(800, Math.min(3200, Number(opts.elo) || 2600));
      const speedMode =
        opts.speedMode === "fast" || opts.speedMode === "slow" ? opts.speedMode : "normal";
      const multiPv = Math.max(1, Math.min(MAX_MULTIPV, Number(opts.multiPv ?? opts.multipv) || 3));
      const movetimeMs = opts.movetimeMs
        ? Math.max(80, Math.min(4000, Number(opts.movetimeMs)))
        : EngineService.eloToMovetimeMs(elo, speedMode);

      let openingKey = typeof opts.openingKey === "string" ? opts.openingKey : "";
      if (!openingKey) {
        if (pos.whiteToMove && typeof opts.whiteOpeningKey === "string") {
          openingKey = opts.whiteOpeningKey;
        } else if (!pos.whiteToMove && typeof opts.blackOpeningKey === "string") {
          openingKey = opts.blackOpeningKey;
        }
      }

      const legalCount = pos.legalMoves().length;
      if (legalCount === 0) {
        const terminalEval = pos.isInCheck()
          ? { type: EvalType.MATE, value: pos.whiteToMove ? -1 : 1 }
          : { type: EvalType.CP, value: 0 };
        return {
          fen: pos.toFen(),
          tier: this.getActiveTier(),
          bestMove: null,
          bestSan: null,
          evaluation: terminalEval,
          depth: 0,
          lines: [],
          suggestions: []
        };
      }

      const fen = pos.toFen();
      const positionSpec = this._resolveUciPositionSpec(pos, opts.movesUci);
      const cacheKey = `${fen}|${positionSpec.historyKey}|${elo}|${speedMode}|${multiPv}`;
      const cached = this._getCache(cacheKey);
      if (cached) {
        return this._decorateWithOpeningBook(pos, cached, openingKey, multiPv);
      }

      // Trigger background worker boot on first call without blocking instant response.
      // On iOS/Mobile during active Chess.com Bot startup, yield 850ms first so Chess.com's own Bot WASM JIT
      // finishes its compiler scratch allocation before our Worker compiles WASM (prevents dual-JIT RAM spike!).
      if (!this._workerReady && !this._workerPermanentlyFailed) {
        if (opts.waitForWorker) {
          this.init();
          if (this._bootPromise) await this._bootPromise;
        } else if (isIosOrMobileDevice() && !this._bootPromise && !this._deferredBootTimer) {
          this._deferredBootTimer = setTimeout(() => {
            this._deferredBootTimer = null;
            this.init();
          }, 850);
        } else if (!isIosOrMobileDevice()) {
          this.init();
        }
      }

      // Tier 3 instant fallback when worker is still booting or unavailable (never poison cache!)
      if (!this._workerReady) {
        const fbResult = this.fallbackEngine.analyze(pos, Math.min(85, movetimeMs), multiPv);
        return this._decorateWithOpeningBook(pos, fbResult, openingKey, multiPv);
      }

      const effectiveMovetimeMs =
        this._tier === "wasm-inproc"
          ? Math.min(movetimeMs, speedMode === "fast" ? 180 : speedMode === "slow" ? 520 : 280)
          : movetimeMs;

      const baseResult = await this._enqueueUciSearch(
        pos,
        positionSpec.command,
        legalCount,
        elo,
        speedMode,
        multiPv,
        effectiveMovetimeMs,
        cacheKey
      );
      return this._decorateWithOpeningBook(pos, baseResult, openingKey, multiPv);
    }

    _resolveUciPositionSpec(pos, rawMovesUci) {
      const fen = pos.toFen();
      if (
        Array.isArray(rawMovesUci) &&
        rawMovesUci.length > 0 &&
        rawMovesUci.length <= 600 &&
        NS.ChessPosition &&
        typeof NS.ChessPosition.start === "function"
      ) {
        try {
          let cur = NS.ChessPosition.start();
          const verified = [];
          for (let i = 0; i < rawMovesUci.length; i++) {
            const tok = String(rawMovesUci[i] || "").trim().toLowerCase();
            if (!isValidUciMoveToken(tok)) {
              cur = null;
              break;
            }
            const mv = cur.parseUciMove(tok);
            if (!mv) {
              cur = null;
              break;
            }
            verified.push(mv.uci());
            cur = cur.applyMove(mv);
          }
          if (cur) {
            const targetCore = fen.split(" ").slice(0, 4).join(" ");
            const replayedCore = cur.toFen().split(" ").slice(0, 4).join(" ");
            if (targetCore === replayedCore) {
              return {
                command: `position startpos moves ${verified.join(" ")}`,
                historyKey: `h${verified.length}`
              };
            }
          }
        } catch (_) {}
      }
      return {
        command: `position fen ${fen}`,
        historyKey: "f0"
      };
    }

    _enqueueUciSearch(pos, positionCmd, legalCount, elo, speedMode, multiPv, movetimeMs, cacheKey) {
      return new Promise((resolve) => {
        const job = {
          id: ++this._reqCounter,
          pos: pos,
          positionCmd: positionCmd,
          legalCount: legalCount,
          elo: elo,
          speedMode: speedMode || "normal",
          multiPv: multiPv,
          movetimeMs: movetimeMs,
          cacheKey: cacheKey,
          turnSign: pos.whiteToMove ? 1 : -1,
          pvMap: new Map(),
          goSent: false,
          stopSent: false,
          cancelled: false,
          watchdogTimer: null,
          finish: resolve
        };

        // Coalesce any unstarted queued job immediately
        if (this._queuedJob) {
          const staleQueued = this._queuedJob;
          this._queuedJob = null;
          staleQueued.cancelled = true;
          staleQueued.finish(this.fallbackEngine.analyze(staleQueued.pos, 16, staleQueued.multiPv));
        }

        // Interrupt any currently running search cleanly via UCI "stop"
        if (this._activeJob || this._pendingBestMoves > 0) {
          this._queuedJob = job;
          if (this._activeJob && !this._activeJob.cancelled) {
            this._activeJob.cancelled = true;
            if (this._activeJob.goSent && !this._activeJob.stopSent) {
              this._activeJob.stopSent = true;
              this._postUci("stop");
            }
          }
          return;
        }

        this._startUciJob(job);
      });
    }

    async _pumpNextQueuedJob() {
      if (this._activeJob || this._pendingBestMoves > 0 || !this._queuedJob) return;
      const nextJob = this._queuedJob;
      this._queuedJob = null;
      if (nextJob.cancelled || !this._workerReady) {
        nextJob.finish(this.fallbackEngine.analyze(nextJob.pos, 22, nextJob.multiPv));
        return;
      }
      await this._startUciJob(nextJob);
    }

    async _startUciJob(job) {
      this._activeJob = job;

      // Sync fence ensures zero stale info lines leak across consecutive searches
      const readyOk = await this._awaitReadyBarrier(1500);
      if (!readyOk) {
        if (this._activeJob === job) this._activeJob = null;
        this._handleWorkerCrash();
        job.finish(this.fallbackEngine.analyze(job.pos, 24, job.multiPv));
        return;
      }

      if (job.cancelled || this._queuedJob) {
        if (this._activeJob === job) this._activeJob = null;
        job.finish(this.fallbackEngine.analyze(job.pos, 18, job.multiPv));
        this._pumpNextQueuedJob();
        return;
      }

      // True Stockfish 19 NNUE strength calibration:
      // - ELO >= 2500: Unlock 100% unthrottled NNUE strength (UCI_LimitStrength=false, Skill Level=20)
      // - 1350 <= ELO < 2500: Use native Stockfish 19 UCI_LimitStrength=true + UCI_Elo
      // - ELO < 1350: Use Skill Level (0..5) for beginner-friendly play below 1320
      const useLimitStrength = job.elo >= 1350 && job.elo < 2500;
      const targetUciElo = useLimitStrength ? Math.max(1320, Math.min(2450, Math.round(job.elo))) : -1;
      const targetSkill = job.elo >= 1350 ? 20 : Math.max(0, Math.min(6, Math.round(((job.elo - 800) / 550) * 6)));

      if (useLimitStrength !== this._configuredLimitStrength) {
        this._postUci(`setoption name UCI_LimitStrength value ${useLimitStrength ? "true" : "false"}`);
        this._configuredLimitStrength = useLimitStrength;
        if (!useLimitStrength) {
          this._configuredUciElo = -1;
        }
      }
      if (useLimitStrength && targetUciElo !== this._configuredUciElo) {
        this._postUci(`setoption name UCI_Elo value ${targetUciElo}`);
        this._configuredUciElo = targetUciElo;
      }
      if (targetSkill !== this._configuredSkill) {
        this._postUci(`setoption name Skill Level value ${targetSkill}`);
        this._configuredSkill = targetSkill;
      }

      // Single-thread WASM optimization (mirrors Android StockfishUciEngine.kt):
      // - On Mobile / iOS / In-Process WASM in Fast mode (<= 260ms): searchPv = 1 (100% CPU on best move)
      // - At 3100..3200 ("Tối đa"), Fast >=2500, or Mobile WASM: cap at 2 PVs for +50% search depth
      const isSingleThreadConstrained = isIosOrMobileDevice() || this._tier === "wasm-inproc";
      let desiredMultiPv = job.multiPv;
      if (isSingleThreadConstrained && job.movetimeMs <= 260 && job.elo >= 2500) {
        desiredMultiPv = 1;
      } else if (
        job.elo >= 3100 ||
        (job.speedMode === "fast" && job.elo >= 2500) ||
        (isSingleThreadConstrained && job.elo >= 2500)
      ) {
        desiredMultiPv = Math.min(2, job.multiPv);
      }
      const searchPv =
        desiredMultiPv <= 1 || job.legalCount < 2
          ? 1
          : Math.max(2, Math.min(desiredMultiPv, job.legalCount));
      if (searchPv !== this._configuredMultiPv) {
        this._postUci(`setoption name MultiPV value ${searchPv}`);
        this._configuredMultiPv = searchPv;
      }

      this._postUci(job.positionCmd || `position fen ${job.pos.toFen()}`);
      job.goSent = true;
      this._pendingBestMoves++;

      if (!this._postUci(`go movetime ${job.movetimeMs}`)) {
        this._pendingBestMoves = Math.max(0, this._pendingBestMoves - 1);
        if (this._activeJob === job) this._activeJob = null;
        this._handleWorkerCrash();
        job.finish(this.fallbackEngine.analyze(job.pos, 24, job.multiPv));
        return;
      }

      job.watchdogTimer = setTimeout(() => {
        if (this._activeJob !== job) return;
        this._handleWorkerCrash();
      }, job.movetimeMs + 3000);
    }

    async findPremoveSuggestion(rawPos, options) {
      const pos = ensurePosition(rawPos);
      if (!pos || !NS.MoveQualityClassifier) return null;

      const mating = NS.MoveQualityClassifier.findMatingPremove(pos);
      if (mating) {
        return {
          move: mating.move,
          san: mating.san,
          displayMove: mating.displayMove,
          category: MoveCategory.PREMOVE,
          evaluation: { type: EvalType.MATE, value: pos.whiteToMove ? -1 : 1 },
          depth: 2,
          lossCp: 0,
          reason: mating.reason,
          pv: [mating.move]
        };
      }

      const forcedPos = NS.MoveQualityClassifier.findForcedRecaptureOrReplyPremove(pos);
      if (!forcedPos) return null;

      const res = await this.analyzePosition(
        forcedPos,
        Object.assign({}, options || {}, { multiPv: 1 })
      );
      const top = res && res.suggestions && res.suggestions[0];
      if (!top) return null;
      return Object.assign({}, top, {
        category: MoveCategory.PREMOVE,
        reason: forcedPos.forcedReplySan
          ? `Premove sau nước bắt buộc ${forcedPos.forcedReplySan}`
          : "Premove an toàn"
      });
    }

    _revokeBlobUrlSafe() {
      if (this._workerBlobUrl) {
        try {
          URL.revokeObjectURL(this._workerBlobUrl);
        } catch (_) {}
        this._workerBlobUrl = null;
      }
    }

    _terminateWorkerOnly() {
      this._workerReady = false;
      this._pendingBestMoves = 0;
      this._inProcSend = null;
      if (this._worker) {
        try {
          this._worker.terminate();
        } catch (_) {}
        this._worker = null;
      }
      this._revokeBlobUrlSafe();
    }

    destroy() {
      this.stop();
      this._terminateWorkerOnly();
      this._bootPromise = null;
    }
  }

  NS.FallbackTacticalEngine = FallbackTacticalEngine;
  NS.EngineService = EngineService;
})(typeof globalThis !== "undefined" ? globalThis : window);

/* ==================== auth-quota-service.js ==================== */
/**
 * DuckChess Universal Browser Extension & iOS Safari Userscript
 * Security-Hardened Auth, PKCE Handoff, Daily 5-Game Quota (`00:00 UTC+7`), & VietQR Service (v2.6.2)
 *
 * Security Invariants (Round 2 Hardened):
 * - Private Closure `WeakMap` Vault: Bearer session token & `pollVerifier` live strictly inside `_privateVault`
 *   (NEVER exposed on `this._token` or `window.__DUCKCHESS_UNIVERSAL_CONTROLLER__`)
 * - Zero `window.localStorage` AND zero `window.sessionStorage` usage (100% immune to Main-World tampering)
 * - PKCE Handoff: 32-byte CSPRNG `pollVerifier` kept in private vault; only `SHA-256(pollVerifier)` sent on URL
 * - Active Lease Map with 45m Idle TTL, 3h Hard Cap, Non-Regressing `ply` Guard, and Mid-Game (`ply >= 10`) Server Sync
 * - Fail-closed `postMessage` (`expectedOrigin` + `ev.origin === expectedOrigin` + `ev.source === popupWin`)
 */
(function (root) {
  "use strict";

  const NS = (root.DuckChess = root.DuckChess || {});

  const PROD_API_BASE = "https://duckchess.chesstutor.workers.dev";
  const INITIAL_BOARD_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR";
  const TOKEN_RE = /^[0-9a-f]{64}$/i;
  const LEASE_IDLE_TTL_MS = 45 * 60 * 1000;
  const LEASE_HARD_CAP_MS = 3 * 3600 * 1000;

  // Private closure vault: protects Bearer token, PKCE verifier, and anti-tamper lease state from Main-World scripts
  const _privateVault = new WeakMap();

  function getVault(instance) {
    let v = _privateVault.get(instance);
    if (!v) {
      v = {
        token: null,
        pollVerifier: null,
        authPopupWin: null,
        serverVerifiedSession: false,
        leasedGames: new Map(), // gameHash -> { leasedAtMs, lastSeenMs, maxPly, syncedMidGame }
        leasedPreviews: new Map(), // previewGameHash -> leasedAtMs (prevents spamming /consume on ELO slider drags at ply < 4)
        rejectedHashes: new Set(),
        rematchSeq: 1,
        lastPathKey: "",
        activeGameHash: "",
        activeGamePrefix: "",
        activeOpeningAnchor: "",
        hadMidGameBoard: false
      };
      _privateVault.set(instance, v);
    }
    return v;
  }

  function randomHex(byteLen) {
    if (typeof crypto === "undefined" || typeof crypto.getRandomValues !== "function") {
      throw new Error("Trình duyệt không hỗ trợ bộ sinh số ngẫu nhiên mật mã (Web Crypto CSPRNG).");
    }
    const arr = new Uint8Array(byteLen);
    crypto.getRandomValues(arr);
    let out = "";
    for (let i = 0; i < arr.length; i++) {
      out += arr[i].toString(16).padStart(2, "0");
    }
    return out;
  }

  const SHA256_K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ]);

  function rotr32(x, n) {
    return (x >>> n) | (x << (32 - n));
  }

  function sha256HexSync(asciiStr) {
    const str = String(asciiStr || "");
    const msgLen = str.length;
    const bitLenHi = Math.floor((msgLen * 8) / 0x100000000);
    const bitLenLo = (msgLen * 8) >>> 0;
    const totalLen = (((msgLen + 9 + 63) >> 6) << 6);
    const buf = new Uint8Array(totalLen);
    for (let i = 0; i < msgLen; i++) {
      buf[i] = str.charCodeAt(i) & 0xff;
    }
    buf[msgLen] = 0x80;
    const dv = new DataView(buf.buffer);
    dv.setUint32(totalLen - 8, bitLenHi, false);
    dv.setUint32(totalLen - 4, bitLenLo, false);

    let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
    let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
    const w = new Uint32Array(64);

    for (let off = 0; off < totalLen; off += 64) {
      for (let i = 0; i < 16; i++) {
        w[i] = dv.getUint32(off + i * 4, false);
      }
      for (let i = 16; i < 64; i++) {
        const s0 = rotr32(w[i - 15], 7) ^ rotr32(w[i - 15], 18) ^ (w[i - 15] >>> 3);
        const s1 = rotr32(w[i - 2], 17) ^ rotr32(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
      }
      let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
      for (let i = 0; i < 64; i++) {
        const S1 = rotr32(e, 6) ^ rotr32(e, 11) ^ rotr32(e, 25);
        const ch = (e & f) ^ (~e & g);
        const temp1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
        const S0 = rotr32(a, 2) ^ rotr32(a, 13) ^ rotr32(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e;
        e = (d + temp1) >>> 0;
        d = c; c = b; b = a;
        a = (temp1 + temp2) >>> 0;
      }
      h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0;
      h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;
    }

    return [h0, h1, h2, h3, h4, h5, h6, h7]
      .map((x) => (x >>> 0).toString(16).padStart(8, "0"))
      .join("");
  }

  function fnv1aHex(str) {
    let h1 = 0x811c9dc5;
    let h2 = 0x01000193;
    const s = String(str || "");
    for (let i = 0; i < s.length; i++) {
      const code = s.charCodeAt(i);
      h1 ^= code;
      h1 = Math.imul(h1, 0x01000193);
      h2 ^= code + (i & 0xff);
      h2 = Math.imul(h2, 0x85ebca6b);
    }
    return (h1 >>> 0).toString(16).padStart(8, "0") + (h2 >>> 0).toString(16).padStart(8, "0");
  }

  function clampNonNegInt(val, maxVal, fallback) {
    const n = Number(val);
    if (!Number.isFinite(n)) return fallback;
    const r = Math.floor(n);
    if (r < 0) return 0;
    return r > maxVal ? maxVal : r;
  }

  function getVietnamDateLocal(nowMs) {
    const shifted = (nowMs || Date.now()) + 7 * 3600 * 1000;
    return new Date(shifted).toISOString().slice(0, 10);
  }

  function sanitizeIntlPaymentInfo(rawIntl) {
    if (!rawIntl || typeof rawIntl !== "object") return null;
    return Object.assign({}, rawIntl, { fallbackCheckoutUrl: null });
  }

  // Proactively scrub legacy v2.6.0/v2.6.1 sessionStorage keys if present
  try {
    if (typeof sessionStorage !== "undefined") {
      sessionStorage.removeItem("dc_ext_rematch_seq_v26");
      sessionStorage.removeItem("dc_ext_active_game_hash_v26");
      sessionStorage.removeItem("dc_ext_rematch_seq_v261");
      sessionStorage.removeItem("dc_ext_active_game_hash_v261");
      sessionStorage.removeItem("dc_ext_last_path_v261");
    }
  } catch (_) {}

  class AuthQuotaService {
    constructor(options) {
      const opts = options || {};
      this.apiBaseUrl = PROD_API_BASE;
      this._onChange = typeof opts.onChange === "function" ? opts.onChange : null;
      this._onVipUnlocked = typeof opts.onVipUnlocked === "function" ? opts.onVipUnlocked : null;

      this._user = null;
      this._quota = null;
      this._initReadyPromise = null;
      this._loading = false;
      this._errorText = null;

      this._leasedDateVn = getVietnamDateLocal();
      this._inflightConsumeKey = "";
      this._inflightConsumePromise = null;

      this._handoffPollTimer = null;
      this._billingPollTimer = null;
      this._upgradeModalOpen = false;
      this._lastPolarCheckoutId = "";
      this._intlCheckoutOpening = false;
      this._onMessageBound = null;

      getVault(this);
    }

    _resolveActiveLang(langSetting) {
      const candidate =
        langSetting !== undefined && langSetting !== null
          ? langSetting
          : typeof NS.loadSettings === "function"
          ? NS.loadSettings().lang
          : undefined;
      return typeof NS.resolveLang === "function"
        ? NS.resolveLang(candidate)
        : candidate === "en"
        ? "en"
        : "vi";
    }

    _loc(viText, enText, langSetting) {
      return this._resolveActiveLang(langSetting) === "vi" ? viText : enText;
    }

    _isAllowedPolarCheckoutUrl(rawUrl) {
      const trimmed = String(rawUrl || "").trim();
      if (!trimmed || /\s/.test(trimmed)) return false;
      let u = null;
      try {
        u = new URL(trimmed);
      } catch (_) {
        return false;
      }
      if (u.protocol !== "https:") return false;
      if (u.username || u.password) return false;
      const host = String(u.hostname || "").toLowerCase();
      return host === "polar.sh" || host.slice(-9) === ".polar.sh";
    }

    hasToken() {
      return Boolean(getVault(this).token);
    }

    init() {
      this._installPostMessageListener();
      this._initReadyPromise = (async () => {
        await this._restorePersistedAuth();
        if (this.hasToken()) {
          await this.refreshQuotaStatus(true);
        } else {
          this._emitChange();
        }
      })();
      return this._initReadyPromise;
    }

    destroy() {
      this._stopHandoffPolling();
      this._stopBillingPolling();
      if (this._onMessageBound && typeof window !== "undefined") {
        window.removeEventListener("message", this._onMessageBound);
      }
    }

    async _restorePersistedAuth() {
      try {
        if (typeof NS.readIsolatedAuthString !== "function") return;
        const raw = await NS.readIsolatedAuthString(NS.AUTH_STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.token === "string" && TOKEN_RE.test(parsed.token.trim())) {
          const vault = getVault(this);
          vault.token = parsed.token.trim();
          vault.serverVerifiedSession = false;
          this._user = parsed.user && typeof parsed.user === "object" ? parsed.user : null;
          if (parsed.quota && typeof parsed.quota === "object") {
            const q = parsed.quota;
            this._quota = {
              isVip: false,
              vipUntilMs: 0,
              vipDaysLeft: 0,
              dailyLimit: clampNonNegInt(q.dailyLimit, 50, 5) || 5,
              gamesUsedToday: clampNonNegInt(q.gamesUsedToday, 50, 0),
              gamesLeftToday: clampNonNegInt(q.gamesLeftToday, 50, 5),
              dateVn: String(q.dateVn || getVietnamDateLocal()),
              nextResetAtMs: clampNonNegInt(q.nextResetAtMs, 9999999999999, 0),
              payment: q.payment && typeof q.payment === "object" ? q.payment : null,
              intlPayment: sanitizeIntlPaymentInfo(
                q.intlPayment || (this._quota && this._quota.intlPayment) || null
              ),
              recommendedPaymentProvider:
                q.recommendedPaymentProvider ||
                (this._quota && this._quota.recommendedPaymentProvider) ||
                null
            };
          }
        }
      } catch (_) {}
    }

    async _persistAuth() {
      if (typeof NS.writeIsolatedAuthString !== "function") return;
      const vault = getVault(this);
      if (!vault.token) {
        await NS.writeIsolatedAuthString(NS.AUTH_STORAGE_KEY, "");
        return;
      }
      const payload = {
        token: vault.token,
        user: this._user,
        quota: this._quota
      };
      await NS.writeIsolatedAuthString(NS.AUTH_STORAGE_KEY, JSON.stringify(payload));
    }

    _rolloverDayIfNeeded() {
      const todayVn = getVietnamDateLocal();
      if (this._leasedDateVn !== todayVn) {
        const vault = getVault(this);
        this._leasedDateVn = todayVn;
        vault.leasedGames.clear();
        vault.leasedPreviews.clear();
        vault.rejectedHashes.clear();
        vault.activeGameHash = "";
        vault.activeGamePrefix = "";
        vault.activeOpeningAnchor = "";
        if (this._quota && !this._quota.isVip) {
          this._quota.dateVn = todayVn;
          this._quota.gamesUsedToday = 0;
          this._quota.gamesLeftToday = NS.BILLING_CONSTANTS ? NS.BILLING_CONSTANTS.FREE_DAILY_LIMIT : 5;
        }
        this._persistAuth();
      }
    }

    _installPostMessageListener() {
      if (typeof window === "undefined" || this._onMessageBound) return;
      let expectedOrigin = "";
      try {
        expectedOrigin = new URL(this.apiBaseUrl).origin;
      } catch (_) {
        expectedOrigin = "";
      }

      this._onMessageBound = (ev) => {
        if (!ev || !ev.data || typeof ev.data !== "object") return;
        const vault = getVault(this);
        if (!expectedOrigin || expectedOrigin === "null" || ev.origin !== expectedOrigin) return;
        if (!vault.authPopupWin || ev.source !== vault.authPopupWin) return;
        if (ev.data.type !== "DUCKCHESS_EXT_AUTH") return;
        const tok = String(ev.data.token || "").trim();
        if (!TOKEN_RE.test(tok)) return;
        this._stopHandoffPolling();
        this._acceptAuthenticatedSession(tok, ev.data.user || null, ev.data.quota || null);
      };
      window.addEventListener("message", this._onMessageBound);
    }

    _acceptAuthenticatedSession(token, user, quota) {
      const vault = getVault(this);
      vault.token = token;
      vault.serverVerifiedSession = Boolean(quota);
      if (user && typeof user === "object") this._user = user;
      if (quota && typeof quota === "object") {
        this._applyQuotaObject(quota, true);
      }
      this._errorText = null;
      this._loading = false;
      this._persistAuth();
      this._emitChange();
      if (!quota) {
        this.refreshQuotaStatus(true);
      }
    }

    _applyQuotaObject(q, fromVerifiedServer) {
      if (!q || typeof q !== "object") return;
      const vault = getVault(this);
      const wasVip = Boolean(vault.serverVerifiedSession && this._quota && this._quota.isVip);
      if (fromVerifiedServer) {
        vault.serverVerifiedSession = true;
      }
      if (q.user && typeof q.user === "object") this._user = q.user;
      const dailyLimit = clampNonNegInt(q.dailyLimit, 50, 5) || 5;
      const isVip = Boolean(fromVerifiedServer && q.isVip);
      this._quota = {
        isVip: isVip,
        vipUntilMs: isVip ? clampNonNegInt(q.vipUntilMs, 9999999999999, 0) : 0,
        vipDaysLeft: isVip ? clampNonNegInt(q.vipDaysLeft, 3650, 0) : 0,
        dailyLimit: dailyLimit,
        gamesUsedToday: clampNonNegInt(q.gamesUsedToday, 50, 0),
        gamesLeftToday: isVip ? 9999 : clampNonNegInt(q.gamesLeftToday, dailyLimit, dailyLimit),
        dateVn: String(q.dateVn || getVietnamDateLocal()),
        nextResetAtMs: clampNonNegInt(q.nextResetAtMs, 9999999999999, 0),
        payment: q.payment || (this._quota && this._quota.payment) || null,
        intlPayment: sanitizeIntlPaymentInfo(
          q.intlPayment || (this._quota && this._quota.intlPayment) || null
        ),
        recommendedPaymentProvider:
          q.recommendedPaymentProvider ||
          (this._quota && this._quota.recommendedPaymentProvider) ||
          null
      };
      if (this._quota.isVip) {
        vault.rejectedHashes.clear();
        if (!wasVip) {
          this._upgradeModalOpen = false;
          this._stopBillingPolling();
          if (this._onVipUnlocked) {
            try {
              this._onVipUnlocked(this.getSnapshot());
            } catch (_) {}
          }
        }
      }
    }

    async _apiRequest(method, path, bodyObj, tokenOverride) {
      const vault = getVault(this);
      const activeToken = tokenOverride !== undefined ? tokenOverride : vault.token;
      const headers = {
        Accept: "application/json",
        "X-DuckChess-Client": "ext-universal-v280"
      };
      if (activeToken) {
        headers.Authorization = "Bearer " + activeToken;
      }
      if (bodyObj !== undefined && bodyObj !== null) {
        headers["Content-Type"] = "application/json";
      }

      const extRuntime =
        typeof chrome !== "undefined" &&
        chrome &&
        chrome.runtime &&
        typeof chrome.runtime.sendMessage === "function" &&
        chrome.runtime.id
          ? chrome.runtime
          : typeof browser !== "undefined" &&
            browser &&
            browser.runtime &&
            typeof browser.runtime.sendMessage === "function"
          ? browser.runtime
          : null;

      if (extRuntime) {
        const bgResult = await new Promise((resolve) => {
          let settled = false;
          const timer = setTimeout(() => {
            if (!settled) {
              settled = true;
              resolve(null);
            }
          }, 8000);
          try {
            extRuntime.sendMessage(
              {
                type: "DUCKCHESS_API_FETCH",
                method: method,
                path: path,
                headers: headers,
                body: bodyObj || null
              },
              (resp) => {
                if (settled) return;
                settled = true;
                clearTimeout(timer);
                const lastErr =
                  typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.lastError
                    ? chrome.runtime.lastError
                    : null;
                if (lastErr || !resp || typeof resp !== "object") {
                  resolve(null);
                  return;
                }
                resolve(resp);
              }
            );
          } catch (_) {
            if (!settled) {
              settled = true;
              clearTimeout(timer);
              resolve(null);
            }
          }
        });
        if (bgResult && bgResult.status > 0) {
          return bgResult;
        }
      }

      const gmXhr =
        typeof GM_xmlhttpRequest === "function"
          ? GM_xmlhttpRequest
          : typeof GM !== "undefined" && GM && typeof GM.xmlHttpRequest === "function"
          ? GM.xmlHttpRequest.bind(GM)
          : null;

      if (gmXhr) {
        const gmRes = await new Promise((resolve) => {
          try {
            gmXhr({
              method: method,
              url: this.apiBaseUrl + path,
              headers: headers,
              data: bodyObj ? JSON.stringify(bodyObj) : undefined,
              timeout: 10000,
              onload: function (res) {
                let data = {};
                try {
                  data = res.responseText ? JSON.parse(res.responseText) : {};
                } catch (_) {
                  data = { ok: false, error: "Phản hồi JSON không hợp lệ." };
                }
                resolve({
                  ok: res.status >= 200 && res.status < 300,
                  status: res.status,
                  data: data
                });
              },
              onerror: function () {
                resolve(null);
              },
              ontimeout: function () {
                resolve(null);
              }
            });
          } catch (_) {
            resolve(null);
          }
        });
        if (gmRes) return gmRes;
      }

      const currentHost =
        typeof window !== "undefined" && window.location
          ? String(window.location.hostname || "").toLowerCase()
          : "";
      if (/(?:^|\.)lichess\.org$/.test(currentHost)) {
        return {
          ok: false,
          status: 0,
          data: {
            ok: false,
            cspRestricted: true,
            error: "Trình duyệt hiện tại trên Lichess cần cấp quyền GM_xmlhttpRequest hoặc cài bản Extension."
          }
        };
      }

      try {
        const fetchOpts = {
          method: method,
          headers: headers,
          cache: "no-store",
          credentials: "omit"
        };
        if (bodyObj !== undefined && bodyObj !== null && method !== "GET") {
          fetchOpts.body = JSON.stringify(bodyObj);
        }
        const res = await fetch(this.apiBaseUrl + path, fetchOpts);
        let data = {};
        try {
          data = await res.json();
        } catch (_) {}
        return {
          ok: res.ok,
          status: res.status,
          data: data
        };
      } catch (_) {
        return {
          ok: false,
          status: 0,
          data: { ok: false, error: "Không thể kết nối máy chủ DuckChess." }
        };
      }
    }

    openLoginPopup(langSetting) {
      const vault = getVault(this);
      const pollVerifier = randomHex(32).toLowerCase();
      const handoffChallenge = sha256HexSync(pollVerifier);
      vault.pollVerifier = pollVerifier;

      const lang = this._resolveActiveLang(langSetting);
      const origin = typeof window !== "undefined" && window.location ? window.location.origin : "";
      const popupUrl =
        this.apiBaseUrl +
        "/api/ext/auth/popup?handoff=" +
        encodeURIComponent(handoffChallenge) +
        "&origin=" +
        encodeURIComponent(origin) +
        "&lang=" +
        encodeURIComponent(lang);

      if (typeof window !== "undefined") {
        const w = 430;
        const h = 650;
        const left = Math.max(0, Math.round((window.screenX || 0) + ((window.outerWidth || 1024) - w) / 2));
        const top = Math.max(0, Math.round((window.screenY || 0) + ((window.outerHeight || 768) - h) / 2));
        let win = window.open(
          popupUrl,
          "duckchess_ext_auth",
          "popup=yes,width=" + w + ",height=" + h + ",left=" + left + ",top=" + top
        );
        if (!win) {
          win = window.open(popupUrl, "_blank");
        }
        vault.authPopupWin = win || null;
      }

      this._startHandoffPolling(pollVerifier);
      return handoffChallenge;
    }

    _startHandoffPolling(pollVerifier) {
      this._stopHandoffPolling();
      const vault = getVault(this);
      vault.pollVerifier = pollVerifier;
      const startedAt = Date.now();
      this._handoffPollTimer = setInterval(async () => {
        const activeVerifier = getVault(this).pollVerifier;
        if (!activeVerifier || Date.now() - startedAt > 180000) {
          this._stopHandoffPolling();
          return;
        }
        const res = await this._apiRequest("POST", "/api/ext/auth/poll", {
          pollVerifier: activeVerifier
        });
        if (res && res.ok && res.data && res.data.ready && TOKEN_RE.test(String(res.data.token || ""))) {
          this._stopHandoffPolling();
          this._acceptAuthenticatedSession(res.data.token, res.data.user || null, res.data.quota || null);
        }
      }, 1500);
    }

    _stopHandoffPolling() {
      const vault = getVault(this);
      vault.pollVerifier = null;
      if (this._handoffPollTimer) {
        clearInterval(this._handoffPollTimer);
        this._handoffPollTimer = null;
      }
    }

    async applyManualToken(rawToken) {
      const cleaned = String(rawToken || "").trim();
      if (!TOKEN_RE.test(cleaned)) {
        this._errorText = this._loc(
          "Mã đăng nhập không hợp lệ (cần đúng 64 ký tự hex đã sao chép).",
          "Invalid session code (must be a 64-character hex code)."
        );
        this._emitChange();
        return false;
      }
      this._loading = true;
      this._errorText = null;
      this._emitChange();

      const res = await this._apiRequest("GET", "/api/ext/quota/status", null, cleaned);
      this._loading = false;
      const vault = getVault(this);
      if (!res || !res.ok || !res.data || !res.data.ok) {
        vault.token = null;
        vault.serverVerifiedSession = false;
        this._user = null;
        this._quota = null;
        await this._persistAuth();
        this._errorText =
          (res && res.data && res.data.error) ||
          this._loc(
            "Mã đăng nhập không hợp lệ hoặc không thể xác thực với máy chủ.",
            "Invalid session code or unable to verify with server."
          );
        this._emitChange();
        return false;
      }

      vault.token = cleaned;
      this._errorText = null;
      this._applyQuotaObject(res.data, true);
      await this._persistAuth();
      this._emitChange();
      return true;
    }

    async logout() {
      this._stopBillingPolling();
      this._stopHandoffPolling();
      const vault = getVault(this);
      if (vault.token) {
        this._apiRequest("POST", "/api/ext/auth/logout", {}).catch(() => {});
      }
      vault.token = null;
      vault.serverVerifiedSession = false;
      vault.leasedGames.clear();
      vault.leasedPreviews.clear();
      vault.rejectedHashes.clear();
      vault.activeGameHash = "";
      vault.activeGamePrefix = "";
      vault.activeOpeningAnchor = "";
      this._user = null;
      this._quota = null;
      this._errorText = null;
      this._upgradeModalOpen = false;
      this._lastPolarCheckoutId = "";
      this._intlCheckoutOpening = false;
      await this._persistAuth();
      this._emitChange();
    }

    async openInternationalCheckout(langSetting) {
      const lang = this._resolveActiveLang(langSetting);
      if (!this.hasToken()) {
        this.openLoginPopup(lang);
        return false;
      }

      // Synchronously pre-open tab during user gesture so iOS Safari / Chrome popup blockers never block Apple Pay checkout
      let preWin = null;
      try {
        if (typeof window !== "undefined" && typeof window.open === "function") {
          preWin = window.open("about:blank", "_blank");
        }
      } catch (_) {
        preWin = null;
      }

      this._intlCheckoutOpening = true;
      this._errorText = null;
      this._emitChange();

      const navigateCheckout = (targetUrl) => {
        if (preWin && !preWin.closed) {
          try {
            preWin.opener = null;
          } catch (_) {}
          try {
            preWin.location.replace(targetUrl);
            return true;
          } catch (_) {
            try {
              preWin.location.href = targetUrl;
              return true;
            } catch (_e) {}
          }
        }
        if (typeof window !== "undefined" && typeof window.open === "function") {
          const opened = window.open(targetUrl, "_blank", "noopener,noreferrer");
          return Boolean(opened || preWin === null);
        }
        return false;
      };

      let res = null;
      try {
        res = await this._apiRequest("POST", "/api/ext/billing/polar/checkout", { lang: lang });
      } catch (_) {
        res = null;
      }
      this._intlCheckoutOpening = false;

      const checkoutUrl =
        res && res.ok && res.data && typeof res.data.checkoutUrl === "string"
          ? res.data.checkoutUrl.trim()
          : "";
      if (this._isAllowedPolarCheckoutUrl(checkoutUrl)) {
        this._lastPolarCheckoutId = String((res && res.data && res.data.checkoutId) || "");
        navigateCheckout(checkoutUrl);
        this._startBillingPolling();
        this._emitChange();
        return true;
      }

      if (preWin && !preWin.closed) {
        try {
          preWin.close();
        } catch (_) {}
      }

      this._errorText =
        (res && res.data && res.data.error) ||
        this._loc(
          "Chưa thể mở trang thanh toán quốc tế lúc này. Vui lòng thử lại sau ít phút hoặc chọn VietQR.",
          "Unable to open international checkout right now. Please try again in a moment.",
          lang
        );
      this._emitChange();
      return false;
    }

    async verifyInternationalCheckout() {
      if (!this.hasToken()) return false;
      if (this._lastPolarCheckoutId) {
        this._loading = true;
        this._errorText = null;
        this._emitChange();
        const res = await this._apiRequest("POST", "/api/ext/billing/polar/verify", {
          checkoutId: this._lastPolarCheckoutId
        });
        this._loading = false;
        if (res && res.ok && res.data && typeof res.data === "object") {
          const payload =
            res.data.quota && typeof res.data.quota === "object" ? res.data.quota : res.data;
          if (typeof payload.isVip === "boolean" || payload.dailyLimit !== undefined) {
            this._errorText = null;
            this._applyQuotaObject(payload, true);
            await this._persistAuth();
            this._emitChange();
            return Boolean(this._quota && this._quota.isVip);
          }
        }
      }
      return this.refreshQuotaStatus(true);
    }

    async refreshQuotaStatus(silent) {
      const vault = getVault(this);
      if (!vault.token) {
        this._emitChange();
        return false;
      }
      this._rolloverDayIfNeeded();
      if (!silent) {
        this._loading = true;
        this._errorText = null;
        this._emitChange();
      }
      const res = await this._apiRequest("GET", "/api/ext/quota/status");
      this._loading = false;
      if (res && (res.status === 401 || res.status === 403)) {
        vault.token = null;
        vault.serverVerifiedSession = false;
        this._user = null;
        this._quota = null;
        await this._persistAuth();
        if (res.status === 403 && res.data && res.data.error) {
          this._errorText = res.data.error;
        }
        this._emitChange();
        return false;
      }
      if (!res || !res.ok || !res.data || !res.data.ok) {
        if (!silent) {
          this._errorText = (res && res.data && res.data.error) || "Không kiểm tra được trạng thái tài khoản.";
        }
        this._emitChange();
        return false;
      }
      this._errorText = null;
      this._applyQuotaObject(res.data, true);
      await this._persistAuth();
      this._emitChange();
      return true;
    }

    async redeemActivationCode(rawCode) {
      const vault = getVault(this);
      const code = String(rawCode || "").trim();
      if (!vault.token || !code) {
        return { ok: false, error: "Vui lòng đăng nhập và nhập mã kích hoạt." };
      }
      const res = await this._apiRequest("POST", "/api/ext/billing/redeem", { code: code });
      if (!res || !res.ok || !res.data || !res.data.ok) {
        return {
          ok: false,
          error: (res && res.data && res.data.error) || "Mã kích hoạt không hợp lệ hoặc đã sử dụng."
        };
      }
      this._errorText = null;
      this._applyQuotaObject(res.data, true);
      await this._persistAuth();
      this._emitChange();
      return { ok: true, quota: this._quota };
    }

    setUpgradeModalOpen(open) {
      const next = Boolean(open);
      this._upgradeModalOpen = next;
      if (next && this.hasToken()) {
        this.refreshQuotaStatus(true);
        this._startBillingPolling();
      } else {
        this._stopBillingPolling();
      }
      this._emitChange();
    }

    isUpgradeModalOpen() {
      return this._upgradeModalOpen;
    }

    _startBillingPolling() {
      this._stopBillingPolling();
      const intervalMs = (NS.BILLING_CONSTANTS && NS.BILLING_CONSTANTS.POLL_INTERVAL_MS) || 3000;
      this._billingPollTimer = setInterval(() => {
        if (typeof document !== "undefined" && document.hidden) return;
        const vault = getVault(this);
        if (!vault.token || (vault.serverVerifiedSession && this._quota && this._quota.isVip)) {
          this._stopBillingPolling();
          return;
        }
        this.refreshQuotaStatus(true);
      }, intervalMs);
    }

    _stopBillingPolling() {
      if (this._billingPollTimer) {
        clearInterval(this._billingPollTimer);
        this._billingPollTimer = null;
      }
    }

    _rotateRematchSequence() {
      const vault = getVault(this);
      vault.hadMidGameBoard = false;
      vault.rematchSeq += 1;
      vault.activeGameHash = "";
      vault.activeGamePrefix = "";
      vault.activeOpeningAnchor = "";
    }

    _deriveCanonicalOpeningAnchor(movesUci, sanMoves, boardFen) {
      if (Array.isArray(movesUci) && movesUci.length >= 4) {
        return movesUci.slice(0, 4).join("");
      }
      if (
        Array.isArray(sanMoves) &&
        sanMoves.length >= 4 &&
        NS.ChessPosition &&
        typeof NS.ChessPosition.start === "function"
      ) {
        try {
          let pos = NS.ChessPosition.start();
          const uci4 = [];
          for (let i = 0; i < sanMoves.length && uci4.length < 4; i++) {
            const raw = String(sanMoves[i] || "").replace(/^\d+\.+/, "").trim();
            if (!raw || raw === "..." || raw === "*") continue;
            const mv = pos.parseSanMove(raw);
            if (!mv) break;
            uci4.push(mv.uci());
            pos = pos.applyMoveUnchecked(mv);
          }
          if (uci4.length === 4) {
            return uci4.join("");
          }
        } catch (_) {}
        return fnv1aHex(sanMoves.slice(0, 4).join("|"));
      }
      return fnv1aHex(boardFen);
    }

    _computeGameIdentity(site, synced, snapshot) {
      const vault = getVault(this);
      const movesUci = Array.isArray(synced.movesUci) ? synced.movesUci : [];
      const sanMoves = snapshot && Array.isArray(snapshot.sanMoves) ? snapshot.sanMoves : [];
      const pieceCount = snapshot && typeof snapshot.pieceCount === "number" ? snapshot.pieceCount : 32;
      const isInitialBoard = synced.boardFen === INITIAL_BOARD_FEN;

      let ply = Math.max(movesUci.length, sanMoves.length);
      if (ply === 0 && !isInitialBoard) {
        ply = 4;
      }

      const rawPath =
        typeof window !== "undefined" && window.location
          ? String(window.location.pathname || "/")
          : "/";
      const fullPathKey = fnv1aHex(rawPath) + "_" + rawPath.length;

      if (vault.lastPathKey && vault.lastPathKey !== fullPathKey) {
        vault.hadMidGameBoard = false;
        vault.activeGameHash = "";
        vault.activeGamePrefix = "";
        vault.activeOpeningAnchor = "";
      }
      vault.lastPathKey = fullPathKey;

      if (ply <= 1 && (isInitialBoard || pieceCount >= 32)) {
        if (vault.hadMidGameBoard) {
          this._rotateRematchSequence();
        }
      } else if (ply >= 4) {
        vault.hadMidGameBoard = true;
      }

      const expectedPrefix = `${site}_${synced.orientation}_${fullPathKey}_s${vault.rematchSeq}_`;
      if (ply < 4) {
        return {
          ply: ply,
          gameHash: (expectedPrefix + "preview").replace(/[^a-zA-Z0-9_:-]/g, "").slice(0, 76)
        };
      }

      const hasKnownMoveHistory = movesUci.length >= 4 || sanMoves.length >= 4;
      const openingAnchor = this._deriveCanonicalOpeningAnchor(movesUci, sanMoves, synced.boardFen);

      // Preserve activeGameHash during premove animations (`snapshot.hasActivePremove === true`) or identical opening anchor;
      // rotate immediately on new opening anchor when no premove is active, even if board first syncs at ply >= 8.
      const hasActivePremove = Boolean(snapshot && snapshot.hasActivePremove);
      if (vault.activeGameHash && vault.activeGamePrefix === expectedPrefix) {
        if (!hasKnownMoveHistory || vault.activeOpeningAnchor === openingAnchor || hasActivePremove) {
          return { ply: ply, gameHash: vault.activeGameHash };
        }
        this._rotateRematchSequence();
      }

      const finalPrefix = `${site}_${synced.orientation}_${fullPathKey}_s${vault.rematchSeq}_`;
      const gameHash = (finalPrefix + openingAnchor).replace(/[^a-zA-Z0-9_:-]/g, "").slice(0, 76);
      vault.activeGamePrefix = finalPrefix;
      vault.activeOpeningAnchor = openingAnchor;
      vault.activeGameHash = gameHash;
      return { ply: ply, gameHash: gameHash };
    }

    async checkAndConsumeForPosition(site, synced, snapshot) {
      if (this._initReadyPromise) {
        await this._initReadyPromise;
      }
      this._rolloverDayIfNeeded();

      const vault = getVault(this);
      if (!vault.token) {
        return { allowed: false, code: NS.AccessGateCode.AUTH_REQUIRED };
      }

      if (!vault.serverVerifiedSession) {
        const verified = await this.refreshQuotaStatus(true);
        if (!verified) {
          if (!vault.token) {
            return { allowed: false, code: NS.AccessGateCode.AUTH_REQUIRED };
          }
          return { allowed: false, code: NS.AccessGateCode.CHECKING };
        }
      }

      if (vault.serverVerifiedSession && this._quota && this._quota.isVip && this._quota.vipUntilMs > Date.now()) {
        return { allowed: true, code: NS.AccessGateCode.ALLOWED };
      }

      const minPly = (NS.BILLING_CONSTANTS && NS.BILLING_CONSTANTS.CONSUME_MIN_PLY) || 4;
      let { ply, gameHash } = this._computeGameIdentity(site, synced, snapshot);

      if (ply >= minPly && vault.leasedGames.has(gameHash)) {
        const lease = vault.leasedGames.get(gameHash);
        const now = Date.now();
        const isIdleExpired = now - lease.lastSeenMs > LEASE_IDLE_TTL_MS;
        const isHardExpired = now - lease.leasedAtMs > LEASE_HARD_CAP_MS;
        const isRegressed = lease.maxPly >= 6 && ply < lease.maxPly - 2 && !(synced && synced.isViewingHistory);

        if (isIdleExpired || isHardExpired || isRegressed) {
          vault.leasedGames.delete(gameHash);
          this._rotateRematchSequence();
          const rotated = this._computeGameIdentity(site, synced, snapshot);
          ply = rotated.ply;
          gameHash = rotated.gameHash;
        } else {
          lease.lastSeenMs = now;
          if (ply > lease.maxPly) {
            lease.maxPly = ply;
          }
          // Send 1 mid-game heartbeat at ply >= 10 so server updates `last_ply` & `updated_at_ms`
          if (ply >= 10 && !lease.syncedMidGame) {
            lease.syncedMidGame = true;
            this._apiRequest("POST", "/api/ext/quota/consume", {
              gameHash: gameHash,
              site: site,
              ply: ply
            }).catch(() => {});
          }
          return { allowed: true, code: NS.AccessGateCode.ALLOWED };
        }
      }

      if (
        vault.rejectedHashes.has(gameHash) ||
        (ply < minPly && this._quota && this._quota.gamesLeftToday <= 0)
      ) {
        if (ply >= minPly) vault.rejectedHashes.add(gameHash);
        this._openUpgradeOnLimit();
        return { allowed: false, code: NS.AccessGateCode.DAILY_LIMIT_REACHED };
      }

      if (ply < minPly && vault.leasedPreviews.has(gameHash)) {
        const previewAt = vault.leasedPreviews.get(gameHash) || 0;
        if (Date.now() - previewAt <= 15 * 60 * 1000) {
          return { allowed: true, code: NS.AccessGateCode.ALLOWED };
        }
        vault.leasedPreviews.delete(gameHash);
      }

      const reqKey = `${gameHash}:${ply < minPly ? "pre" : "use"}`;
      if (this._inflightConsumeKey === reqKey && this._inflightConsumePromise) {
        return this._inflightConsumePromise;
      }

      this._inflightConsumeKey = reqKey;
      this._inflightConsumePromise = this._executeConsumeRequest(site, synced, snapshot, gameHash, ply, minPly, false);
      return this._inflightConsumePromise;
    }

    async _executeConsumeRequest(site, synced, snapshot, gameHash, ply, minPly, isRetry) {
      const vault = getVault(this);
      const res = await this._apiRequest("POST", "/api/ext/quota/consume", {
        gameHash: gameHash,
        site: site,
        ply: ply
      });

      this._inflightConsumeKey = "";
      this._inflightConsumePromise = null;

      if (res && (res.status === 401 || res.status === 403)) {
        vault.token = null;
        vault.serverVerifiedSession = false;
        this._user = null;
        this._quota = null;
        await this._persistAuth();
        if (res.status === 403 && res.data && res.data.error) {
          this._errorText = res.data.error;
        }
        this._emitChange();
        return { allowed: false, code: NS.AccessGateCode.AUTH_REQUIRED };
      }

      if (!isRetry && res && (res.status === 409 || (res.data && res.data.code === "STALE_GAME_HASH"))) {
        vault.leasedGames.delete(gameHash);
        this._rotateRematchSequence();
        const fresh = this._computeGameIdentity(site, synced, snapshot);
        return this._executeConsumeRequest(site, synced, snapshot, fresh.gameHash, fresh.ply, minPly, true);
      }

      if (!res || !res.ok || !res.data || !res.data.ok) {
        this._errorText = (res && res.data && res.data.error) || "Không thể xác thực lượt chơi với máy chủ DuckChess.";
        this._emitChange();
        return { allowed: false, code: NS.AccessGateCode.CHECKING };
      }

      this._errorText = null;
      this._applyQuotaObject(res.data, true);

      if (res.data.allowed) {
        const now = Date.now();
        if (ply >= minPly && !res.data.previewOnly) {
          vault.leasedGames.set(gameHash, {
            leasedAtMs: now,
            lastSeenMs: now,
            maxPly: ply,
            syncedMidGame: ply >= 10
          });
        } else if (ply < minPly && res.data.previewOnly) {
          vault.leasedPreviews.set(gameHash, now);
        }
        await this._persistAuth();
        this._emitChange();
        return { allowed: true, code: NS.AccessGateCode.ALLOWED };
      }

      if (ply >= minPly) {
        vault.rejectedHashes.add(gameHash);
      }
      await this._persistAuth();
      this._openUpgradeOnLimit();
      this._emitChange();
      return { allowed: false, code: NS.AccessGateCode.DAILY_LIMIT_REACHED };
    }

    _openUpgradeOnLimit() {
      if (!this._upgradeModalOpen) {
        this._upgradeModalOpen = true;
        this._startBillingPolling();
      }
    }

    getSnapshot(activeGateOverride) {
      this._rolloverDayIfNeeded();
      const vault = getVault(this);
      const q = this._quota;
      const isVip = Boolean(vault.serverVerifiedSession && q && q.isVip && q.vipUntilMs > Date.now());
      let gateCode = activeGateOverride || NS.AccessGateCode.ALLOWED;
      if (!vault.token) {
        gateCode = NS.AccessGateCode.AUTH_REQUIRED;
      } else if (!activeGateOverride && !isVip && q && q.gamesLeftToday <= 0 && this._upgradeModalOpen) {
        gateCode = NS.AccessGateCode.DAILY_LIMIT_REACHED;
      }

      return {
        authenticated: Boolean(vault.token),
        loading: this._loading,
        user: this._user,
        isVip: isVip,
        vipUntilMs: isVip && q ? q.vipUntilMs : 0,
        vipDaysLeft: isVip && q ? q.vipDaysLeft : 0,
        dailyLimit: q ? q.dailyLimit : 5,
        gamesUsedToday: q ? q.gamesUsedToday : 0,
        gamesLeftToday: isVip ? 9999 : q ? q.gamesLeftToday : 5,
        dateVn: q ? q.dateVn : getVietnamDateLocal(),
        nextResetAtMs: q ? q.nextResetAtMs : 0,
        payment: q ? q.payment : null,
        intlPayment: q ? q.intlPayment || null : null,
        recommendedPaymentProvider: q ? q.recommendedPaymentProvider || null : null,
        intlCheckoutOpening: Boolean(this._intlCheckoutOpening),
        upgradeModalOpen: this._upgradeModalOpen,
        gateCode: gateCode,
        errorText: this._errorText
      };
    }

    _emitChange() {
      if (this._onChange) {
        try {
          this._onChange(this.getSnapshot());
        } catch (_) {}
      }
    }
  }

  AuthQuotaService.sha256HexSync = sha256HexSync;
  NS.AuthQuotaService = AuthQuotaService;
})(typeof globalThis !== "undefined" ? globalThis : window);

/* ==================== adapters/chesscom.js ==================== */
/**
 * DuckChess Universal Browser Extension & iOS Safari Userscript
 * Chess.com DOM Site Adapter (`DuckChess.ChessComAdapter`)
 *
 * Extracts normalized `DomBoardSnapshot` from Chess.com (Live, Bot, Puzzle, Analysis, Classroom)
 * across Desktop & Mobile Web without mutating Chess.com DOM.
 */
(function (root) {
  "use strict";

  const NS = (root.DuckChess = root.DuckChess || {});

  const BOARD_SELECTORS = [
    "wc-chess-board",
    "chess-board",
    ".board-layout-chessboard .board",
    "#board-single",
    "div.board"
  ];

  const MOVE_LIST_SELECTORS = [
    "wc-simple-move-list",
    "vertical-move-list",
    "wc-move-list",
    ".vertical-move-list",
    ".move-list"
  ];

  const MAINLINE_NODE_SELECTOR =
    ".main-line-ply.node, .node.main-line-ply, .node.white-move, .node.black-move, .move .white.node, .move .black.node";

  const VARIATION_CLOSEST_SELECTOR =
    ".variation, .sub-variation, .move-list-variation, .line-variation, [data-variation]";

  const SKIP_SAN_CHILD_SELECTOR =
    ".time-white, .time-black, .move-time, .time, .score-text, .evaluation, .comment, .move-comment, .glyph-icon, title, desc";

  const UNICODE_FIGURINE_MAP = {
    "\u2654": "K",
    "\u2655": "Q",
    "\u2656": "R",
    "\u2657": "B",
    "\u2658": "N",
    "\u2659": "",
    "\u265A": "K",
    "\u265B": "Q",
    "\u265C": "R",
    "\u265D": "B",
    "\u265E": "N",
    "\u265F": ""
  };

  const SAN_VALID_RE =
    /^(?:O-O(?:-O)?|[KQRBNMTXHV]?[a-h]?[1-8]?x?[a-h][1-8](?:=[QRBNMTXH])?[+#]?)$/;

  function matchesHost(hostname) {
    const h = String(hostname || (root.location && root.location.hostname) || "");
    return /(^|\.)chess\.com$/i.test(h);
  }

  /**
   * Parse Chess.com square class (`square-54`, `sq-54`, `square-0504`) into 0..63 (`a1=0 .. h8=63`).
   * @param {string} className
   * @returns {number} 0..63 or -1
   */
  function parseSquareFromClass(className) {
    if (!className) return -1;
    const match = /\b(?:square|sq)-0?([1-8])0?([1-8])\b/.exec(String(className));
    if (!match) return -1;
    const file = Number(match[1]) - 1;
    const rank = Number(match[2]) - 1;
    if (file < 0 || file > 7 || rank < 0 || rank > 7) return -1;
    return rank * 8 + file;
  }

  /**
   * Parse Chess.com piece class (`wp`, `bn`, `wk`, etc.) into FEN character (`P`, `n`, `K`).
   * @param {string} className
   * @returns {string|null}
   */
  function parsePieceFromClass(className) {
    if (!className) return null;
    const match = /\b([wb])([pnbrqk])\b/i.exec(String(className));
    if (!match) return null;
    const color = match[1].toLowerCase();
    const role = match[2].toLowerCase();
    return color === "w" ? role.toUpperCase() : role;
  }

  /**
   * Parse CSS rgb/rgba/#hex color string into `{ r, g, b, a }`.
   * @param {string} colorStr
   * @returns {{r: number, g: number, b: number, a: number}|null}
   */
  function parseRgbColor(colorStr) {
    if (!colorStr) return null;
    const str = String(colorStr).trim().toLowerCase();
    if (!str || str === "transparent") return null;

    const rgbMatch =
      /rgba?\(\s*(\d{1,3})[\s,]+(\d{1,3})[\s,]+(\d{1,3})(?:[\s,/]+([0-9.]+))?\s*\)/.exec(str);
    if (rgbMatch) {
      return {
        r: Number(rgbMatch[1]),
        g: Number(rgbMatch[2]),
        b: Number(rgbMatch[3]),
        a: rgbMatch[4] !== undefined ? Number(rgbMatch[4]) : 1
      };
    }

    const hexMatch = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(str);
    if (hexMatch) {
      const hex = hexMatch[1];
      if (hex.length === 3) {
        return {
          r: parseInt(hex[0] + hex[0], 16),
          g: parseInt(hex[1] + hex[1], 16),
          b: parseInt(hex[2] + hex[2], 16),
          a: 1
        };
      }
      return {
        r: parseInt(hex.slice(0, 2), 16),
        g: parseInt(hex.slice(2, 4), 16),
        b: parseInt(hex.slice(4, 6), 16),
        a: 1
      };
    }

    return null;
  }

  /**
   * Detect Chess.com red/orange-red premove or right-click highlight color.
   * Matches `rgb(244, 42, 50)`, `rgb(235, 97, 80)`, or `r > 190 && (r - g) > 65 && (r - b) > 65`.
   * @param {string} colorStr
   * @returns {boolean}
   */
  function isRedPremoveColor(colorStr) {
    const rgb = parseRgbColor(colorStr);
    if (!rgb) return false;
    if (rgb.a <= 0.02) return false;
    const { r, g, b } = rgb;
    if (r === 244 && g === 42 && b === 50) return true;
    if (r === 235 && g === 97 && b === 80) return true;
    return r > 190 && r - g > 65 && r - b > 65;
  }

  function isWhiteFenPiece(ch) {
    return Boolean(ch) && ch >= "A" && ch <= "Z";
  }

  /**
   * Filter Chess.com `.highlight` items to extract committed last-move squares while removing red premoves.
   *
   * Rules:
   * - Filter out red highlights whenever there are non-red highlights present, OR when the red highlights
   *   do NOT form `[1 empty square + 1 occupied square]`, OR when both red squares hold player's own pieces.
   * @param {Array<{sq: number, color: string, isExplicitPremove?: boolean}>} items
   * @param {Array<string|null>} squares64
   * @param {"white"|"black"} orientation
   * @returns {{highlightPair: number[]|null, singleHighlight: number|null}}
   */
  function filterHighlightSquares(items, squares64, orientation) {
    const nonRedSquares = [];
    const redSquares = [];
    let sawExplicitPremove = false;

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (!item || item.sq < 0 || item.sq > 63) continue;
      if (item.isExplicitPremove) {
        sawExplicitPremove = true;
        continue;
      }

      const isRed = isRedPremoveColor(item.color);
      if (isRed) {
        if (redSquares.indexOf(item.sq) === -1) redSquares.push(item.sq);
      } else {
        if (nonRedSquares.indexOf(item.sq) === -1) nonRedSquares.push(item.sq);
      }
    }

    let chosen = nonRedSquares;
    let hasActivePremove = sawExplicitPremove || (nonRedSquares.length > 0 && redSquares.length > 0);

    if (nonRedSquares.length === 0 && redSquares.length > 0) {
      let keepRed = false;
      if (redSquares.length === 2 && Array.isArray(squares64)) {
        const p0 = squares64[redSquares[0]] || null;
        const p1 = squares64[redSquares[1]] || null;
        const playerIsWhite = orientation !== "black";
        const bothPlayerPieces =
          Boolean(p0) &&
          Boolean(p1) &&
          isWhiteFenPiece(p0) === playerIsWhite &&
          isWhiteFenPiece(p1) === playerIsWhite;
        const formsOneEmptyOnePiece = (!p0 && Boolean(p1)) || (Boolean(p0) && !p1);

        if (formsOneEmptyOnePiece && !bothPlayerPieces) {
          keepRed = true;
        }
      }
      if (!keepRed) {
        hasActivePremove = true;
      }
      chosen = keepRed ? redSquares : [];
    }

    if (chosen.length === 2 && chosen[0] !== chosen[1]) {
      return { highlightPair: [chosen[0], chosen[1]], singleHighlight: null, hasActivePremove };
    }
    if (chosen.length === 1) {
      return { highlightPair: null, singleHighlight: chosen[0], hasActivePremove };
    }
    return { highlightPair: null, singleHighlight: null, hasActivePremove };
  }

  /**
   * Build 8-rank FEN placement string from 64-element array (`a1=0 .. h8=63`).
   * @param {Array<string|null>} squares64
   */
  function buildBoardFen(squares64) {
    const ranks = [];
    let pieceCount = 0;
    let whiteKings = 0;
    let blackKings = 0;

    for (let rank = 7; rank >= 0; rank--) {
      let rowStr = "";
      let emptyRun = 0;
      for (let file = 0; file < 8; file++) {
        const piece = squares64[rank * 8 + file];
        if (!piece) {
          emptyRun++;
        } else {
          if (emptyRun > 0) {
            rowStr += String(emptyRun);
            emptyRun = 0;
          }
          rowStr += piece;
          pieceCount++;
          if (piece === "K") whiteKings++;
          else if (piece === "k") blackKings++;
        }
      }
      if (emptyRun > 0) rowStr += String(emptyRun);
      ranks.push(rowStr);
    }

    return {
      boardFen: ranks.join("/"),
      pieceCount,
      whiteKings,
      blackKings
    };
  }

  function isElementHidden(el) {
    if (!el) return true;
    const style = el.style;
    if (style && (style.display === "none" || style.visibility === "hidden")) {
      return true;
    }
    return false;
  }

  /**
   * Locate the largest visible Chess.com board element on screen.
   * @param {Document|Element} [rootDoc]
   * @returns {HTMLElement|null}
   */
  function findBoardElement(rootDoc) {
    const doc = rootDoc || (typeof document !== "undefined" ? document : null);
    if (!doc || typeof doc.querySelectorAll !== "function") return null;

    let bestEl = null;
    let bestScore = -1;

    for (let sIdx = 0; sIdx < BOARD_SELECTORS.length; sIdx++) {
      const selector = BOARD_SELECTORS[sIdx];
      const priorityBonus = (BOARD_SELECTORS.length - sIdx) * 10;
      let list;
      try {
        list = doc.querySelectorAll(selector);
      } catch (_) {
        continue;
      }

      for (let i = 0; i < list.length; i++) {
        const el = list[i];
        if (!el || isElementHidden(el)) continue;
        if (el.classList && el.classList.contains("piece")) continue;
        if (typeof el.getBoundingClientRect !== "function") continue;

        const rect = el.getBoundingClientRect();
        if (rect.width < 120 || rect.height < 120) continue;

        const vw = (root.innerWidth || 1920);
        const vh = (root.innerHeight || 1080);
        if (rect.bottom <= 0 || rect.right <= 0 || rect.top >= vh || rect.left >= vw) {
          continue;
        }

        const area = rect.width * rect.height;
        const score = area + priorityBonus;
        if (score > bestScore) {
          bestScore = score;
          bestEl = el;
        }
      }
    }

    return bestEl;
  }

  function queryBoardAll(boardEl, selector) {
    const direct = boardEl.querySelectorAll(selector);
    if (direct && direct.length > 0) return direct;
    if (boardEl.shadowRoot) {
      return boardEl.shadowRoot.querySelectorAll(selector);
    }
    return direct || [];
  }

  function queryBoardOne(boardEl, selector) {
    const direct = boardEl.querySelector(selector);
    if (direct) return direct;
    if (boardEl.shadowRoot) {
      return boardEl.shadowRoot.querySelector(selector);
    }
    return null;
  }

  /**
   * Detect Chess.com board orientation (`"white"` or `"black"`).
   * Checks `.flipped` class first, then `<svg class="coordinates">` top-left rank text fallback.
   * @param {HTMLElement} boardEl
   * @returns {"white"|"black"}
   */
  function readOrientation(boardEl) {
    if (boardEl.classList && boardEl.classList.contains("flipped")) {
      return "black";
    }
    const flippedAttr =
      typeof boardEl.getAttribute === "function" ? boardEl.getAttribute("flipped") : null;
    if (flippedAttr !== null && flippedAttr !== "false") {
      return "black";
    }

    const coordSvgs = queryBoardAll(boardEl, "svg.coordinates, .coordinates");
    for (let s = 0; s < coordSvgs.length; s++) {
      const texts = coordSvgs[s].querySelectorAll("text");
      let topMostRankText = null;
      let minY = Infinity;

      for (let i = 0; i < texts.length; i++) {
        const t = texts[i];
        const val = (t.textContent || "").trim();
        if (!/^[1-8]$/.test(val)) continue;

        let yVal = NaN;
        if (typeof t.getAttribute === "function") {
          yVal = parseFloat(t.getAttribute("y") || "");
        }
        if (Number.isNaN(yVal) && typeof t.getBoundingClientRect === "function") {
          yVal = t.getBoundingClientRect().top;
        }
        if (!Number.isNaN(yVal) && yVal < minY) {
          minY = yVal;
          topMostRankText = val;
        }
      }

      if (topMostRankText === "1") return "black";
      if (topMostRankText === "8") return "white";
    }

    return "white";
  }

  /**
   * Walk a Chess.com move node in DOM order to preserve exact `[data-figurine]` placement
   * (e.g. `<span data-figurine="N"></span>f3` -> `Nf3`, `e8=<span data-figurine="Q"></span>+` -> `e8=Q+`).
   * @param {Element} nodeEl
   * @returns {string|null}
   */
  function extractSanFromNode(nodeEl) {
    if (!nodeEl) return null;

    function walk(n) {
      if (!n) return "";
      if (n.nodeType === 3) {
        return n.nodeValue || "";
      }
      if (n.nodeType !== 1) return "";

      if (typeof n.matches === "function" && n.matches(SKIP_SAN_CHILD_SELECTOR)) {
        return "";
      }

      if (typeof n.hasAttribute === "function" && n.hasAttribute("data-figurine")) {
        return (n.getAttribute("data-figurine") || "").trim();
      }

      const children = n.childNodes;
      if (!children || children.length === 0) {
        return n.textContent || "";
      }
      let buf = "";
      for (let i = 0; i < children.length; i++) {
        buf += walk(children[i]);
      }
      return buf;
    }

    let raw = walk(nodeEl);
    if (!raw) return null;

    // Replace any Unicode chess piece figurines with ASCII piece letters
    raw = raw.replace(/[\u2654-\u265F]/g, function (ch) {
      return UNICODE_FIGURINE_MAP[ch] !== undefined ? UNICODE_FIGURINE_MAP[ch] : "";
    });

    // Clean whitespace, leading move numbers (`12.`, `12...`), zeroes in castling, and trailing `!?`
    let cleaned = raw
      .replace(/\s+/g, "")
      .replace(/^\d+\.+/, "")
      .replace(/^\.+/, "")
      .replace(/^0-0-0/, "O-O-O")
      .replace(/^0-0/, "O-O")
      .replace(/[!?]+$/g, "");

    if (!cleaned || !SAN_VALID_RE.test(cleaned)) {
      return null;
    }
    return cleaned;
  }

  function isNodeSelected(nodeEl) {
    if (!nodeEl) return false;
    if (nodeEl.classList && nodeEl.classList.contains("selected")) return true;
    if (typeof nodeEl.getAttribute === "function" && nodeEl.getAttribute("aria-current") === "true") {
      return true;
    }
    if (typeof nodeEl.querySelector === "function") {
      return Boolean(nodeEl.querySelector(".selected, [aria-current='true']"));
    }
    return false;
  }

  /**
   * Extract main-line SAN moves and detect history review mode (`isViewingHistory`).
   * @param {Document|Element} [rootDoc]
   * @returns {{sanMoves: string[], isViewingHistory: boolean}}
   */
  function extractSanMoves(rootDoc) {
    const doc = rootDoc || (typeof document !== "undefined" ? document : null);
    if (!doc || typeof doc.querySelectorAll !== "function") {
      return { sanMoves: [], isViewingHistory: false };
    }

    let bestContainer = null;
    let bestNodes = [];

    for (let s = 0; s < MOVE_LIST_SELECTORS.length; s++) {
      let containers;
      try {
        containers = doc.querySelectorAll(MOVE_LIST_SELECTORS[s]);
      } catch (_) {
        continue;
      }

      for (let c = 0; c < containers.length; c++) {
        const container = containers[c];
        if (!container || isElementHidden(container)) continue;

        const rawNodes = container.querySelectorAll(MAINLINE_NODE_SELECTOR);
        const filtered = [];
        for (let i = 0; i < rawNodes.length; i++) {
          const n = rawNodes[i];
          if (typeof n.closest === "function" && n.closest(VARIATION_CLOSEST_SELECTOR)) {
            continue;
          }
          filtered.push(n);
        }

        if (filtered.length > bestNodes.length) {
          bestNodes = filtered;
          bestContainer = container;
        }
      }
    }

    if (!bestContainer || bestNodes.length === 0) {
      return { sanMoves: [], isViewingHistory: false };
    }

    const entries = [];
    let selectedIdx = -1;

    for (let i = 0; i < bestNodes.length; i++) {
      const node = bestNodes[i];
      const san = extractSanFromNode(node);
      if (!san) continue;
      const idx = entries.length;
      entries.push(san);
      if (isNodeSelected(node)) {
        selectedIdx = idx;
      }
    }

    if (entries.length === 0) {
      return { sanMoves: [], isViewingHistory: false };
    }

    if (selectedIdx >= 0 && selectedIdx < entries.length - 1) {
      return {
        sanMoves: entries.slice(0, selectedIdx + 1),
        isViewingHistory: true
      };
    }

    return {
      sanMoves: entries,
      isViewingHistory: false
    };
  }

  /**
   * Read active clock turn hint (`"w"` | `"b"` | `null`) from Chess.com clock DOM.
   * @param {Document|Element} doc
   * @param {HTMLElement} boardEl
   * @param {"white"|"black"} orientation
   * @returns {"w"|"b"|null}
   */
  function readClockTurnHint(doc, boardEl, orientation) {
    if (!doc || typeof doc.querySelectorAll !== "function") return null;

    const clocks = doc.querySelectorAll(".clock-component.clock-player-turn, .clock-player-turn");
    for (let i = 0; i < clocks.length; i++) {
      const clockEl = clocks[i];
      if (!clockEl || isElementHidden(clockEl)) continue;
      const cls = clockEl.classList;

      if ((cls && cls.contains("clock-black")) || (clockEl.querySelector && clockEl.querySelector(".clock-black"))) {
        return "b";
      }
      if ((cls && cls.contains("clock-white")) || (clockEl.querySelector && clockEl.querySelector(".clock-white"))) {
        return "w";
      }

      const isBottom =
        (cls && cls.contains("clock-bottom")) ||
        Boolean(clockEl.closest && clockEl.closest(".board-layout-bottom, #board-layout-player-bottom"));
      if (isBottom) {
        return orientation === "black" ? "b" : "w";
      }

      const isTop =
        (cls && cls.contains("clock-top")) ||
        Boolean(clockEl.closest && clockEl.closest(".board-layout-top, #board-layout-player-top"));
      if (isTop) {
        return orientation === "black" ? "w" : "b";
      }

      if (
        boardEl &&
        typeof boardEl.getBoundingClientRect === "function" &&
        typeof clockEl.getBoundingClientRect === "function"
      ) {
        const bRect = boardEl.getBoundingClientRect();
        const cRect = clockEl.getBoundingClientRect();
        if (cRect.height > 0 && bRect.height > 0) {
          const boardMidY = bRect.top + bRect.height / 2;
          const clockMidY = cRect.top + cRect.height / 2;
          return clockMidY >= boardMidY
            ? (orientation === "black" ? "b" : "w")
            : (orientation === "black" ? "w" : "b");
        }
      }
    }

    return null;
  }

  /**
   * Read normalized `DomBoardSnapshot` from Chess.com DOM.
   * Returns `null` if no active board is visible or board lacks both kings.
   * @param {Document} [rootDoc]
   * @returns {Object|null}
   */
  function readSnapshot(rootDoc) {
    const doc = rootDoc || (typeof document !== "undefined" ? document : null);
    if (!doc) return null;

    const boardEl = findBoardElement(doc);
    if (!boardEl) return null;

    const orientation = readOrientation(boardEl);
    const isDragging = Boolean(queryBoardOne(boardEl, ".piece.dragging"));

    // 1. Read 64 squares
    const squares64 = new Array(64).fill(null);
    const pieceEls = queryBoardAll(boardEl, ".piece");

    for (let i = 0; i < pieceEls.length; i++) {
      const el = pieceEls[i];
      if (!el || isElementHidden(el)) continue;
      if (el.classList && el.classList.contains("element-pool")) continue;
      if (typeof el.closest === "function" && el.closest(".element-pool")) continue;

      const className = typeof el.getAttribute === "function"
        ? (el.getAttribute("class") || el.className || "")
        : (el.className || "");

      const fenChar = parsePieceFromClass(className);
      if (!fenChar) continue;

      const sq = parseSquareFromClass(className);
      if (sq < 0 || sq > 63) continue;

      // Prefer non-dragging piece if two elements temporarily share a square
      const isPieceDragging = Boolean(el.classList && el.classList.contains("dragging"));
      if (!squares64[sq] || !isPieceDragging) {
        squares64[sq] = fenChar;
      }
    }

    const fenInfo = buildBoardFen(squares64);
    if (fenInfo.whiteKings !== 1 || fenInfo.blackKings !== 1) {
      return null;
    }

    // 2. Read last-move highlights & filter out red premoves
    const highlightEls = queryBoardAll(boardEl, ".highlight");
    const rawHighlights = [];

    for (let i = 0; i < highlightEls.length; i++) {
      const hEl = highlightEls[i];
      if (!hEl || isElementHidden(hEl)) continue;
      if (hEl.classList && hEl.classList.contains("element-pool")) continue;

      const className = typeof hEl.getAttribute === "function"
        ? (hEl.getAttribute("class") || hEl.className || "")
        : (hEl.className || "");

      const sq = parseSquareFromClass(className);
      if (sq < 0 || sq > 63) continue;

      let bgColor = (hEl.style && hEl.style.backgroundColor) || "";
      if (!bgColor && typeof root.getComputedStyle === "function") {
        try {
          bgColor = root.getComputedStyle(hEl).backgroundColor || "";
        } catch (_) {}
      }

      const testAttr = typeof hEl.getAttribute === "function"
        ? (hEl.getAttribute("data-test-element") || "")
        : "";
      const isExplicitPremove =
        /premove/i.test(className) || /premove/i.test(testAttr);

      rawHighlights.push({
        sq,
        color: bgColor,
        isExplicitPremove
      });
    }

    const { highlightPair, singleHighlight, hasActivePremove } = filterHighlightSquares(
      rawHighlights,
      squares64,
      orientation
    );

    // 3. Read SAN move history & review flag
    const { sanMoves, isViewingHistory } = extractSanMoves(doc);

    // 4. Read clock turn hint
    const clockTurnHint = readClockTurnHint(doc, boardEl, orientation);

    return {
      site: "chesscom",
      boardEl,
      orientation,
      boardFen: fenInfo.boardFen,
      pieceCount: fenInfo.pieceCount,
      highlightPair,
      singleHighlight,
      hasActivePremove: Boolean(hasActivePremove),
      sanMoves,
      isDragging,
      isViewingHistory,
      clockTurnHint
    };
  }

  NS.ChessComAdapter = Object.freeze({
    site: "chesscom",
    matchesHost,
    isSupportedHost: matchesHost,
    findBoardElement,
    readSnapshot,
    parseSquareFromClass,
    parsePieceFromClass,
    parseRgbColor,
    isRedPremoveColor,
    filterHighlightSquares,
    extractSanFromNode,
    extractSanMoves,
    buildBoardFen
  });
})(typeof globalThis !== "undefined" ? globalThis : window);

/* ==================== adapters/lichess.js ==================== */
/**
 * DuckChess Universal Browser Extension & iOS Safari Userscript
 * Lichess DOM Site Adapter (`DuckChess.LichessAdapter`)
 *
 * Extracts normalized `DomBoardSnapshot` from Lichess (`lichess.org` Live, Bot, Puzzle, TV, Study & `/analysis`)
 * across Desktop & Mobile Web without mutating Chessground virtual DOM (`snabbdom`).
 */
(function (root) {
  "use strict";

  const NS = (root.DuckChess = root.DuckChess || {});

  const ROLE_TO_FEN = {
    pawn: "p",
    knight: "n",
    bishop: "b",
    rook: "r",
    queen: "q",
    king: "k"
  };

  const UNICODE_FIGURINE_MAP = {
    "\u2654": "K",
    "\u2655": "Q",
    "\u2656": "R",
    "\u2657": "B",
    "\u2658": "N",
    "\u2659": "",
    "\u265A": "K",
    "\u265B": "Q",
    "\u265C": "R",
    "\u265D": "B",
    "\u265E": "N",
    "\u265F": ""
  };

  const SAN_VALID_RE =
    /^(?:O-O(?:-O)?|[KQRBNMTXHV]?[a-h]?[1-8]?x?[a-h][1-8](?:=[QRBNMTXH])?[+#]?)$/;

  function matchesHost(hostname) {
    const h = String(hostname || (root.location && root.location.hostname) || "");
    return /(^|\.)lichess\.org$/i.test(h);
  }

  /**
   * Parse CSS `translate(Xpx, Ypx)`, `translate3d(Xpx, Ypx, Z)`, single-arg `translate(Xpx)`,
   * or `%` fallback (`style.transform` / `style.left` & `style.top`).
   * @param {string} transformStr
   * @param {string} [styleLeft]
   * @param {string} [styleTop]
   * @returns {{x: number, xUnit: string, y: number, yUnit: string, mode: "transform"|"offset"}|null}
   */
  function parseTransformCoords(transformStr, styleLeft, styleTop) {
    if (transformStr) {
      const m =
        /translate(?:3d)?\(\s*([+-]?(?:\d+\.?\d*|\.\d+))(px|%)?(?:\s*,\s*([+-]?(?:\d+\.?\d*|\.\d+))(px|%)?)?/i.exec(
          String(transformStr)
        );
      if (m) {
        const x = Number(m[1]);
        const xUnit = (m[2] || "px").toLowerCase();
        const y = m[3] !== undefined ? Number(m[3]) : 0;
        const yUnit = (m[4] || xUnit || "px").toLowerCase();
        if (!Number.isNaN(x) && !Number.isNaN(y)) {
          return { x, xUnit, y, yUnit, mode: "transform" };
        }
      }
    }

    if (styleLeft && styleTop) {
      const lx = /^([+-]?(?:\d+\.?\d*|\.\d+))(px|%)?$/i.exec(String(styleLeft).trim());
      const ty = /^([+-]?(?:\d+\.?\d*|\.\d+))(px|%)?$/i.exec(String(styleTop).trim());
      if (lx && ty) {
        return {
          x: Number(lx[1]),
          xUnit: (lx[2] || "%").toLowerCase(),
          y: Number(ty[1]),
          yUnit: (ty[2] || "%").toLowerCase(),
          mode: "offset"
        };
      }
    }

    return null;
  }

  function axisCoordToGridIndex(val, unit, boardSpan, mode) {
    if (unit === "%") {
      if (mode === "offset") {
        return Math.round(val / 12.5);
      }
      // In CSS transform: translate(X%, Y%), 100% equals 1 piece cell (0, 100, 200..700).
      // Also gracefully handle 12.5% increments if a custom mobile stylesheet uses board-relative %.
      const abs = Math.abs(val);
      if (abs > 0 && abs <= 88 && abs % 100 !== 0) {
        return Math.round(val / 12.5);
      }
      return Math.round(val / 100);
    }

    const cell = boardSpan / 8;
    if (!(cell > 0)) return -1;
    return Math.round(val / cell);
  }

  /**
   * Convert parsed coordinates into board square index `0..63` (`a1=0 .. h8=63`).
   */
  function coordsToSquare(coords, boardWidth, boardHeight, orientation) {
    if (!coords) return -1;
    const w = boardWidth > 0 ? boardWidth : 0;
    const h = boardHeight > 0 ? boardHeight : w;

    const col = axisCoordToGridIndex(coords.x, coords.xUnit, w, coords.mode);
    const row = axisCoordToGridIndex(coords.y, coords.yUnit, h, coords.mode);
    if (col < 0 || col > 7 || row < 0 || row > 7) return -1;

    const isWhite = orientation !== "black";
    const file = isWhite ? col : 7 - col;
    const rank = isWhite ? 7 - row : row;
    return rank * 8 + file;
  }

  /**
   * Direct helper converting a CSS `transform` string + `boardWidth` + `orientation` to `0..63` (`-1` if out of bounds).
   */
  function transformToSquare(transformStr, boardWidth, orientation, styleLeft, styleTop, boardHeight) {
    const coords = parseTransformCoords(transformStr, styleLeft, styleTop);
    return coordsToSquare(coords, boardWidth, boardHeight || boardWidth, orientation);
  }

  /**
   * Map Lichess `<piece class="white knight">` class list to FEN piece character (`'N'`, `'p'`, etc.).
   * @param {string} className
   * @returns {string|null}
   */
  function parsePieceFromClass(className) {
    if (!className) return null;
    const tokens = String(className).trim().toLowerCase().split(/\s+/);
    let color = null;
    let fenRole = null;

    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i];
      if (t === "white" || t === "black") {
        color = t;
      } else if (ROLE_TO_FEN[t]) {
        fenRole = ROLE_TO_FEN[t];
      }
    }

    if (!color || !fenRole) return null;
    return color === "white" ? fenRole.toUpperCase() : fenRole;
  }

  function buildBoardFen(squares64) {
    const ranks = [];
    let pieceCount = 0;
    let whiteKings = 0;
    let blackKings = 0;

    for (let rank = 7; rank >= 0; rank--) {
      let rowStr = "";
      let emptyRun = 0;
      for (let file = 0; file < 8; file++) {
        const piece = squares64[rank * 8 + file];
        if (!piece) {
          emptyRun++;
        } else {
          if (emptyRun > 0) {
            rowStr += String(emptyRun);
            emptyRun = 0;
          }
          rowStr += piece;
          pieceCount++;
          if (piece === "K") whiteKings++;
          else if (piece === "k") blackKings++;
        }
      }
      if (emptyRun > 0) rowStr += String(emptyRun);
      ranks.push(rowStr);
    }

    return {
      boardFen: ranks.join("/"),
      pieceCount,
      whiteKings,
      blackKings
    };
  }

  function cleanSanToken(rawText) {
    if (!rawText) return null;
    let str = String(rawText).replace(/[\u2654-\u265F]/g, function (ch) {
      return UNICODE_FIGURINE_MAP[ch] !== undefined ? UNICODE_FIGURINE_MAP[ch] : "";
    });

    str = str
      .replace(/\s+/g, "")
      .replace(/^\d+\.+/, "")
      .replace(/^\.+/, "")
      .replace(/^0-0-0/, "O-O-O")
      .replace(/^0-0/, "O-O")
      .replace(/[!?]+$/g, "");

    if (!str || !SAN_VALID_RE.test(str)) return null;
    return str;
  }

  /**
   * Locate the primary visible `cg-board` inside `.cg-wrap` (`width >= 120 && height >= 120`).
   * @param {Document|Element} [rootDoc]
   * @returns {HTMLElement|null}
   */
  function findBoardElement(rootDoc) {
    const doc = rootDoc || (typeof document !== "undefined" ? document : null);
    if (!doc || typeof doc.querySelectorAll !== "function") return null;

    const candidates = doc.querySelectorAll(".cg-wrap cg-board, cg-board");
    let bestBoard = null;
    let bestArea = -1;

    for (let i = 0; i < candidates.length; i++) {
      const board = candidates[i];
      if (!board || typeof board.getBoundingClientRect !== "function") continue;
      if (board.style && (board.style.display === "none" || board.style.visibility === "hidden")) {
        continue;
      }

      const wrap = typeof board.closest === "function" ? board.closest(".cg-wrap") : null;
      if (!wrap && candidates.length > 1) continue;

      const rect = board.getBoundingClientRect();
      if (rect.width < 120 || rect.height < 120) continue;

      const vw = root.innerWidth || 1920;
      const vh = root.innerHeight || 1080;
      if (rect.bottom <= 0 || rect.right <= 0 || rect.top >= vh || rect.left >= vw) {
        continue;
      }

      const area = rect.width * rect.height;
      if (area > bestArea) {
        bestArea = area;
        bestBoard = board;
      }
    }

    return bestBoard;
  }

  function readElementTransform(el) {
    const style = el && el.style;
    let tf = (style && (style.transform || style.webkitTransform)) || "";
    if (!tf && typeof el.getAttribute === "function") {
      const inlineStyle = el.getAttribute("style") || "";
      const m = /transform\s*:\s*([^;]+)/i.exec(inlineStyle);
      if (m) tf = m[1];
    }
    return tf;
  }

  function extractMoveTextFromTviewNode(moveEl) {
    if (!moveEl) return null;
    if (typeof moveEl.querySelector === "function") {
      const sanEl = moveEl.querySelector("san");
      if (sanEl && sanEl.textContent) {
        return cleanSanToken(sanEl.textContent);
      }
    }

    const children = moveEl.childNodes;
    if (children && children.length > 0) {
      let textBuf = "";
      for (let i = 0; i < children.length; i++) {
        const c = children[i];
        if (c.nodeType === 3) {
          textBuf += c.nodeValue || "";
        } else if (c.nodeType === 1) {
          const tag = (c.tagName || "").toLowerCase();
          if (tag === "eval" || tag === "glyph" || tag === "index") continue;
          textBuf += c.textContent || "";
        }
      }
      const parsed = cleanSanToken(textBuf);
      if (parsed) return parsed;
    }

    return cleanSanToken(moveEl.textContent || "");
  }

  /**
   * Extract main-line SAN moves and detect history browsing (`isViewingHistory`) on Lichess:
   * - Case 1 (Live / Bot / TV): `l4x kwdb, rm6 kwdb, .moves kwdb` (stops at `.a1t` if before last move)
   * - Case 2 (`/analysis` / Study / Puzzle): `.tview2 move` (mainline level-1 only, stops at `move.active`)
   * @param {Document|Element} [rootDoc]
   * @returns {{sanMoves: string[], isViewingHistory: boolean}}
   */
  function extractSanMoves(rootDoc) {
    const doc = rootDoc || (typeof document !== "undefined" ? document : null);
    if (!doc || typeof doc.querySelectorAll !== "function") {
      return { sanMoves: [], isViewingHistory: false };
    }

    // Case 1: Live / Bot / TV (`kwdb`)
    const kwdbNodes = doc.querySelectorAll("l4x kwdb, rm6 kwdb, .moves kwdb");
    if (kwdbNodes && kwdbNodes.length > 0) {
      const moves = [];
      let activeIdx = -1;

      for (let i = 0; i < kwdbNodes.length; i++) {
        const el = kwdbNodes[i];
        const san = cleanSanToken(el.textContent || "");
        if (!san) continue;
        const idx = moves.length;
        moves.push(san);
        if (el.classList && el.classList.contains("a1t")) {
          activeIdx = idx;
        }
      }

      if (moves.length > 0) {
        if (activeIdx >= 0 && activeIdx < moves.length - 1) {
          return {
            sanMoves: moves.slice(0, activeIdx + 1),
            isViewingHistory: true
          };
        }
        // Check if rewound to ply 0 (an `.a1t` marker exists outside any `kwdb`)
        const anyA1t = doc.querySelector("l4x .a1t, rm6 .a1t, .moves .a1t");
        if (anyA1t && activeIdx === -1) {
          return {
            sanMoves: [],
            isViewingHistory: true
          };
        }
        return {
          sanMoves: moves,
          isViewingHistory: false
        };
      }
    }

    // Case 2: `/analysis`, Study, Training, Puzzle (`.tview2 move`)
    const tview = doc.querySelector(".tview2");
    if (tview) {
      const allMoveEls = tview.querySelectorAll("move");
      const moves = [];
      let activeIdx = -1;

      for (let i = 0; i < allMoveEls.length; i++) {
        const moveEl = allMoveEls[i];
        if (!moveEl) continue;
        if (moveEl.classList && moveEl.classList.contains("empty")) continue;

        // Keep only mainline level-1 moves (exclude side variations inside <interrupt>, <lines>, <line>)
        if (
          typeof moveEl.closest === "function" &&
          moveEl.closest("interrupt, lines, line, .variation")
        ) {
          continue;
        }

        const san = extractMoveTextFromTviewNode(moveEl);
        if (!san) continue;

        const idx = moves.length;
        moves.push(san);
        if (
          moveEl.classList &&
          (moveEl.classList.contains("active") || moveEl.classList.contains("a1t"))
        ) {
          activeIdx = idx;
        }
      }

      if (moves.length > 0) {
        if (activeIdx >= 0) {
          return {
            sanMoves: moves.slice(0, activeIdx + 1),
            isViewingHistory: activeIdx < moves.length - 1
          };
        }
        // If active move is inside a side variation, prevent replaying unrelated mainline tail
        const variationActive = tview.querySelector("interrupt move.active, lines move.active, line move.active");
        if (variationActive) {
          return {
            sanMoves: [],
            isViewingHistory: true
          };
        }
        return {
          sanMoves: moves,
          isViewingHistory: false
        };
      }
    }

    return { sanMoves: [], isViewingHistory: false };
  }

  /**
   * Read active clock turn hint (`"w"` | `"b"` | `null`) from Lichess `.rclock-turn`.
   * @param {Document|Element} doc
   * @param {"white"|"black"} orientation
   * @returns {"w"|"b"|null}
   */
  function readClockTurnHint(doc, orientation) {
    if (!doc || typeof doc.querySelector !== "function") return null;

    const turnEl = doc.querySelector(".rclock.rclock-turn, .rclock-turn");
    if (!turnEl) return null;

    const rclock = (typeof turnEl.closest === "function" && turnEl.closest(".rclock")) || turnEl;
    const cls = rclock.classList;

    if (cls) {
      if (cls.contains("rclock-white")) return "w";
      if (cls.contains("rclock-black")) return "b";
      if (cls.contains("rclock-bottom")) {
        return orientation === "black" ? "b" : "w";
      }
      if (cls.contains("rclock-top")) {
        return orientation === "black" ? "w" : "b";
      }
    }

    if (typeof turnEl.closest === "function") {
      if (turnEl.closest(".rclock-bottom")) {
        return orientation === "black" ? "b" : "w";
      }
      if (turnEl.closest(".rclock-top")) {
        return orientation === "black" ? "w" : "b";
      }
    }

    return null;
  }

  /**
   * Read normalized `DomBoardSnapshot` from Lichess DOM.
   * Returns `null` if no valid board is visible or either King is missing.
   * @param {Document} [rootDoc]
   * @returns {Object|null}
   */
  function readSnapshot(rootDoc) {
    const doc = rootDoc || (typeof document !== "undefined" ? document : null);
    if (!doc) return null;

    const cgBoard = findBoardElement(doc);
    if (!cgBoard) return null;

    const rect = cgBoard.getBoundingClientRect();
    if (!(rect.width >= 120 && rect.height >= 120)) return null;

    const cgWrap = typeof cgBoard.closest === "function" ? cgBoard.closest(".cg-wrap") : null;
    const orientation =
      cgWrap && cgWrap.classList && cgWrap.classList.contains("orientation-black")
        ? "black"
        : "white";

    const isDragging = Boolean(cgBoard.querySelector("piece.dragging"));

    // 1. Read 64 squares from `piece:not(.ghost)`
    const squares64 = new Array(64).fill(null);
    const pieceEls = cgBoard.querySelectorAll("piece:not(.ghost)");

    for (let i = 0; i < pieceEls.length; i++) {
      const el = pieceEls[i];
      if (!el) continue;

      const className = typeof el.getAttribute === "function"
        ? (el.getAttribute("class") || el.className || "")
        : (el.className || "");

      if (/\b(?:ghost|fading)\b/i.test(className)) continue;

      const fenChar = parsePieceFromClass(className);
      if (!fenChar) continue;

      const tf = readElementTransform(el);
      const styleLeft = el.style ? el.style.left : "";
      const styleTop = el.style ? el.style.top : "";
      const sq = transformToSquare(tf, rect.width, orientation, styleLeft, styleTop, rect.height);
      if (sq < 0 || sq > 63) continue;

      const isPieceDragging = /\bdragging\b/i.test(className);
      if (!squares64[sq] || !isPieceDragging) {
        squares64[sq] = fenChar;
      }
    }

    const fenInfo = buildBoardFen(squares64);
    if (fenInfo.whiteKings !== 1 || fenInfo.blackKings !== 1) {
      return null;
    }

    // 2. Read last-move highlights (`square.last-move`), skipping premove squares
    const lastMoveEls = cgBoard.querySelectorAll("square.last-move");
    const highlightSquares = [];

    for (let i = 0; i < lastMoveEls.length; i++) {
      const sqEl = lastMoveEls[i];
      if (!sqEl) continue;
      if (
        sqEl.classList &&
        (sqEl.classList.contains("premove-dest") || sqEl.classList.contains("current-premove"))
      ) {
        continue;
      }

      const tf = readElementTransform(sqEl);
      const styleLeft = sqEl.style ? sqEl.style.left : "";
      const styleTop = sqEl.style ? sqEl.style.top : "";
      const sq = transformToSquare(tf, rect.width, orientation, styleLeft, styleTop, rect.height);
      if (sq >= 0 && sq <= 63 && highlightSquares.indexOf(sq) === -1) {
        highlightSquares.push(sq);
      }
    }

    let highlightPair = null;
    let singleHighlight = null;
    if (highlightSquares.length === 2) {
      highlightPair = [highlightSquares[0], highlightSquares[1]];
    } else if (highlightSquares.length === 1) {
      singleHighlight = highlightSquares[0];
    }

    // 3. Read SAN moves & history browsing flag
    const { sanMoves, isViewingHistory } = extractSanMoves(doc);

    // 4. Read clock turn hint
    const clockTurnHint = readClockTurnHint(doc, orientation);

    return {
      site: "lichess",
      boardEl: cgBoard,
      orientation,
      boardFen: fenInfo.boardFen,
      pieceCount: fenInfo.pieceCount,
      highlightPair,
      singleHighlight,
      sanMoves,
      isDragging,
      isViewingHistory,
      clockTurnHint
    };
  }

  NS.LichessAdapter = Object.freeze({
    site: "lichess",
    matchesHost,
    isSupportedHost: matchesHost,
    findBoardElement,
    readSnapshot,
    parseTransformCoords,
    coordsToSquare,
    transformToSquare,
    parsePieceFromClass,
    extractSanMoves,
    buildBoardFen
  });
})(typeof globalThis !== "undefined" ? globalThis : window);

/* ==================== ui/overlay-renderer.js ==================== */
/**
 * DuckChess Universal Browser Extension & iOS Safari Userscript
 * Production SVG Arrow Overlay & Adaptive Eval Bar (`DuckChess.OverlayRenderer`)
 *
 * Strictly renders inside an isolated fixed Shadow DOM container (`overlayRoot`)
 * and NEVER mutates `<wc-chess-board>` or `<cg-board>`.
 */
(function (root) {
  "use strict";

  const NS = (root.DuckChess = root.DuckChess || {});

  const SVG_NS = "http://www.w3.org/2000/svg";
  const CELL = 100; // 800x800 SVG viewBox -> 100 units per square

  const CATEGORY_STYLE = {
    BOOK: {
      fill: "#FACC15",
      outline: "rgba(10, 16, 12, 0.62)",
      badge: "\uD83D\uDCD6",
      badgeText: "#FEF08A",
      glow: false
    },
    BRILLIANT: {
      fill: "#26C2A3",
      outline: "rgba(10, 16, 12, 0.62)",
      badge: "!!",
      badgeText: "#5EEAD4",
      glow: true
    },
    BEST_PRIMARY: {
      fill: "#D9FF48",
      outline: "rgba(10, 16, 12, 0.58)",
      badge: "\u2605",
      badgeText: "#D9FF48",
      glow: false
    },
    BEST_SECONDARY: {
      fill: "#5BCF6A",
      outline: "rgba(10, 16, 12, 0.56)",
      badge: "\u2713",
      badgeText: "#86EFAC",
      glow: false
    },
    GOOD: {
      fill: "#5BCF6A",
      outline: "rgba(10, 16, 12, 0.56)",
      badge: "\u2713",
      badgeText: "#86EFAC",
      glow: false
    },
    PREMOVE: {
      fill: "#FF5C55",
      outline: "rgba(10, 16, 12, 0.62)",
      badge: "\u26A1",
      badgeText: "#FCA5A5",
      glow: false,
      dashed: true
    }
  };

  const PROMO_ACCENT = {
    q: "#FACC15",
    n: "#26C2A3",
    r: "#60A5FA",
    b: "#F59E0B"
  };

  const OVERLAY_CSS = [
    ".dc-ov-layer{position:fixed;inset:0;pointer-events:none;overflow:visible;z-index:2147483644;}",
    ".dc-ov-board{position:fixed;pointer-events:none;box-sizing:border-box;will-change:left,top,width,height;}",
    ".dc-ov-board.dc-hidden,.dc-eval.dc-hidden{display:none!important;}",
    ".dc-ov-svg{display:block;width:100%;height:100%;overflow:visible;}",
    ".dc-eval{position:fixed;pointer-events:none;background:#232722;box-sizing:border-box;border:1px solid rgba(255,255,255,0.16);box-shadow:0 3px 10px rgba(0,0,0,0.42);overflow:visible;}",
    ".dc-eval-track{position:relative;width:100%;height:100%;overflow:hidden;border-radius:inherit;}",
    ".dc-eval-white{position:absolute;background:#F4F6F0;}",
    ".dc-eval-vert{border-radius:6px;}",
    ".dc-eval-vert .dc-eval-white{left:0;right:0;transition:height 220ms cubic-bezier(.22,1,.36,1);}",
    ".dc-eval-horiz{border-radius:4px;}",
    ".dc-eval-horiz .dc-eval-white{top:0;bottom:0;transition:width 220ms cubic-bezier(.22,1,.36,1);}",
    ".dc-eval-midline{position:absolute;background:rgba(150,198,62,0.55);z-index:2;pointer-events:none;}",
    ".dc-eval-vert .dc-eval-midline{left:0;right:0;top:50%;height:1.5px;transform:translateY(-0.75px);}",
    ".dc-eval-horiz .dc-eval-midline{top:0;bottom:0;left:50%;width:1.5px;transform:translateX(-0.75px);}",
    ".dc-eval-tag{position:absolute;z-index:3;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;font-size:9.5px;font-weight:800;line-height:1.15;letter-spacing:-0.2px;padding:1.5px 3.5px;border-radius:4px;white-space:nowrap;box-shadow:0 1px 4px rgba(0,0,0,0.45);}",
    ".dc-eval-vert .dc-eval-tag{left:50%;transform:translateX(-50%);}",
    ".dc-eval-horiz .dc-eval-tag{top:-15px;right:0;font-size:9px;padding:1px 4px;}"
  ].join("\n");

  function clamp(val, min, max) {
    return val < min ? min : val > max ? max : val;
  }

  function createEl(doc, tag, className) {
    const el = doc.createElement(tag);
    if (className) el.className = className;
    return el;
  }

  function createSvgEl(doc, tag, attrs) {
    const el = doc.createElementNS(SVG_NS, tag);
    if (attrs) {
      const keys = Object.keys(attrs);
      for (let i = 0; i < keys.length; i++) {
        const k = keys[i];
        if (attrs[k] !== undefined && attrs[k] !== null) {
          el.setAttribute(k, String(attrs[k]));
        }
      }
    }
    return el;
  }

  /**
   * Parse algebraic square (`"a1".."h8"`) into SVG center `{ x, y }` (`0..800`) & top-left `{ rx, ry }`.
   */
  function squareToSvgBox(sqName, orientation) {
    if (!sqName || sqName.length < 2) return null;
    const file = sqName.charCodeAt(0) - 97;
    const rank = sqName.charCodeAt(1) - 49;
    if (file < 0 || file > 7 || rank < 0 || rank > 7) return null;

    const isBlack = orientation === "black";
    const col = isBlack ? 7 - file : file;
    const row = isBlack ? rank : 7 - rank;
    const rx = col * CELL;
    const ry = row * CELL;
    return {
      file,
      rank,
      rx,
      ry,
      cx: rx + CELL / 2,
      cy: ry + CELL / 2
    };
  }

  /**
   * Compute White win ratio (`0..1`) using sigmoid `1 / (1 + exp(-cp / 360))` and formatted score label.
   */
  function computeEvalMetrics(evaluation) {
    if (!evaluation || typeof evaluation.value !== "number") {
      return { whiteRatio: 0.5, label: "0.0", whiteAhead: true };
    }

    const type = String(evaluation.type || "CP").toUpperCase();
    const val = evaluation.value;

    if (type === "MATE") {
      if (val > 0) {
        return { whiteRatio: 1, label: "M" + Math.abs(val), whiteAhead: true };
      }
      if (val < 0) {
        return { whiteRatio: 0, label: "-M" + Math.abs(val), whiteAhead: false };
      }
      return { whiteRatio: 0.5, label: "M0", whiteAhead: true };
    }

    const whiteRatio = clamp(1 / (1 + Math.exp(-val / 360)), 0.03, 0.97);
    const pawns = val / 100;
    const absText = Math.abs(pawns) >= 10 ? Math.abs(pawns).toFixed(0) : Math.abs(pawns).toFixed(1);
    let label = "0.0";
    if (val > 4) label = "+" + absText;
    else if (val < -4) label = "-" + absText;

    return {
      whiteRatio,
      label,
      whiteAhead: val >= 0
    };
  }

  function resolveArrowStyle(category, idx) {
    const cat = String(category || "BEST").toUpperCase();
    if (cat === "BOOK") return CATEGORY_STYLE.BOOK;
    if (cat === "BRILLIANT") return CATEGORY_STYLE.BRILLIANT;
    if (cat === "PREMOVE") return CATEGORY_STYLE.PREMOVE;
    if (cat === "GOOD") return CATEGORY_STYLE.GOOD;
    return idx === 0 ? CATEGORY_STYLE.BEST_PRIMARY : CATEGORY_STYLE.BEST_SECONDARY;
  }

  function buildSolidArrowPath(x1, y1, tx, ty, halfShaft, headLen, halfHead) {
    const dx = tx - x1;
    const dy = ty - y1;
    const len = Math.hypot(dx, dy);
    if (len < 8) return "";

    const ux = dx / len;
    const uy = dy / len;
    const px = -uy;
    const py = ux;

    const actualHeadLen = Math.min(headLen, len * 0.55);
    const nx = tx - ux * actualHeadLen;
    const ny = ty - uy * actualHeadLen;

    const tRx = (x1 - px * halfShaft).toFixed(2);
    const tRy = (y1 - py * halfShaft).toFixed(2);
    const tLx = (x1 + px * halfShaft).toFixed(2);
    const tLy = (y1 + py * halfShaft).toFixed(2);

    const nLx = (nx + px * halfShaft).toFixed(2);
    const nLy = (ny + py * halfShaft).toFixed(2);
    const hLx = (nx + px * halfHead).toFixed(2);
    const hLy = (ny + py * halfHead).toFixed(2);

    const tipX = tx.toFixed(2);
    const tipY = ty.toFixed(2);

    const hRx = (nx - px * halfHead).toFixed(2);
    const hRy = (ny - py * halfHead).toFixed(2);
    const nRx = (nx - px * halfShaft).toFixed(2);
    const nRy = (ny - py * halfShaft).toFixed(2);
    const r = halfShaft.toFixed(2);

    return (
      "M " + tRx + " " + tRy +
      " A " + r + " " + r + " 0 0 0 " + tLx + " " + tLy +
      " L " + nLx + " " + nLy +
      " L " + hLx + " " + hLy +
      " L " + tipX + " " + tipY +
      " L " + hRx + " " + hRy +
      " L " + nRx + " " + nRy +
      " Z"
    );
  }

  function OverlayRenderer(overlayRoot, options) {
    if (!(this instanceof OverlayRenderer)) {
      return new OverlayRenderer(overlayRoot, options);
    }

    const doc = (overlayRoot && overlayRoot.ownerDocument) || document;
    this._doc = doc;
    this._root = overlayRoot;
    this._opts = options || {};

    this._boardEl = null;
    this._boardRect = null;
    this._orientation = "white";
    this._suppressed = false;
    this._lastState = null;

    this._styleEl = createEl(doc, "style");
    this._styleEl.textContent = OVERLAY_CSS;

    this._layerEl = createEl(doc, "div", "dc-ov-layer");
    this._boardFrameEl = createEl(doc, "div", "dc-ov-board dc-hidden");

    this._svgEl = createSvgEl(doc, "svg", {
      class: "dc-ov-svg",
      viewBox: "0 0 800 800",
      preserveAspectRatio: "none"
    });

    const defs = createSvgEl(doc, "defs");
    const glowFilter = createSvgEl(doc, "filter", {
      id: "dc-brilliant-glow",
      x: "-30%",
      y: "-30%",
      width: "160%",
      height: "160%"
    });
    glowFilter.appendChild(
      createSvgEl(doc, "feGaussianBlur", {
        stdDeviation: "6.5",
        result: "blur"
      })
    );
    defs.appendChild(glowFilter);

    this._tintsGroup = createSvgEl(doc, "g", { class: "dc-svg-tints" });
    this._arrowsGroup = createSvgEl(doc, "g", { class: "dc-svg-arrows" });
    this._badgesGroup = createSvgEl(doc, "g", { class: "dc-svg-badges" });

    this._svgEl.appendChild(defs);
    this._svgEl.appendChild(this._tintsGroup);
    this._svgEl.appendChild(this._arrowsGroup);
    this._svgEl.appendChild(this._badgesGroup);
    this._boardFrameEl.appendChild(this._svgEl);

    // Adaptive Eval Bar
    this._evalEl = createEl(doc, "div", "dc-eval dc-eval-vert dc-hidden");
    this._evalTrackEl = createEl(doc, "div", "dc-eval-track");
    this._evalWhiteEl = createEl(doc, "div", "dc-eval-white");
    this._evalMidlineEl = createEl(doc, "div", "dc-eval-midline");
    this._evalTagEl = createEl(doc, "div", "dc-eval-tag");
    this._evalTagEl.textContent = "0.0";

    this._evalTrackEl.appendChild(this._evalWhiteEl);
    this._evalTrackEl.appendChild(this._evalMidlineEl);
    this._evalEl.appendChild(this._evalTrackEl);
    this._evalEl.appendChild(this._evalTagEl);

    this._layerEl.appendChild(this._evalEl);
    this._layerEl.appendChild(this._boardFrameEl);

    if (this._root) {
      this._root.appendChild(this._styleEl);
      this._root.appendChild(this._layerEl);
    }
  }

  OverlayRenderer.create = function create(overlayRoot, options) {
    return new OverlayRenderer(overlayRoot, options);
  };

  OverlayRenderer.prototype._hideAll = function _hideAll() {
    this._boardFrameEl.classList.add("dc-hidden");
    this._evalEl.classList.add("dc-hidden");
    this._boardRect = null;
  };

  /**
   * Align the `<svg viewBox="0 0 800 800">` & Adaptive Eval Bar pixel-for-pixel to `boardEl`.
   * Automatically hides when board is offscreen or `width < 80`.
   * @param {HTMLElement|null} boardEl
   * @returns {{left: number, top: number, width: number, height: number}|null}
   */
  OverlayRenderer.prototype.syncBoardRect = function syncBoardRect(boardEl) {
    if (boardEl !== undefined) {
      this._boardEl = boardEl;
    }
    const target = this._boardEl;
    if (!target || (target.isConnected === false) || typeof target.getBoundingClientRect !== "function") {
      this._hideAll();
      return null;
    }

    const r = target.getBoundingClientRect();
    const vw = root.innerWidth || 1920;
    const vh = root.innerHeight || 1080;

    if (
      r.width < 80 ||
      r.height < 80 ||
      r.bottom <= 4 ||
      r.right <= 4 ||
      r.top >= vh - 4 ||
      r.left >= vw - 4
    ) {
      this._hideAll();
      return null;
    }

    const rect = {
      left: r.left,
      top: r.top,
      width: r.width,
      height: r.height
    };
    this._boardRect = rect;

    const bfStyle = this._boardFrameEl.style;
    bfStyle.left = rect.left.toFixed(2) + "px";
    bfStyle.top = rect.top.toFixed(2) + "px";
    bfStyle.width = rect.width.toFixed(2) + "px";
    bfStyle.height = rect.height.toFixed(2) + "px";
    this._boardFrameEl.classList.remove("dc-hidden");

    this._positionEvalBar(rect);
    return rect;
  };

  OverlayRenderer.prototype._positionEvalBar = function _positionEvalBar(rect) {
    if (!rect) return;
    const evStyle = this._evalEl.style;
    const isVertical = rect.left >= 22;

    if (isVertical) {
      this._evalEl.classList.remove("dc-eval-horiz");
      this._evalEl.classList.add("dc-eval-vert");
      const barLeft = Math.max(2, rect.left - 16);
      evStyle.left = barLeft.toFixed(2) + "px";
      evStyle.top = rect.top.toFixed(2) + "px";
      evStyle.width = "11px";
      evStyle.height = rect.height.toFixed(2) + "px";
      // Shift tag slightly right if bar is flush with viewport left edge
      this._evalTagEl.style.left = barLeft < 10 ? "11px" : "50%";
    } else {
      // Full-width mobile portrait board -> compact 7px horizontal top bar
      this._evalEl.classList.remove("dc-eval-vert");
      this._evalEl.classList.add("dc-eval-horiz");
      const barTop = rect.top >= 10 ? rect.top - 9 : Math.max(0, rect.top);
      evStyle.left = rect.left.toFixed(2) + "px";
      evStyle.top = barTop.toFixed(2) + "px";
      evStyle.width = rect.width.toFixed(2) + "px";
      evStyle.height = "7px";
      this._evalTagEl.style.left = "";
    }
  };

  OverlayRenderer.prototype._renderEvalBar = function _renderEvalBar(evaluation, showEvalBar) {
    if (!this._boardRect || !showEvalBar) {
      this._evalEl.classList.add("dc-hidden");
      return;
    }

    this._evalEl.classList.remove("dc-hidden");
    const metrics = computeEvalMetrics(evaluation);
    const pct = (metrics.whiteRatio * 100).toFixed(2) + "%";
    const isVertical = this._boardRect.left >= 22;
    const isBlackBottom = this._orientation === "black";
    const wStyle = this._evalWhiteEl.style;

    if (isVertical) {
      wStyle.width = "100%";
      wStyle.height = pct;
      if (isBlackBottom) {
        wStyle.top = "0";
        wStyle.bottom = "auto";
      } else {
        wStyle.bottom = "0";
        wStyle.top = "auto";
      }

      // Pin score pill near bottom or winning side
      const whiteAtBottom = !isBlackBottom;
      const pinBottom = (metrics.whiteAhead && whiteAtBottom) || (!metrics.whiteAhead && !whiteAtBottom);
      if (pinBottom) {
        this._evalTagEl.style.bottom = "4px";
        this._evalTagEl.style.top = "auto";
      } else {
        this._evalTagEl.style.top = "4px";
        this._evalTagEl.style.bottom = "auto";
      }
    } else {
      wStyle.height = "100%";
      wStyle.width = pct;
      if (isBlackBottom) {
        wStyle.right = "0";
        wStyle.left = "auto";
      } else {
        wStyle.left = "0";
        wStyle.right = "auto";
      }
      this._evalTagEl.style.bottom = "auto";
      this._evalTagEl.style.top = this._boardRect.top >= 24 ? "-15px" : "9px";
    }

    this._evalTagEl.textContent = metrics.label;
    if (metrics.whiteAhead) {
      this._evalTagEl.style.background = "rgba(244, 246, 240, 0.96)";
      this._evalTagEl.style.color = "#131A14";
      this._evalTagEl.style.border = "1px solid rgba(17, 24, 18, 0.35)";
    } else {
      this._evalTagEl.style.background = "rgba(22, 28, 23, 0.95)";
      this._evalTagEl.style.color = "#E8EFE4";
      this._evalTagEl.style.border = "1px solid rgba(217, 255, 72, 0.4)";
    }
  };

  OverlayRenderer.prototype._clearSvgGroups = function _clearSvgGroups() {
    while (this._tintsGroup.firstChild) this._tintsGroup.removeChild(this._tintsGroup.firstChild);
    while (this._arrowsGroup.firstChild) this._arrowsGroup.removeChild(this._arrowsGroup.firstChild);
    while (this._badgesGroup.firstChild) this._badgesGroup.removeChild(this._badgesGroup.firstChild);
  };

  OverlayRenderer.prototype._drawSingleArrow = function _drawSingleArrow(item, idx, alpha, allItems) {
    if (!item || typeof item.move !== "string" || item.move.length < 4) return;
    const doc = this._doc;
    const move = item.move.trim().toLowerCase();
    const fromSq = move.slice(0, 2);
    const toSq = move.slice(2, 4);
    const promoChar = move.length >= 5 ? move.charAt(4) : "";

    const b1 = squareToSvgBox(fromSq, this._orientation);
    const b2 = squareToSvgBox(toSq, this._orientation);
    if (!b1 || !b2) return;

    const style = resolveArrowStyle(item.category, idx);
    const isPrimary = idx === 0 && String(item.category).toUpperCase() !== "PREMOVE";

    // Compute duplicate rank for promotions or overlapping origin->destination suggestions
    let sameFromToRank = 0;
    let sameDestPromoRank = 0;
    for (let p = 0; p < idx; p++) {
      const prev = allItems[p];
      if (!prev || typeof prev.move !== "string" || prev.move.length < 4) continue;
      const pm = prev.move.trim().toLowerCase();
      if (pm.slice(0, 4) === move.slice(0, 4)) sameFromToRank++;
      if (promoChar && pm.length >= 5 && pm.slice(2, 4) === toSq) sameDestPromoRank++;
    }

    // 1. Optional square tints for PREMOVE
    if (style.dashed) {
      this._tintsGroup.appendChild(
        createSvgEl(doc, "rect", {
          x: b1.rx,
          y: b1.ry,
          width: CELL,
          height: CELL,
          fill: style.fill,
          "fill-opacity": (0.16 * alpha).toFixed(3)
        })
      );
      this._tintsGroup.appendChild(
        createSvgEl(doc, "rect", {
          x: b2.rx,
          y: b2.ry,
          width: CELL,
          height: CELL,
          fill: style.fill,
          "fill-opacity": (0.28 * alpha).toFixed(3)
        })
      );
    }

    const dx = b2.cx - b1.cx;
    const dy = b2.cy - b1.cy;
    const len = Math.hypot(dx, dy);
    if (len < 6) return;

    const ux = dx / len;
    const uy = dy / len;
    const px = -uy;
    const py = ux;

    const perpShift =
      sameFromToRank > 0
        ? (sameFromToRank % 2 === 1 ? 1 : -1) * Math.ceil(sameFromToRank / 2) * 7.5
        : 0;

    const startAdvance = 13;
    const tipRetreat = 12 + Math.min(2, sameFromToRank) * 4;

    const sx = b1.cx + ux * startAdvance + px * perpShift;
    const sy = b1.cy + uy * startAdvance + py * perpShift;
    const tx = b2.cx - ux * tipRetreat + px * perpShift;
    const ty = b2.cy - uy * tipRetreat + py * perpShift;

    const arrowGroup = createSvgEl(doc, "g", {
      opacity: alpha.toFixed(3)
    });

    if (style.dashed) {
      // Dashed shaft + outlined triangle arrowhead for PREMOVE
      const headLen = 30;
      const halfHead = 23;
      const nx = tx - ux * headLen;
      const ny = ty - uy * headLen;

      arrowGroup.appendChild(
        createSvgEl(doc, "line", {
          x1: sx.toFixed(2),
          y1: sy.toFixed(2),
          x2: nx.toFixed(2),
          y2: ny.toFixed(2),
          stroke: style.outline,
          "stroke-width": "22",
          "stroke-linecap": "round",
          "stroke-dasharray": "18 11"
        })
      );
      arrowGroup.appendChild(
        createSvgEl(doc, "line", {
          x1: sx.toFixed(2),
          y1: sy.toFixed(2),
          x2: nx.toFixed(2),
          y2: ny.toFixed(2),
          stroke: style.fill,
          "stroke-width": "15",
          "stroke-linecap": "round",
          "stroke-dasharray": "18 11"
        })
      );

      const pts = [
        tx.toFixed(2) + "," + ty.toFixed(2),
        (nx + px * halfHead).toFixed(2) + "," + (ny + py * halfHead).toFixed(2),
        (nx - px * halfHead).toFixed(2) + "," + (ny - py * halfHead).toFixed(2)
      ].join(" ");

      arrowGroup.appendChild(
        createSvgEl(doc, "polygon", {
          points: pts,
          fill: style.fill,
          stroke: style.outline,
          "stroke-width": "4.5",
          "stroke-linejoin": "round",
          style: "paint-order: stroke fill;"
        })
      );
    } else {
      const halfShaft = isPrimary ? 11.5 : 9.2;
      const headLen = isPrimary ? 34 : 29;
      const halfHead = isPrimary ? 25.5 : 21.5;
      const d = buildSolidArrowPath(sx, sy, tx, ty, halfShaft, headLen, halfHead);

      if (d) {
        if (style.glow) {
          arrowGroup.appendChild(
            createSvgEl(doc, "path", {
              d,
              fill: style.fill,
              stroke: style.fill,
              "stroke-width": "12",
              "stroke-linejoin": "round",
              opacity: "0.42",
              filter: "url(#dc-brilliant-glow)"
            })
          );
        }

        arrowGroup.appendChild(
          createSvgEl(doc, "path", {
            d,
            fill: style.fill,
            stroke: style.outline,
            "stroke-width": "4.5",
            "stroke-linejoin": "round",
            style: "paint-order: stroke fill;"
          })
        );
      }
    }

    this._arrowsGroup.appendChild(arrowGroup);

    // 3. Draw Promotion Pill (`=Q` / `=N` / `=R` / `=B`) or Category Badge (`📖` / `!!` / `★` / `✓` / `⚡`)
    if (promoChar && PROMO_ACCENT[promoChar]) {
      this._drawPromotionPill(b2, promoChar, sameDestPromoRank);
    } else if (style.badge) {
      this._drawCategoryBadge(b2, style);
    }
  };

  OverlayRenderer.prototype._drawPromotionPill = function _drawPromotionPill(box, promoChar, dupRank) {
    const doc = this._doc;
    const label = "=" + promoChar.toUpperCase();
    const accent = PROMO_ACCENT[promoChar] || "#FACC15";

    const pillW = 42;
    const pillH = 24;
    const shiftX = dupRank > 0 ? (dupRank % 2 === 1 ? -1 : 1) * Math.ceil(dupRank / 2) * 34 : 0;

    const cx = clamp(box.cx + 22 + shiftX, pillW / 2 + 4, 800 - pillW / 2 - 4);
    const cy = clamp(box.cy - 26, pillH / 2 + 4, 800 - pillH / 2 - 4);

    const g = createSvgEl(doc, "g");
    g.appendChild(
      createSvgEl(doc, "rect", {
        x: (cx - pillW / 2).toFixed(2),
        y: (cy - pillH / 2).toFixed(2),
        width: pillW,
        height: pillH,
        rx: "12",
        ry: "12",
        fill: "rgba(14, 21, 16, 0.95)",
        stroke: accent,
        "stroke-width": "2.6"
      })
    );

    const txt = createSvgEl(doc, "text", {
      x: cx.toFixed(2),
      y: (cy + 1).toFixed(2),
      fill: accent,
      "font-family": "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif",
      "font-size": "14.5",
      "font-weight": "900",
      "text-anchor": "middle",
      "dominant-baseline": "central"
    });
    txt.textContent = label;
    g.appendChild(txt);

    this._badgesGroup.appendChild(g);
  };

  OverlayRenderer.prototype._drawCategoryBadge = function _drawCategoryBadge(box, style) {
    const doc = this._doc;
    const r = 13.5;
    const cx = clamp(box.cx + 27, r + 4, 800 - r - 4);
    const cy = clamp(box.cy - 27, r + 4, 800 - r - 4);

    const g = createSvgEl(doc, "g");
    g.appendChild(
      createSvgEl(doc, "circle", {
        cx: cx.toFixed(2),
        cy: cy.toFixed(2),
        r: r.toFixed(2),
        fill: "rgba(14, 21, 16, 0.92)",
        stroke: style.fill,
        "stroke-width": "2.3"
      })
    );

    const isEmoji = style.badge.length > 1 && style.badge !== "!!";
    const txt = createSvgEl(doc, "text", {
      x: cx.toFixed(2),
      y: (cy + 0.5).toFixed(2),
      fill: style.badgeText || style.fill,
      "font-family": "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif",
      "font-size": isEmoji ? "13" : "13.5",
      "font-weight": "900",
      "text-anchor": "middle",
      "dominant-baseline": "central"
    });
    txt.textContent = style.badge;
    g.appendChild(txt);

    this._badgesGroup.appendChild(g);
  };

  OverlayRenderer.prototype.setArrowsSuppressed = function setArrowsSuppressed(suppressed) {
    const next = Boolean(suppressed);
    if (this._suppressed === next) return;
    this._suppressed = next;
    if (this._lastState) {
      this.render(this._lastState);
    }
  };

  OverlayRenderer.prototype.setOrientation = function setOrientation(orientation) {
    this._orientation = orientation === "black" ? "black" : "white";
  };

  /**
   * Render arrows and Adaptive Eval Bar for the current game & suggestion state.
   * @param {Object} state
   */
  OverlayRenderer.prototype.render = function render(state) {
    if (!state) {
      this.clear();
      return;
    }
    this._lastState = state;

    if (state.orientation) {
      this._orientation = state.orientation === "black" ? "black" : "white";
    }

    if (state.boardEl !== undefined) {
      this.syncBoardRect(state.boardEl);
    } else if (this._boardEl) {
      this.syncBoardRect(this._boardEl);
    }

    if (!this._boardRect) {
      this._clearSvgGroups();
      return;
    }

    const cfg = Object.assign({}, NS.DEFAULT_SETTINGS || {}, state.settings || {});
    if (state.enabled === false || cfg.enabled === false) {
      this._clearSvgGroups();
      this._evalEl.classList.add("dc-hidden");
      return;
    }

    const showArrows =
      state.showArrows !== undefined ? Boolean(state.showArrows) : Boolean(cfg.showArrows);
    const showEvalBar =
      state.showEvalBar !== undefined ? Boolean(state.showEvalBar) : Boolean(cfg.showEvalBar);
    const showPremove =
      state.showPremove !== undefined ? Boolean(state.showPremove) : Boolean(cfg.showPremove);
    const rawOpacity =
      state.arrowOpacity !== undefined ? Number(state.arrowOpacity) : Number(cfg.arrowOpacity);
    const alpha = clamp(Number.isFinite(rawOpacity) ? rawOpacity : 88, 25, 100) / 100;

    const suggestions = Array.isArray(state.suggestions) ? state.suggestions : [];
    const evalObj =
      state.evaluation ||
      (suggestions[0] && suggestions[0].evaluation) ||
      null;

    this._renderEvalBar(evalObj, showEvalBar);
    this._clearSvgGroups();

    const suppressed =
      this._suppressed || Boolean(state.suppressed) || Boolean(state.isDragging);
    if (!showArrows || suppressed) {
      return;
    }

    // Build combined drawing list (filtering PREMOVE if showPremove is disabled)
    const drawList = [];
    for (let i = 0; i < suggestions.length; i++) {
      const s = suggestions[i];
      if (!s || !s.move) continue;
      if (!showPremove && String(s.category).toUpperCase() === "PREMOVE") continue;
      drawList.push(s);
    }

    if (
      showPremove &&
      state.premove &&
      state.premove.move &&
      !drawList.some(function (x) {
        return String(x.category).toUpperCase() === "PREMOVE";
      })
    ) {
      drawList.push(
        Object.assign({}, state.premove, {
          category: "PREMOVE"
        })
      );
    }

    // Draw from lowest priority to top-1 so best move arrow always sits cleanly on top
    for (let idx = drawList.length - 1; idx >= 0; idx--) {
      this._drawSingleArrow(drawList[idx], idx, alpha, drawList);
    }
  };

  OverlayRenderer.prototype.update = OverlayRenderer.prototype.render;

  OverlayRenderer.prototype.clear = function clear() {
    this._lastState = null;
    this._clearSvgGroups();
    this._evalEl.classList.add("dc-hidden");
  };

  OverlayRenderer.prototype.destroy = function destroy() {
    this.clear();
    if (this._layerEl && this._layerEl.parentNode) {
      this._layerEl.parentNode.removeChild(this._layerEl);
    }
    if (this._styleEl && this._styleEl.parentNode) {
      this._styleEl.parentNode.removeChild(this._styleEl);
    }
  };

  NS.OverlayRenderer = OverlayRenderer;
})(typeof globalThis !== "undefined" ? globalThis : window);

/* ==================== ui/floating-hud.js ==================== */
/**
 * DuckChess Universal Browser Extension & iOS Safari Userscript
 * Shadow DOM Bilingual Floating HUD, Quick Settings & Dual-Checkout VIP Card (`DuckChess.FloatingHud` v2.8.0)
 *
 * Mounts a single `<div id="duckchess-universal-host">` on `document.documentElement`
 * with an open `ShadowRoot` hosting both `overlayContainer` (for `OverlayRenderer`)
 * and `hudContainer` (Dark Forest Glassmorphism Pill + 1-Click VI/EN Switcher + Dual-Payment VIP + Quick Settings).
 *
 * Security & UI Invariants:
 * - Zero `innerHTML` / `outerHTML` / `insertAdjacentHTML` (100% pure DOM `createElement` / `createElementNS` / `textContent`)
 * - Preserves `ui-ux-pro-max` Dark-Moss Glassmorphism theme & official `icons/icon128.png` brand mascot
 */
(function (root) {
  "use strict";

  const NS = (root.DuckChess = root.DuckChess || {});

  const HOST_ID = "duckchess-universal-host";
  const SVG_NS = "http://www.w3.org/2000/svg";
  const TOUCH_SLOP_PX = 7;

  const RISKY_OPENING_KEYS = {
    alien_gambit: true,
    bongcloud: true,
    dog_gambit: true
  };

  const FALLBACK_WHITE_OPENINGS = [
    { key: "", label: "Default" },
    { key: "italian", label: "Italian Game (1.e4 e5 2.Nf3 Nc6 3.Bc4)" },
    { key: "ruy_lopez", label: "Ruy Lopez (1.e4 e5 2.Nf3 Nc6 3.Bb5)" },
    { key: "queens_gambit", label: "Queen's Gambit (1.d4 d5 2.c4)" },
    { key: "london", label: "London System (1.d4 ... 2.Bf4 3.e3)" },
    { key: "english", label: "English Opening (1.c4)" },
    { key: "vienna", label: "Vienna Game (1.e4 e5 2.Nc3)" },
    { key: "scotch", label: "Scotch Game (1.e4 e5 2.Nf3 Nc6 3.d4)" },
    { key: "kings_gambit", label: "King's Gambit (1.e4 e5 2.f4)" },
    { key: "evans_gambit", label: "Evans Gambit (1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.b4)" },
    { key: "four_knights", label: "Four Knights — Tứ Mã (1.e4 e5 2.Nf3 Nc6 3.Nc3)" },
    { key: "ponziani", label: "Ponziani Opening (1.e4 e5 2.Nf3 Nc6 3.c3)" },
    { key: "alapin", label: "Sicilian Alapin (1.e4 c5 2.c3)" },
    { key: "smith_morra", label: "Smith-Morra Gambit (1.e4 c5 2.d4 cxd4 3.c3)" },
    { key: "grand_prix", label: "Grand Prix Attack (1.e4 c5 2.Nc3 ... 3.f4)" },
    { key: "catalan", label: "Catalan Opening (1.d4 Nf6 2.c4 e6 3.g3)" },
    { key: "jobava_london", label: "Jobava London (1.d4 ... 2.Nc3 3.Bf4)" },
    { key: "trompowsky", label: "Trompowsky Attack (1.d4 Nf6 2.Bg5)" },
    { key: "reti", label: "Réti Opening (1.Nf3 d5 2.c4)" },
    { key: "kia", label: "King's Indian Attack (1.Nf3 ... 2.g3 3.Bg2)" },
    { key: "nimzo_larsen", label: "Nimzo-Larsen Attack (1.b3)" },
    { key: "colle_system", label: "Colle System (1.d4 d5 2.Nf3 Nf6 3.e3)" },
    { key: "alien_gambit", label: "⚠ Alien Gambit — Bắt Buộc Thí Mã (Ng5 → Nxf7!!)", risky: true },
    { key: "bongcloud", label: "⚠ Bongcloud — Troll (1.e4 ... 2.Ke2)", risky: true },
    { key: "dog_gambit", label: "⚠ Dog Gambit — Troll (1.c3 ... 2.Na3 3.Nc2)", risky: true }
  ];

  const FALLBACK_BLACK_OPENINGS = [
    { key: "", label: "Default" },
    { key: "sicilian", label: "Sicilian Defense (1.e4 c5)" },
    { key: "french", label: "French Defense (1.e4 e6 2...d5)" },
    { key: "caro_kann", label: "Caro-Kann Defense (1.e4 c6 2...d5)" },
    { key: "kings_indian", label: "King's Indian Defense (1...Nf6 2...g6 3...Bg7)" },
    { key: "queens_gambit_declined", label: "Queen's Gambit Declined (1.d4 d5 2...e6)" },
    { key: "scandinavian", label: "Scandinavian Defense (1.e4 d5)" },
    { key: "pirc", label: "Pirc Defense (1...d6 2...Nf6 3...g6)" },
    { key: "sicilian_najdorf", label: "Sicilian Najdorf (1.e4 c5 ... 5...a6)" },
    { key: "sicilian_dragon", label: "Sicilian Dragon — Con Rồng (1.e4 c5 ... 5...g6)" },
    { key: "accelerated_dragon", label: "Accelerated Dragon — Con Rồng Nhanh" },
    { key: "petrov", label: "Petrov — Phòng thủ Nga (1.e4 e5 2.Nf3 Nf6)" },
    { key: "philidor", label: "Philidor Defense (1.e4 e5 2.Nf3 d6)" },
    { key: "stafford", label: "Stafford Gambit (1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nc6)" },
    { key: "alekhine", label: "Alekhine Defense (1.e4 Nf6)" },
    { key: "modern", label: "Modern Defense (1.e4 g6 2.d4 Bg7)" },
    { key: "slav", label: "Slav Defense (1.d4 d5 2.c4 c6)" },
    { key: "queens_gambit_accepted", label: "Queen's Gambit Accepted (1.d4 d5 2.c4 dxc4)" },
    { key: "nimzo_indian", label: "Nimzo-Indian Defense (1.d4 Nf6 2.c4 e6 3.Nc3 Bb4)" },
    { key: "grunfeld", label: "Grünfeld Defense (1.d4 Nf6 2.c4 g6 3.Nc3 d5)" },
    { key: "dutch", label: "Dutch Defense — Phòng thủ Hà Lan (1.d4 f5)" },
    { key: "budapest", label: "Budapest Gambit (1.d4 Nf6 2.c4 e5)" }
  ];

  const PIECE_KEY_MAP = {
    N: "pieceN",
    B: "pieceB",
    R: "pieceR",
    Q: "pieceQ",
    K: "pieceK"
  };

  const SPEED_ORDER = ["fast", "normal", "slow"];
  const SPEED_ICON_MAP = {
    fast: "bolt",
    normal: "gauge",
    slow: "layers"
  };

  function tr(key, lang, vars) {
    if (typeof NS.t === "function") {
      return NS.t(key, lang, vars);
    }
    return key;
  }

  function resolveEffectiveLang(langSetting) {
    if (typeof NS.resolveLang === "function") {
      return NS.resolveLang(langSetting);
    }
    return langSetting === "en" ? "en" : "vi";
  }

  function getSpeedMeta(speedKey, lang) {
    const k = speedKey === "fast" || speedKey === "slow" ? speedKey : "normal";
    const cap = k === "fast" ? "Fast" : k === "slow" ? "Slow" : "Normal";
    const label = tr("speed" + cap, lang);
    const shortDesc = tr("speed" + cap + "Hint", lang);
    const tooltip = tr("speed" + cap + "Tip", lang);
    const pillLabel =
      lang === "vi" && k === "normal" ? "Thường" : label;
    return {
      key: k,
      icon: SPEED_ICON_MAP[k] || "gauge",
      label: label,
      pillLabel: pillLabel,
      shortDesc: shortDesc,
      tooltip: tooltip,
      pillTooltip: tooltip
    };
  }

  const HUD_CSS = [
    ":host{all:initial;position:fixed;inset:0;width:0;height:0;overflow:visible;pointer-events:none;z-index:2147483644;}",
    "*,*::before,*::after{box-sizing:border-box;}",
    ".dc-safe-probe{position:fixed;top:0;left:0;width:0;height:0;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);visibility:hidden;pointer-events:none;}",
    ".dc-overlay-root{position:fixed;inset:0;pointer-events:none;overflow:visible;z-index:2147483644;}",
    ".dc-hud-wrap{--dc-bg-card:rgba(15,21,16,0.95);--dc-bg-panel:rgba(11,16,12,0.98);--dc-bg-foot:rgba(13,19,14,0.99);--dc-bg-ctrl:rgba(22,31,23,0.94);--dc-border-card:rgba(146,196,62,0.62);--dc-border-div:rgba(150,198,62,0.14);--dc-border-ctrl:rgba(148,192,82,0.26);--dc-hero:#D9FF48;--dc-moss:#A3E635;--dc-txt:#EEF5E9;--dc-txt-lbl:#B8C8AE;--dc-txt-val:#C1D3B3;--dc-txt-dim:#85997C;position:fixed;z-index:2147483646;pointer-events:auto;font-family:-apple-system,BlinkMacSystemFont,'SF Pro Text','Segoe UI',Inter,Roboto,Helvetica,Arial,sans-serif;color:var(--dc-txt);-webkit-font-smoothing:antialiased;user-select:none;-webkit-user-select:none;}",
    ".dc-hidden{display:none!important;}",
    /* Custom Slim Dark-Moss Scrollbar */
    "@supports not selector(::-webkit-scrollbar){.dc-scroll{scrollbar-width:thin;scrollbar-color:rgba(136,162,124,0.42) rgba(10,15,11,0.45);}}",
    ".dc-scroll::-webkit-scrollbar{width:5px;height:5px;}",
    ".dc-scroll::-webkit-scrollbar-button{display:none!important;width:0!important;height:0!important;}",
    ".dc-scroll::-webkit-scrollbar-track{background:rgba(10,15,11,0.48);border-radius:99px;margin:3px 0;}",
    ".dc-scroll::-webkit-scrollbar-thumb{background:rgba(136,164,122,0.42);border-radius:99px;}",
    ".dc-scroll::-webkit-scrollbar-thumb:hover{background:rgba(166,198,148,0.62);}",
    ".dc-scroll::-webkit-scrollbar-corner{background:transparent;}",
    /* Accessible Focus Ring & Reduced Motion */
    ".dc-hud-wrap button:focus-visible,.dc-hud-wrap select:focus-visible,.dc-hud-wrap input:focus-visible{outline:2px solid rgba(201,245,66,0.82);outline-offset:1.5px;}",
    "@media (prefers-reduced-motion:reduce){.dc-hud-wrap *,.dc-hud-wrap *::before,.dc-hud-wrap *::after{animation-duration:0.01ms!important;transition-duration:0.01ms!important;}}",
    /* Main Pill */
    ".dc-card{width:min(368px,calc(100vw - 16px));background:var(--dc-bg-card);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1.5px solid var(--dc-border-card);border-radius:14px;box-shadow:0 12px 30px rgba(0,0,0,0.56),0 0 0 1px rgba(217,255,72,0.06) inset;overflow:hidden;}",
    ".dc-pill{display:flex;align-items:center;gap:6px;padding:6px 7.5px;cursor:grab;touch-action:none;}",
    ".dc-pill:active{cursor:grabbing;}",
    ".dc-logo{width:29px;height:29px;flex-shrink:0;display:flex;align-items:center;justify-content:center;border-radius:8px;background:radial-gradient(circle at 50% 45%,rgba(168,218,92,0.22),rgba(24,37,27,0.94));border:1px solid rgba(168,218,84,0.42);overflow:hidden;}",
    ".dc-logo svg,.dc-logo-img{width:25px;height:25px;display:block;object-fit:contain;pointer-events:none;}",
    ".dc-mid{flex:1;min-width:0;display:flex;flex-direction:column;gap:2.5px;overflow:hidden;}",
    ".dc-row1{display:flex;align-items:center;gap:5px;min-width:0;white-space:nowrap;overflow:hidden;}",
    ".dc-eval-pill{flex-shrink:0;font-size:11px;font-weight:800;font-variant-numeric:tabular-nums;line-height:1.2;padding:1.5px 5px;border-radius:5px;background:rgba(217,255,72,0.15);color:var(--dc-hero);border:1px solid rgba(217,255,72,0.36);letter-spacing:-0.2px;}",
    ".dc-eval-pill[data-tone='neg']{background:rgba(248,113,113,0.15);color:#FCA5A5;border-color:rgba(248,113,113,0.36);}",
    ".dc-eval-pill[data-tone='mate']{background:rgba(38,194,163,0.22);color:#5EEAD4;border-color:rgba(38,194,163,0.55);}",
    ".dc-move-main{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12.3px;font-weight:800;color:#F4F9F0;letter-spacing:-0.15px;}",
    ".dc-move-main[data-cat='BOOK']{color:#FDE047;}",
    ".dc-move-main[data-cat='BRILLIANT']{color:#5EEAD4;}",
    ".dc-move-main[data-cat='BEST']{color:#D9FF48;}",
    ".dc-move-main[data-cat='PREMOVE']{color:#FCA5A5;}",
    ".dc-side-tag{flex-shrink:0;display:inline-flex;align-items:center;gap:3px;font-size:9.8px;font-weight:700;padding:1.5px 5px;border-radius:5px;background:rgba(255,255,255,0.06);color:#D5E2CD;border:1px solid rgba(255,255,255,0.11);}",
    ".dc-side-tag svg{width:10.5px;height:10.5px;flex-shrink:0;display:block;}",
    ".dc-row2-wrap{display:flex;align-items:center;gap:5px;min-width:0;overflow:hidden;}",
    /* Unified Dark-Moss-Lime Header Speed Pill */
    ".dc-speed-pill{appearance:none;-webkit-appearance:none;flex-shrink:0;display:inline-flex;align-items:center;gap:3px;padding:1.5px 6px;margin:0;border-radius:4px;font-family:inherit;font-size:9.8px;font-weight:700;line-height:1.2;cursor:pointer;border:1px solid rgba(148,184,122,0.3);background:rgba(138,176,112,0.12);color:#C4D6B6;transition:background 130ms ease,border-color 130ms ease,color 130ms ease,transform 90ms ease;}",
    ".dc-speed-pill svg{width:10.5px;height:10.5px;flex-shrink:0;display:block;}",
    ".dc-speed-pill:hover{background:rgba(150,198,62,0.22);border-color:rgba(196,238,88,0.55);color:#E5F4D6;}",
    ".dc-speed-pill:active{transform:scale(0.95);}",
    ".dc-speed-pill[data-speed='fast']{color:#CBEB78;border-color:rgba(168,218,74,0.42);background:rgba(142,196,54,0.16);}",
    ".dc-speed-pill[data-speed='normal']{color:#C2D4B4;border-color:rgba(148,182,126,0.3);background:rgba(138,172,116,0.12);}",
    ".dc-speed-pill[data-speed='slow']{color:#B8CFA0;border-color:rgba(140,178,104,0.34);background:rgba(116,154,82,0.14);}",
    ".dc-row2{flex:1;min-width:0;font-size:10.5px;font-weight:500;color:#9BB090;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.25;}",
    /* Right Action Buttons + Compact VI/EN Badge Button */
    ".dc-actions{flex-shrink:0;display:flex;align-items:center;gap:2.5px;}",
    ".dc-inline-row{display:flex;align-items:center;gap:5px;flex-shrink:0;}",
    ".dc-btn,.dc-icon-btn{appearance:none;-webkit-appearance:none;width:26px;height:26px;padding:0;margin:0;border-radius:7px;border:1px solid rgba(148,192,82,0.24);background:rgba(28,39,29,0.9);color:#DCE9D4;font-size:13px;font-weight:700;line-height:1;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;transition:background 140ms ease,border-color 140ms ease,color 140ms ease,transform 100ms ease;}",
    ".dc-btn svg{width:14px;height:14px;display:block;flex-shrink:0;}",
    ".dc-btn:hover,.dc-icon-btn:hover{background:rgba(46,64,45,0.95);border-color:rgba(196,238,88,0.52);color:#F2F8EE;}",
    ".dc-btn:active,.dc-icon-btn:active{transform:scale(0.93);}",
    ".dc-btn[data-active='true']{color:#D4F75C;border-color:rgba(198,242,76,0.56);background:rgba(64,88,36,0.46);}",
    ".dc-btn[data-muted='true']{color:#FCA5A5;border-color:rgba(248,113,113,0.42);background:rgba(68,24,24,0.52);}",
    ".dc-lang-btn{width:26px;height:26px;font-family:inherit;font-size:9.5px;font-weight:700;letter-spacing:0.35px;text-transform:uppercase;color:#D8F39C;border-color:rgba(176,222,78,0.34);background:rgba(36,52,30,0.72);}",
    ".dc-lang-btn:hover{color:#EAFFAD;border-color:rgba(217,255,72,0.65);background:rgba(54,78,38,0.88);}",
    ".dc-close-btn{appearance:none;-webkit-appearance:none;width:26px;height:26px;padding:0;margin:0;border-radius:7px;border:1px solid rgba(148,192,82,0.24);background:rgba(28,39,29,0.9);color:#DCE9D4;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;transition:background 140ms ease,border-color 140ms ease;}",
    ".dc-close-btn:hover{background:rgba(52,72,50,0.95);border-color:rgba(217,255,72,0.55);}",
    "@keyframes dc-spin{from{transform:rotate(0deg);}to{transform:rotate(360deg);}}",
    ".dc-spinning{animation:dc-spin 420ms ease;}",
    /* Collapsed 44x44 Bubble */
    ".dc-bubble-wrap{display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;touch-action:none;}",
    ".dc-bubble{width:44px;height:44px;border-radius:50%;background:rgba(15,21,16,0.96);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:2px solid rgba(201,245,66,0.85);box-shadow:0 6px 20px rgba(0,0,0,0.55),0 0 12px rgba(150,198,62,0.22);display:flex;align-items:center;justify-content:center;transition:transform 120ms ease;}",
    ".dc-bubble:active{transform:scale(0.93);}",
    ".dc-bubble svg,.dc-bubble .dc-logo-img{width:33px;height:33px;display:block;object-fit:contain;pointer-events:none;}",
    ".dc-bubble-badge{max-width:66px;padding:1.5px 6px;border-radius:8px;background:rgba(15,21,16,0.96);border:1px solid rgba(150,198,62,0.65);color:#D9FF48;font-size:10.5px;font-weight:800;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;box-shadow:0 3px 8px rgba(0,0,0,0.48);}",
    /* Quick Settings Panel */
    ".dc-panel{border-top:1px solid rgba(150,198,62,0.24);display:flex;flex-direction:column;max-height:min(84vh,550px);overflow:hidden;background:var(--dc-bg-panel);}",
    ".dc-panel-body{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;touch-action:pan-y;padding:8px 10px 7px;display:flex;flex-direction:column;gap:0;}",
    ".dc-group{display:flex;flex-direction:column;gap:6px;padding-bottom:8px;margin-bottom:8px;border-bottom:1px solid var(--dc-border-div);}",
    ".dc-group:last-child{padding-bottom:2px;margin-bottom:0;border-bottom:none;}",
    ".dc-group-hdr{font-size:9.5px;font-weight:700;letter-spacing:0.45px;text-transform:uppercase;color:#93AA86;line-height:1.2;}",
    ".dc-sec{display:flex;flex-direction:column;gap:3.5px;}",
    ".dc-lbl-row{display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:11px;color:var(--dc-txt-lbl);font-weight:600;line-height:1.25;}",
    ".dc-val-highlight{color:var(--dc-txt-val);font-weight:600;font-size:10.6px;font-variant-numeric:tabular-nums;padding:1px 5.5px;border-radius:4px;background:rgba(148,192,82,0.08);border:1px solid rgba(148,192,82,0.14);}",
    ".dc-pay-panel .dc-val-highlight{color:#E4F784;font-weight:700;font-size:11.2px;background:rgba(163,230,53,0.12);border-color:rgba(163,230,53,0.25);}",
    /* Custom Range Slider */
    ".dc-range{-webkit-appearance:none;appearance:none;width:100%;height:16px;margin:0;background:transparent;cursor:pointer;}",
    ".dc-range::-webkit-slider-runnable-track{height:5px;border-radius:99px;background:rgba(32,44,34,0.96);border:1px solid rgba(148,192,82,0.22);}",
    ".dc-range::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:13px;height:13px;margin-top:-5px;border-radius:50%;background:#C4F042;border:2px solid #101711;box-shadow:0 1px 4px rgba(0,0,0,0.55);transition:transform 110ms ease,background 110ms ease;}",
    ".dc-range::-webkit-slider-thumb:hover{transform:scale(1.12);background:#D9FF48;}",
    ".dc-range::-moz-range-track{height:5px;border-radius:99px;background:rgba(32,44,34,0.96);border:1px solid rgba(148,192,82,0.22);}",
    ".dc-range::-moz-range-thumb{width:13px;height:13px;border-radius:50%;background:#C4F042;border:2px solid #101711;box-shadow:0 1px 4px rgba(0,0,0,0.55);}",
    /* Segmented Switch */
    ".dc-seg{display:grid;grid-template-columns:1fr 1fr;gap:3px;padding:2.5px;border-radius:8px;background:rgba(20,28,21,0.96);border:1px solid var(--dc-border-ctrl);}",
    ".dc-seg-3{display:grid;grid-template-columns:repeat(3,1fr);gap:3px;padding:2.5px;border-radius:8px;background:rgba(20,28,21,0.96);border:1px solid var(--dc-border-ctrl);}",
    ".dc-seg-btn{appearance:none;-webkit-appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:4px;border:1px solid transparent;border-radius:6px;padding:4.5px 4px;font-family:inherit;font-size:10.8px;font-weight:600;color:#9BB091;background:transparent;cursor:pointer;white-space:nowrap;transition:background 130ms ease,color 130ms ease,border-color 130ms ease;}",
    ".dc-seg-btn svg{width:11.5px;height:11.5px;flex-shrink:0;display:block;opacity:0.82;}",
    ".dc-seg-btn:hover{color:#EBF4E5;background:rgba(255,255,255,0.04);}",
    ".dc-seg-btn[data-selected='true']{background:rgba(136,188,48,0.2);color:#E5F7B4;font-weight:700;box-shadow:0 1px 3px rgba(0,0,0,0.32);border-color:rgba(190,236,78,0.42);}",
    ".dc-seg-btn[data-selected='true'] svg{opacity:1;color:#CCF458;}",
    ".dc-float-tip{position:fixed;z-index:2147483647;pointer-events:none;max-width:258px;padding:5.5px 9px;border-radius:8px;background:#0C130D;border:1px solid rgba(182,228,72,0.58);box-shadow:0 10px 24px rgba(0,0,0,0.68);color:#EFF7E9;font-size:10.8px;font-weight:600;line-height:1.35;text-align:center;opacity:0;transform:translateY(3px);transition:opacity 110ms ease,transform 110ms ease;}",
    ".dc-float-tip[data-show='true']{opacity:1;transform:translateY(0);}",
    /* Opening Selector + Quick Search */
    ".dc-search{width:100%;padding:5px 8.5px;border-radius:7px;border:1px solid var(--dc-border-ctrl);background:rgba(20,28,21,0.96);color:#EFF6EA;font-family:inherit;font-size:11.5px;outline:none;user-select:text;-webkit-user-select:text;transition:border-color 130ms ease,box-shadow 130ms ease;}",
    ".dc-search::placeholder{color:#788B70;}",
    ".dc-search:focus{border-color:rgba(196,240,76,0.75);box-shadow:0 0 0 2px rgba(196,240,76,0.14);}",
    "@media (max-width:768px){.dc-search{font-size:16px;padding:5px 8.5px;}}",
    ".dc-open-row{display:flex;align-items:center;gap:6px;}",
    ".dc-open-tag{width:62px;flex-shrink:0;display:inline-flex;align-items:center;gap:5.5px;font-size:10.8px;font-weight:600;color:#C8D7BF;}",
    ".dc-open-tag[data-side='white']{color:#F2F8EE;}",
    ".dc-open-tag[data-side='black']{color:#BDCCB3;}",
    ".dc-piece-icon{width:17px;height:17px;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;border-radius:4.5px;}",
    ".dc-piece-icon[data-side='white']{background:rgba(255,255,255,0.1);border:1px solid rgba(242,249,238,0.34);}",
    ".dc-piece-icon[data-side='black']{background:rgba(7,10,8,0.92);border:1px solid rgba(196,214,186,0.3);}",
    ".dc-piece-icon svg{width:13px;height:13px;display:block;}",
    ".dc-select{flex:1;min-width:0;padding:4.5px 6.5px;border-radius:7px;border:1px solid var(--dc-border-ctrl);background:var(--dc-bg-ctrl);color:#ECF4E6;font-family:inherit;font-size:11.2px;font-weight:600;outline:none;cursor:pointer;transition:border-color 130ms ease;}",
    ".dc-select:hover{border-color:rgba(176,220,84,0.45);}",
    ".dc-select:focus{border-color:rgba(196,240,76,0.78);}",
    "@media (max-width:768px){.dc-select{font-size:14px;}}",
    ".dc-filter-results{display:flex;flex-direction:column;gap:3px;max-height:118px;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:4px;border-radius:8px;background:rgba(16,23,17,0.98);border:1px solid rgba(150,198,62,0.3);}",
    ".dc-redeem-box{margin-top:8px;padding-top:8px;border-top:1px solid rgba(150,198,62,0.2);display:flex;flex-direction:column;gap:5px;}",
    ".dc-redeem-lbl{font-size:10.5px;font-weight:700;color:#B8D0A8;}",
    ".dc-redeem-row{display:flex;align-items:center;gap:6px;}",
    ".dc-redeem-input{flex:1;min-width:0;padding:5.5px 8px;border-radius:7px;border:1px solid var(--dc-border-ctrl);background:rgba(18,26,19,0.96);color:#F0F7EB;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;outline:none;user-select:text;-webkit-user-select:text;}",
    ".dc-redeem-input:focus{border-color:rgba(196,240,76,0.75);}",
    ".dc-redeem-btn{appearance:none;-webkit-appearance:none;flex-shrink:0;padding:6px 10px;border-radius:7px;border:1px solid rgba(182,232,74,0.55);background:rgba(136,192,48,0.24);color:#EAFFAD;font-family:inherit;font-size:11px;font-weight:700;cursor:pointer;}",
    ".dc-redeem-btn:disabled{opacity:0.55;cursor:default;}",
    ".dc-redeem-msg{font-size:10.5px;font-weight:600;color:#FCA5A5;line-height:1.3;}",
    ".dc-redeem-msg[data-ok='true']{color:#86EFAC;}",
    ".dc-filter-item{appearance:none;-webkit-appearance:none;text-align:left;width:100%;padding:4.5px 7px;border-radius:6px;border:1px solid transparent;background:rgba(28,39,29,0.68);color:#E5EFE0;font-family:inherit;font-size:10.8px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:5.5px;}",
    ".dc-filter-item:hover,.dc-filter-item[data-picked='true']{background:rgba(132,184,48,0.22);border-color:rgba(196,240,76,0.45);color:#E6F7B8;}",
    ".dc-filter-empty{font-size:10.8px;color:#8EA184;padding:4px 6px;text-align:center;}",
    ".dc-warn{padding:5.5px 8px;border-radius:7px;background:rgba(245,158,11,0.14);border:1px solid rgba(251,191,36,0.58);color:#FDE68A;font-size:10.5px;font-weight:600;line-height:1.35;}",
    /* Display Toggle Chips */
    ".dc-toggles{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;}",
    ".dc-chip{appearance:none;-webkit-appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:4.5px;padding:5px 4px;border-radius:7px;border:1px solid rgba(132,156,120,0.2);background:rgba(17,24,18,0.82);color:#829579;font-family:inherit;font-size:10.3px;font-weight:600;cursor:pointer;white-space:nowrap;overflow:hidden;transition:background 130ms ease,border-color 130ms ease,color 130ms ease;}",
    ".dc-chip:hover{border-color:rgba(166,208,82,0.38);color:#C4D5B8;}",
    ".dc-chip-dot{width:6.5px;height:6.5px;border-radius:50%;flex-shrink:0;background:transparent;border:1.5px solid rgba(132,152,122,0.52);transition:background 130ms ease,border-color 130ms ease,box-shadow 130ms ease;}",
    ".dc-chip-lbl{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}",
    ".dc-chip[data-on='true']{background:rgba(132,184,48,0.17);border-color:rgba(182,228,72,0.46);color:#ECF5E6;font-weight:700;}",
    ".dc-chip[data-on='true'] .dc-chip-dot{background:#C8F542;border-color:#E5FF8A;box-shadow:0 0 6px rgba(200,245,66,0.7);}",
    /* Sticky Account & Shortcuts Footer */
    ".dc-panel-foot{flex-shrink:0;display:flex;flex-direction:column;gap:5px;padding:6.5px 10px 6.5px;background:var(--dc-bg-foot);border-top:1px solid var(--dc-border-div);}",
    ".dc-shortcuts{font-size:9.6px;color:var(--dc-txt-dim);text-align:center;letter-spacing:0.08px;line-height:1.25;}",
    /* Auth Guest Card & Quota Exhausted Strip */
    ".dc-auth-card{display:flex;flex-direction:column;gap:6px;padding:8px 10px;border-top:1px solid rgba(150,198,62,0.22);background:rgba(12,18,13,0.96);}",
    ".dc-auth-title{font-size:11.5px;font-weight:700;color:#ECF6E5;line-height:1.25;}",
    ".dc-auth-desc{font-size:10.3px;color:#9AB08F;line-height:1.32;}",
    ".dc-auth-actions{display:flex;flex-direction:column;gap:5px;}",
    ".dc-auth-link{appearance:none;-webkit-appearance:none;border:none;background:transparent;color:#A5BD98;font-family:inherit;font-size:10.2px;font-weight:600;text-align:center;padding:2px 4px;cursor:pointer;text-decoration:underline;text-underline-offset:2px;}",
    ".dc-auth-link:hover{color:#D9FF48;}",
    ".dc-quota-bar{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:5.5px 9px;border-top:1px solid rgba(150,198,62,0.2);background:rgba(12,18,13,0.94);font-size:11px;}",
    ".dc-quota-left{display:flex;align-items:center;gap:5px;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-weight:700;color:#D6E5CC;}",
    ".dc-quota-left[data-vip='true']{color:#FDE047;}",
    ".dc-quota-left[data-low='true']{color:#FBBF24;}",
    ".dc-quota-left[data-empty='true']{color:#FCA5A5;}",
    ".dc-cta-btn{appearance:none;-webkit-appearance:none;border:1px solid rgba(217,255,72,0.65);border-radius:8px;padding:5.5px 10px;background:linear-gradient(180deg,#D9FF48 0%,#B7E62E 100%);color:#10180D;font-family:inherit;font-size:11.2px;font-weight:800;cursor:pointer;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:transform 100ms ease,filter 130ms ease;}",
    ".dc-cta-btn:hover{filter:brightness(1.06);}",
    ".dc-cta-btn:active{transform:scale(0.97);}",
    ".dc-cta-btn.gold{background:linear-gradient(180deg,#FDE047 0%,#F59E0B 100%);border-color:rgba(253,224,71,0.82);color:#1C1304;}",
    ".dc-cta-btn.full{width:100%;padding:7px 12px;font-size:11.8px;}",
    ".dc-ghost-btn{appearance:none;-webkit-appearance:none;border:1px solid rgba(148,192,82,0.3);border-radius:6px;padding:4px 8px;background:rgba(25,35,26,0.92);color:#C9D7C0;font-family:inherit;font-size:10.5px;font-weight:600;cursor:pointer;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;transition:border-color 130ms ease,color 130ms ease,background 130ms ease;}",
    ".dc-ghost-btn:hover{border-color:rgba(196,240,76,0.58);color:#EFF6EA;background:rgba(36,50,37,0.95);}",
    ".dc-paste-row{display:flex;align-items:center;gap:5px;padding:5px 9px 7px;background:rgba(12,18,13,0.95);border-top:1px dashed rgba(150,198,62,0.2);}",
    ".dc-paste-inp{flex:1;min-width:0;padding:5px 8px;border-radius:7px;border:1px solid rgba(150,198,62,0.4);background:#151F16;color:#F1F7EC;font-family:inherit;font-size:11.5px;outline:none;user-select:text;-webkit-user-select:text;}",
    "@media (max-width:768px){.dc-paste-inp{font-size:16px;}}",
    /* Dual-Payment VIP Card (Apple Pay / Card $3.99 + VietQR 20.000đ) */
    ".dc-pay-panel{border-top:1px solid rgba(250,204,21,0.35);padding:10px 11px;display:flex;flex-direction:column;gap:8px;background:linear-gradient(180deg,rgba(20,27,18,0.98) 0%,rgba(12,17,13,0.99) 100%);max-height:min(78vh,480px);overflow-y:auto;-webkit-overflow-scrolling:touch;}",
    ".dc-pay-hdr{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;}",
    ".dc-pay-title{font-size:12.5px;font-weight:800;color:#FDE047;line-height:1.3;}",
    ".dc-pay-sub{font-size:10.6px;color:#B9C9AF;margin-top:2px;line-height:1.35;}",
    ".dc-pay-tabs{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:3px;border-radius:9px;background:rgba(14,20,15,0.96);border:1px solid rgba(156,204,72,0.28);}",
    ".dc-pay-tab{appearance:none;-webkit-appearance:none;border:1px solid transparent;border-radius:6.5px;padding:5.5px 5px;font-family:inherit;font-size:10.5px;font-weight:700;color:#98AD8E;background:transparent;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:background 130ms ease,color 130ms ease,border-color 130ms ease;}",
    ".dc-pay-tab:hover{color:#E8F3E0;background:rgba(255,255,255,0.04);}",
    ".dc-pay-tab[data-selected='true']{background:linear-gradient(180deg,rgba(148,204,48,0.26) 0%,rgba(94,142,32,0.22) 100%);color:#EAFFAD;border-color:rgba(202,248,78,0.52);box-shadow:0 1px 4px rgba(0,0,0,0.34);}",
    /* International Polar / Apple Pay Card */
    ".dc-intl-card{display:flex;flex-direction:column;gap:8px;padding:10px;border-radius:11px;background:linear-gradient(180deg,rgba(23,36,26,0.92) 0%,rgba(15,24,17,0.95) 100%);border:1px solid rgba(163,230,53,0.32);}",
    ".dc-intl-badges{display:inline-flex;align-items:center;align-self:flex-start;gap:5px;padding:3px 8px;border-radius:99px;background:rgba(217,255,72,0.11);border:1px solid rgba(217,255,72,0.32);color:#E2FA96;font-size:10px;font-weight:700;letter-spacing:0.1px;}",
    ".dc-intl-badges svg{width:12px;height:12px;flex-shrink:0;display:block;}",
    ".dc-intl-price{font-size:13px;font-weight:800;color:#F8FCEB;letter-spacing:-0.15px;line-height:1.25;}",
    ".dc-intl-perks{font-size:10.5px;color:#B8CCB0;line-height:1.4;}",
    /* VietQR Pane */
    ".dc-vn-pane{display:flex;flex-direction:column;gap:8px;}",
    ".dc-qr-wrap{display:flex;flex-direction:column;align-items:center;gap:7px;padding:9px;border-radius:11px;background:rgba(26,36,27,0.85);border:1px solid rgba(150,198,62,0.28);}",
    ".dc-qr-img{width:174px;height:auto;min-height:174px;border-radius:9px;background:#FFFFFF;padding:5px;display:block;object-fit:contain;}",
    ".dc-qr-svg-box{width:176px;height:176px;border-radius:10px;background:#FFFFFF;padding:8px;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 10px rgba(0,0,0,0.32);}",
    ".dc-qr-svg-box svg{width:100%;height:100%;display:block;shape-rendering:crispEdges;}",
    ".dc-tx-grid{width:100%;display:flex;flex-direction:column;gap:4px;font-size:11px;color:#D6E5CC;}",
    ".dc-tx-line{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:4px 7px;border-radius:7px;background:rgba(15,22,16,0.85);border:1px solid rgba(150,198,62,0.18);}",
    ".dc-tx-code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;font-weight:800;color:#D9FF48;letter-spacing:0.3px;}",
    ".dc-poll-row{display:flex;align-items:center;justify-content:center;gap:6px;font-size:10.4px;color:#86EFAC;font-weight:600;text-align:center;line-height:1.3;}",
    "@keyframes dc-pulse{0%,100%{opacity:1;transform:scale(1);}50%{opacity:0.35;transform:scale(0.82);}}",
    ".dc-dot-live{width:7px;height:7px;border-radius:50%;background:#4ADE80;animation:dc-pulse 1.3s infinite ease-in-out;flex-shrink:0;}",
    ".dc-pay-actions{display:grid;grid-template-columns:1fr auto;gap:6px;}",
    ".dc-acct-box{padding:5.5px 8px;border-radius:8px;background:rgba(21,30,22,0.94);border:1px solid rgba(148,192,82,0.22);display:flex;align-items:center;justify-content:space-between;gap:8px;}",
    ".dc-acct-meta{min-width:0;display:flex;flex-direction:column;gap:1px;}",
    ".dc-acct-name{font-size:11.2px;font-weight:700;color:#EEF5E9;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}",
    ".dc-acct-sub{font-size:9.8px;color:#93A788;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}",
    ".dc-err-strip{padding:5px 9px;background:rgba(127,29,29,0.55);border-top:1px solid rgba(248,113,113,0.4);color:#FECACA;font-size:10.6px;display:flex;align-items:center;justify-content:space-between;gap:6px;}"
  ].join("\n");

  function clamp(val, min, max) {
    return val < min ? min : val > max ? max : val;
  }

  function stripDiacritics(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\u0111/g, "d")
      .replace(/\u0110/g, "D")
      .toLowerCase();
  }

  function createEl(doc, tag, className, text) {
    const el = doc.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined && text !== null) el.textContent = String(text);
    return el;
  }

  function createSvgEl(doc, tag, attrs) {
    const el = doc.createElementNS(SVG_NS, tag);
    if (attrs) {
      const keys = Object.keys(attrs);
      for (let i = 0; i < keys.length; i++) {
        el.setAttribute(keys[i], String(attrs[keys[i]]));
      }
    }
    return el;
  }

  function resolveBrandLogoUrl() {
    try {
      if (
        typeof chrome !== "undefined" &&
        chrome &&
        chrome.runtime &&
        typeof chrome.runtime.getURL === "function"
      ) {
        const u = String(chrome.runtime.getURL("icons/icon128.png") || "");
        if (u.indexOf("chrome-extension://") === 0 || u.indexOf("moz-extension://") === 0) {
          return u;
        }
      }
    } catch (_) {}
    try {
      if (
        typeof browser !== "undefined" &&
        browser &&
        browser.runtime &&
        typeof browser.runtime.getURL === "function"
      ) {
        const u = String(browser.runtime.getURL("icons/icon128.png") || "");
        if (u.indexOf("chrome-extension://") === 0 || u.indexOf("moz-extension://") === 0) {
          return u;
        }
      }
    } catch (_) {}
    return "";
  }

  /**
   * Build official DuckChess Brand Mascot:
   * - Inline pure-DOM Emerald Mallard Chess-Pedestal vector SVG on Userscripts / iOS Safari (100% immune to Chess.com CSP `img-src 'self'` & COEP)
   * - `icons/icon128.png` in Chrome/Edge/Firefox MV3 extensions, with automatic `onerror` SVG swap.
   */
  function buildBrandLogoSvg(doc) {
    const svg = createSvgEl(doc, "svg", {
      viewBox: "0 0 64 64",
      fill: "none"
    });
    svg.appendChild(
      createSvgEl(doc, "path", {
        d: "M31 12 L29 6 L34 9.5 L37 4.5 L40 9.5 L44.5 6.5 L42.5 12 Z",
        fill: "#F5A623"
      })
    );
    svg.appendChild(
      createSvgEl(doc, "path", {
        d: "M18 59 H48 C48 56 46 54.5 43.5 54.5 H22.5 C20 54.5 18 56 18 59 Z",
        fill: "#2C7A4B",
        stroke: "#102824",
        "stroke-width": "2"
      })
    );
    svg.appendChild(
      createSvgEl(doc, "path", {
        d: "M23.5 54.5 L26 48.5 H40 L42.5 54.5 Z",
        fill: "#F59B23",
        stroke: "#102824",
        "stroke-width": "2"
      })
    );
    svg.appendChild(
      createSvgEl(doc, "rect", {
        x: "22.5",
        y: "44.5",
        width: "21",
        height: "4.2",
        rx: "2.1",
        fill: "#2C7A4B",
        stroke: "#102824",
        "stroke-width": "2"
      })
    );
    svg.appendChild(
      createSvgEl(doc, "path", {
        d: "M15 36 C16 42.5 22 45 33 45 H41 C46.5 43 48.5 37.5 47 32 C45.8 28.5 43.2 26.5 41.8 25 H34.5 L24 34 Z",
        fill: "#F59B23",
        stroke: "#102824",
        "stroke-width": "2",
        "stroke-linejoin": "round"
      })
    );
    svg.appendChild(
      createSvgEl(doc, "path", {
        d: "M34.5 25 C31.5 21.5 31.5 16 35 13.5 C38.5 11.2 43.2 12.8 45 16.5 L45.8 18.2 L44.2 22.2 C42 22.4 41.2 23.6 41.8 25 Z",
        fill: "#2C7A4B",
        stroke: "#102824",
        "stroke-width": "2",
        "stroke-linejoin": "round"
      })
    );
    svg.appendChild(
      createSvgEl(doc, "rect", {
        x: "34.5",
        y: "24.2",
        width: "7.6",
        height: "2.1",
        fill: "#F8FAF7"
      })
    );
    svg.appendChild(
      createSvgEl(doc, "path", {
        d: "M45.2 17 C48.2 19 52.5 19.8 53 21.2 C53 22.6 49.5 23.2 44.2 22.2 Z",
        fill: "#F8B12C",
        stroke: "#102824",
        "stroke-width": "1.8",
        "stroke-linejoin": "round"
      })
    );
    svg.appendChild(
      createSvgEl(doc, "circle", { cx: "40.5", cy: "16.8", r: "1.4", fill: "#102824" })
    );
    svg.appendChild(
      createSvgEl(doc, "path", {
        d: "M12.5 14 C11.5 21 14 27 18 30.5 C14.5 29.5 13 28 13 28 C14.5 34 18.5 38 24 40 C19 41 15 39.5 13 37 C15 41.5 22 43 29 41.5 C36 40 39.5 34.5 36.5 29 C33.5 24 22 23 12.5 14 Z",
        fill: "#2C7A4B",
        stroke: "#102824",
        "stroke-width": "2",
        "stroke-linejoin": "round"
      })
    );
    svg.appendChild(
      createSvgEl(doc, "path", {
        d: "M26 28 L28.5 30.5 L26 33 L23.5 30.5 Z M31 28 L33.5 30.5 L31 33 L28.5 30.5 Z M26 33 L28.5 35.5 L26 38 L23.5 35.5 Z M31 33 L33.5 35.5 L31 38 L28.5 35.5 Z",
        fill: "#102824"
      })
    );
    return svg;
  }

  function buildBrandLogoNode(doc) {
    const logoUrl = resolveBrandLogoUrl();
    if (logoUrl) {
      const img = createEl(doc, "img", "dc-logo-img");
      img.src = logoUrl;
      img.alt = "duckchess";
      img.draggable = false;
      img.addEventListener("error", function () {
        if (img.parentNode) {
          img.parentNode.replaceChild(buildBrandLogoSvg(doc), img);
        }
      }, { once: true });
      return img;
    }
    return buildBrandLogoSvg(doc);
  }

  /**
   * Build crisp Lucide-style inline Vector SVG UI icons (100% createElementNS).
   */
  function buildUiIconSvg(doc, name) {
    const svg = createSvgEl(doc, "svg", {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "2",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true"
    });

    if (name === "eye") {
      svg.appendChild(
        createSvgEl(doc, "path", {
          d: "M2.06 12.35a1 1 0 0 1 0-.7C3.78 7.5 7.56 5 12 5s8.22 2.5 9.94 6.65a1 1 0 0 1 0 .7C20.22 16.5 16.44 19 12 19s-8.22-2.5-9.94-6.65Z"
        })
      );
      svg.appendChild(createSvgEl(doc, "circle", { cx: "12", cy: "12", r: "3" }));
    } else if (name === "eye-off") {
      svg.appendChild(
        createSvgEl(doc, "path", {
          d: "M10.73 5.08A10.43 10.43 0 0 1 12 5c4.44 0 8.22 2.5 9.94 6.65a1 1 0 0 1 0 .7 10.7 10.7 0 0 1-4.12 4.92"
        })
      );
      svg.appendChild(
        createSvgEl(doc, "path", {
          d: "M6.61 6.61A10.8 10.8 0 0 0 2.06 11.65a1 1 0 0 0 0 .7C3.78 16.5 7.56 19 12 19a10.4 10.4 0 0 0 5.39-1.47"
        })
      );
      svg.appendChild(createSvgEl(doc, "line", { x1: "2", y1: "2", x2: "22", y2: "22" }));
    } else if (name === "sync") {
      svg.appendChild(createSvgEl(doc, "path", { d: "M21 12a9 9 0 1 1-2.64-6.36L21 8" }));
      svg.appendChild(createSvgEl(doc, "polyline", { points: "21 3 21 8 16 8" }));
    } else if (name === "settings") {
      svg.appendChild(createSvgEl(doc, "circle", { cx: "12", cy: "12", r: "3" }));
      svg.appendChild(
        createSvgEl(doc, "path", {
          d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"
        })
      );
    } else if (name === "minus") {
      svg.appendChild(createSvgEl(doc, "line", { x1: "5", y1: "12", x2: "19", y2: "12" }));
    } else if (name === "close") {
      svg.appendChild(createSvgEl(doc, "line", { x1: "18", y1: "6", x2: "6", y2: "18" }));
      svg.appendChild(createSvgEl(doc, "line", { x1: "6", y1: "6", x2: "18", y2: "18" }));
    } else if (name === "bolt") {
      svg.appendChild(
        createSvgEl(doc, "polygon", {
          points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2",
          fill: "currentColor",
          "stroke-width": "1.4"
        })
      );
    } else if (name === "gauge") {
      svg.appendChild(createSvgEl(doc, "path", { d: "M12 14l3.5-3.5" }));
      svg.appendChild(createSvgEl(doc, "path", { d: "M3.34 19a10 10 0 1 1 17.32 0" }));
    } else if (name === "layers") {
      svg.appendChild(createSvgEl(doc, "polygon", { points: "12 2 2 7 12 12 22 7 12 2" }));
      svg.appendChild(createSvgEl(doc, "polyline", { points: "2 12 12 17 22 12" }));
      svg.appendChild(createSvgEl(doc, "polyline", { points: "2 17 12 22 22 17" }));
    } else if (name === "card") {
      svg.appendChild(createSvgEl(doc, "rect", { x: "2", y: "5", width: "20", height: "14", rx: "2.5" }));
      svg.appendChild(createSvgEl(doc, "line", { x1: "2", y1: "10", x2: "22", y2: "10" }));
    }
    return svg;
  }

  /**
   * Build distinct White (bright ivory) vs Black (deep obsidian with light rim) chess pawn SVG.
   */
  function buildChessPawnSvg(doc, side) {
    const isBlack = side === "black";
    const svg = createSvgEl(doc, "svg", {
      viewBox: "0 0 24 24",
      fill: "none",
      "aria-hidden": "true"
    });
    svg.appendChild(
      createSvgEl(doc, "path", {
        d: "M12 3.3a3.5 3.5 0 0 0-2.25 6.18c-.95.82-1.55 1.92-1.65 3.22h7.8c-.1-1.3-.7-2.4-1.65-3.22A3.5 3.5 0 0 0 12 3.3ZM8.2 15.2c-.82 1.4-2.1 2.7-2.8 3.6v1.7h13.2v-1.7c-.7-.9-1.98-2.2-2.8-3.6H8.2Z",
        fill: isBlack ? "#0D120E" : "#FFFFFF",
        stroke: isBlack ? "#E4F0DC" : "#162017",
        "stroke-width": isBlack ? "1.85" : "1.25",
        "stroke-linejoin": "round"
      })
    );
    return svg;
  }

  function setButtonIcon(doc, btn, iconName) {
    while (btn.firstChild) btn.removeChild(btn.firstChild);
    btn.appendChild(buildUiIconSvg(doc, iconName));
  }

  function setIconLabelContent(doc, el, iconName, text) {
    while (el.firstChild) el.removeChild(el.firstChild);
    el.appendChild(buildUiIconSvg(doc, iconName));
    el.appendChild(createEl(doc, "span", null, text));
  }

  function buildToggleChip(doc, labelText) {
    const btn = createEl(doc, "button", "dc-chip");
    btn.type = "button";
    btn.setAttribute("role", "switch");
    btn.setAttribute("aria-checked", "true");
    const dot = createEl(doc, "span", "dc-chip-dot");
    dot.setAttribute("aria-hidden", "true");
    const lbl = createEl(doc, "span", "dc-chip-lbl", labelText);
    btn.appendChild(dot);
    btn.appendChild(lbl);
    return { btn: btn, lbl: lbl };
  }

  function buildOpeningSideTag(doc, side, labelText) {
    const wrap = createEl(doc, "span", "dc-open-tag");
    wrap.setAttribute("data-side", side);
    const badge = createEl(doc, "span", "dc-piece-icon");
    badge.setAttribute("data-side", side);
    badge.appendChild(buildChessPawnSvg(doc, side));
    const txt = createEl(doc, "span", null, labelText);
    wrap.appendChild(badge);
    wrap.appendChild(txt);
    return { wrap: wrap, txt: txt };
  }

  function isRiskyOpeningKey(key, entry) {
    if (!key) return false;
    const k = String(key).toLowerCase();
    if (RISKY_OPENING_KEYS[k]) return true;
    if (
      NS.OpeningBook &&
      NS.OpeningBook.WARNING_OPENING_KEYS &&
      ((Array.isArray(NS.OpeningBook.WARNING_OPENING_KEYS) &&
        NS.OpeningBook.WARNING_OPENING_KEYS.indexOf(k) !== -1) ||
        (typeof NS.OpeningBook.WARNING_OPENING_KEYS.has === "function" &&
          NS.OpeningBook.WARNING_OPENING_KEYS.has(k)))
    ) {
      return true;
    }
    if (entry && (entry.risky || entry.warning || entry.isTrap)) return true;
    return /alien|bongcloud|dog_gambit/i.test(k);
  }

  function localizeOpeningLabel(key, rawLabel, lang) {
    if (!key) {
      return tr("openingAutoDefault", lang);
    }
    let s = String(rawLabel || key);
    if (lang !== "vi") {
      s = s
        .replace(" — Bắt Buộc Thí Mã", " — Mandatory Sacrifice")
        .replace(" — Thí Mã", " — Knight Sacrifice")
        .replace(" — Tứ Mã", "")
        .replace(" — Con Rồng Nhanh", "")
        .replace(" — Con Rồng", "")
        .replace("Petrov — Phòng thủ Nga", "Petrov Defense")
        .replace(" — Phòng thủ Hà Lan", "");
    }
    return s;
  }

  /**
   * Normalize `DuckChess.OpeningBook.WHITE_OPENINGS` / `BLACK_OPENINGS` with bilingual labels.
   */
  function getNormalizedOpenings(side, lang) {
    const book = NS.OpeningBook;
    const raw =
      side === "black"
        ? book && (book.BLACK_OPENINGS || book.blackOpenings)
        : book && (book.WHITE_OPENINGS || book.whiteOpenings);

    const list = [];
    if (Array.isArray(raw) && raw.length > 0) {
      for (let i = 0; i < raw.length; i++) {
        const item = raw[i];
        if (!item) continue;
        const key = item.key !== undefined ? String(item.key) : String(item.id || "");
        const rawLbl = String(item.label || item.name || item.title || key || "");
        list.push({
          key: key,
          label: localizeOpeningLabel(key, rawLbl, lang),
          risky: isRiskyOpeningKey(key, item)
        });
      }
    } else if (raw && typeof raw === "object") {
      const keys = Object.keys(raw);
      if (keys.length > 0) {
        if (raw[""] === undefined) {
          list.push({ key: "", label: tr("openingAutoDefault", lang), risky: false });
        }
        for (let i = 0; i < keys.length; i++) {
          const k = keys[i];
          const val = raw[k];
          const rawLbl =
            typeof val === "string"
              ? val
              : String((val && (val.label || val.name || val.title)) || k);
          list.push({
            key: k,
            label: localizeOpeningLabel(k, rawLbl, lang),
            risky: isRiskyOpeningKey(k, val)
          });
        }
      }
    }

    if (list.length === 0) {
      const fb = side === "black" ? FALLBACK_BLACK_OPENINGS : FALLBACK_WHITE_OPENINGS;
      return fb.map(function (it) {
        return {
          key: it.key,
          label: localizeOpeningLabel(it.key, it.label, lang),
          risky: Boolean(it.risky)
        };
      });
    }

    if (!list.some(function (x) { return x.key === ""; })) {
      list.unshift({ key: "", label: tr("openingAutoDefault", lang), risky: false });
    }
    return list;
  }

  function isValidVietQrImageUrl(rawUrl) {
    if (!rawUrl || typeof rawUrl !== "string") return false;
    try {
      const u = new URL(rawUrl);
      return (
        u.origin === "https://img.vietqr.io" &&
        u.protocol === "https:" &&
        u.hostname === "img.vietqr.io" &&
        !u.port &&
        !u.username &&
        !u.password &&
        !u.hash &&
        u.pathname.indexOf("/image/") === 0
      );
    } catch (_) {
      return false;
    }
  }

  // =========================================================================
  // CSP/COEP-Immune Pure-SVG EMVCo VietQR Generator (NAPAS 247 + ISO 18004)
  // =========================================================================
  const VIETQR_BANK_BINS = {
    MB: "970422", MBBANK: "970422",
    VCB: "970436", VIETCOMBANK: "970436",
    TCB: "970407", TECHCOMBANK: "970407",
    ACB: "970416",
    BIDV: "970418",
    ICB: "970415", CTG: "970415", VIETINBANK: "970415",
    VPB: "970432", VPBANK: "970432",
    TPB: "970423", TPBANK: "970423",
    STB: "970403", SACOMBANK: "970403",
    VBA: "970405", AGRIBANK: "970405",
    OCB: "970448", MSB: "970426", SHB: "970443", VIB: "970441", HDB: "970437"
  };

  function emvTlv(id, val) {
    const s = String(val || "");
    const len = s.length < 10 ? "0" + s.length : String(s.length);
    return id + len + s;
  }

  function emvCrc16Ccitt(str) {
    let crc = 0xffff;
    for (let i = 0; i < str.length; i++) {
      crc ^= (str.charCodeAt(i) & 0xff) << 8;
      for (let b = 0; b < 8; b++) {
        crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
      }
    }
    return crc.toString(16).toUpperCase().padStart(4, "0");
  }

  function buildVietQrEmvPayload(pay) {
    if (!pay || typeof pay !== "object") return "";
    if (typeof pay.qrPayload === "string" && pay.qrPayload.indexOf("000201") === 0) {
      return pay.qrPayload;
    }
    const upperBank = String(pay.bankId || "").trim().toUpperCase();
    const bin = /^\d{6}$/.test(upperBank) ? upperBank : (VIETQR_BANK_BINS[upperBank] || "");
    const acc = String(pay.accountNo || "").trim();
    const amt = String(Math.max(1, Math.floor(Number(pay.amountVnd || 20000) || 20000)));
    const memo = String(pay.transferContent || "").trim();
    if (!bin || !acc || !memo || /^DUCK-+$/.test(memo)) return "";

    const benef = emvTlv("00", bin) + emvTlv("01", acc);
    const mai = emvTlv("00", "A000000727") + emvTlv("01", benef) + emvTlv("02", "QRIBFTTA");
    const addData = emvTlv("08", memo);
    const body =
      emvTlv("00", "01") +
      emvTlv("01", "12") +
      emvTlv("38", mai) +
      emvTlv("53", "704") +
      emvTlv("54", amt) +
      emvTlv("58", "VN") +
      emvTlv("62", addData) +
      "6304";
    return body + emvCrc16Ccitt(body);
  }

  const QR_CAP_M = [0, 14, 26, 42, 62, 84, 106, 122, 152, 180, 213];
  const QR_TOTAL_CW = [0, 26, 44, 70, 100, 134, 172, 196, 242, 292, 346];
  const QR_EC_BLK_M = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26];
  const QR_BLOCKS_M = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5];
  const QR_ALIGN_POS = [
    [], [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34],
    [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]
  ];
  const QR_GF_EXP = new Uint8Array(512);
  const QR_GF_LOG = new Uint8Array(256);
  (function initQrGalois() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      QR_GF_EXP[i] = x;
      QR_GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) QR_GF_EXP[i] = QR_GF_EXP[i - 255];
  })();

  function qrGfMul(a, b) {
    return a === 0 || b === 0 ? 0 : QR_GF_EXP[QR_GF_LOG[a] + QR_GF_LOG[b]];
  }

  function qrComputeEc(data, ecLen) {
    let poly = [1];
    for (let i = 0; i < ecLen; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const f = QR_GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= qrGfMul(poly[j], f);
      }
      poly = next;
    }
    const res = new Uint8Array(ecLen);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ res[0];
      res.copyWithin(0, 1);
      res[ecLen - 1] = 0;
      if (factor !== 0) {
        for (let j = 0; j < ecLen; j++) res[j] ^= qrGfMul(poly[j + 1], factor);
      }
    }
    return res;
  }

  function encodeQrMatrix(text) {
    const bytes = [];
    for (let i = 0; i < text.length; i++) {
      const c = text.charCodeAt(i);
      if (c <= 0x7f) bytes.push(c);
      else return null;
    }
    let ver = 1;
    while (ver <= 10 && bytes.length > QR_CAP_M[ver]) ver++;
    if (ver > 10) return null;

    const totalCw = QR_TOTAL_CW[ver];
    const ecPerBlk = QR_EC_BLK_M[ver];
    const numBlocks = QR_BLOCKS_M[ver];
    const dataCw = totalCw - ecPerBlk * numBlocks;

    const bits = [];
    function pushBits(val, len) {
      for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    }
    pushBits(4, 4);
    pushBits(bytes.length, ver <= 9 ? 8 : 16);
    for (let i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);
    const maxDataBits = dataCw * 8;
    const termLen = Math.min(4, maxDataBits - bits.length);
    for (let i = 0; i < termLen; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);
    let padToggle = 0;
    while (bits.length < maxDataBits) {
      pushBits(padToggle ? 0x11 : 0xec, 8);
      padToggle ^= 1;
    }

    const rawData = new Uint8Array(dataCw);
    for (let i = 0; i < dataCw; i++) {
      let b = 0;
      for (let k = 0; k < 8; k++) b = (b << 1) | bits[i * 8 + k];
      rawData[i] = b;
    }

    const shortLen = Math.floor(dataCw / numBlocks);
    const numLong = dataCw % numBlocks;
    const numShort = numBlocks - numLong;
    const dataBlocks = [];
    const ecBlocks = [];
    let off = 0;
    for (let b = 0; b < numBlocks; b++) {
      const len = shortLen + (b >= numShort ? 1 : 0);
      const blk = rawData.subarray(off, off + len);
      off += len;
      dataBlocks.push(blk);
      ecBlocks.push(qrComputeEc(blk, ecPerBlk));
    }

    const finalCw = [];
    const maxBlk = shortLen + (numLong > 0 ? 1 : 0);
    for (let i = 0; i < maxBlk; i++) {
      for (let b = 0; b < numBlocks; b++) {
        if (i < dataBlocks[b].length) finalCw.push(dataBlocks[b][i]);
      }
    }
    for (let i = 0; i < ecPerBlk; i++) {
      for (let b = 0; b < numBlocks; b++) finalCw.push(ecBlocks[b][i]);
    }

    const size = ver * 4 + 17;
    const modules = [];
    const isFunc = [];
    for (let r = 0; r < size; r++) {
      modules.push(new Int8Array(size));
      isFunc.push(new Uint8Array(size));
    }

    function setMod(r, c, dark, func) {
      if (r < 0 || r >= size || c < 0 || c >= size) return;
      modules[r][c] = dark ? 1 : -1;
      if (func) isFunc[r][c] = 1;
    }

    function drawFinder(tr, tc) {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const rr = tr + r, cc = tc + c;
          if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
          const inOuter = r >= 0 && r <= 6 && c >= 0 && c <= 6;
          const isBorder = inOuter && (r === 0 || r === 6 || c === 0 || c === 6);
          const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          setMod(rr, cc, isBorder || isCenter, true);
        }
      }
    }
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    for (let i = 8; i < size - 8; i++) {
      setMod(6, i, i % 2 === 0, true);
      setMod(i, 6, i % 2 === 0, true);
    }

    const alignCoords = QR_ALIGN_POS[ver];
    for (let ai = 0; ai < alignCoords.length; ai++) {
      for (let aj = 0; aj < alignCoords.length; aj++) {
        const ar = alignCoords[ai], ac = alignCoords[aj];
        const lastIdx = alignCoords.length - 1;
        if ((ai === 0 && aj === 0) || (ai === 0 && aj === lastIdx) || (ai === lastIdx && aj === 0)) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            setMod(ar + dr, ac + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1, true);
          }
        }
      }
    }

    for (let i = 0; i <= 8; i++) {
      if (i !== 6) {
        isFunc[8][i] = 1;
        isFunc[i][8] = 1;
      }
    }
    for (let i = size - 8; i < size; i++) {
      isFunc[8][i] = 1;
      isFunc[i][8] = 1;
    }
    setMod(size - 8, 8, true, true);

    if (ver >= 7) {
      let rem = ver;
      for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
      const vBits = (ver << 12) | rem;
      for (let i = 0; i < 18; i++) {
        const bit = ((vBits >>> i) & 1) === 1;
        const a = size - 11 + (i % 3);
        const b = Math.floor(i / 3);
        setMod(a, b, bit, true);
        setMod(b, a, bit, true);
      }
    }

    const bitStream = [];
    for (let i = 0; i < finalCw.length; i++) {
      for (let k = 7; k >= 0; k--) bitStream.push((finalCw[i] >>> k) & 1);
    }
    let bitIdx = 0;
    let upward = true;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let step = 0; step < size; step++) {
        const r = upward ? size - 1 - step : step;
        for (let dx = 0; dx < 2; dx++) {
          const c = right - dx;
          if (!isFunc[r][c]) {
            const bit = bitIdx < bitStream.length ? bitStream[bitIdx++] : 0;
            modules[r][c] = bit ? 1 : -1;
          }
        }
      }
      upward = !upward;
    }

    let bestGrid = null;
    let bestPen = Infinity;
    for (let maskId = 0; maskId < 8; maskId++) {
      const grid = [];
      for (let r = 0; r < size; r++) {
        const row = new Uint8Array(size);
        for (let c = 0; c < size; c++) {
          if (isFunc[r][c]) {
            row[c] = modules[r][c] === 1 ? 1 : 0;
          } else {
            let inv = false;
            if (maskId === 0) inv = (r + c) % 2 === 0;
            else if (maskId === 1) inv = r % 2 === 0;
            else if (maskId === 2) inv = c % 3 === 0;
            else if (maskId === 3) inv = (r + c) % 3 === 0;
            else if (maskId === 4) inv = (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
            else if (maskId === 5) inv = ((r * c) % 2) + ((r * c) % 3) === 0;
            else if (maskId === 6) inv = (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
            else inv = (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
            const dark = modules[r][c] === 1;
            row[c] = (inv ? !dark : dark) ? 1 : 0;
          }
        }
        grid.push(row);
      }

      const fmtData = maskId;
      let rem = fmtData;
      for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
      const fmtBits = ((fmtData << 10) | rem) ^ 0x5412;
      for (let i = 0; i <= 5; i++) grid[8][i] = (fmtBits >>> (14 - i)) & 1;
      grid[8][7] = (fmtBits >>> 8) & 1;
      grid[8][8] = (fmtBits >>> 7) & 1;
      grid[7][8] = (fmtBits >>> 6) & 1;
      for (let i = 9; i < 15; i++) grid[14 - i][8] = (fmtBits >>> (14 - i)) & 1;
      for (let i = 0; i < 7; i++) grid[size - 1 - i][8] = (fmtBits >>> (14 - i)) & 1;
      for (let i = 7; i < 15; i++) grid[8][size - 15 + i] = (fmtBits >>> (14 - i)) & 1;

      let pen = 0;
      let darkCount = 0;
      for (let r = 0; r < size; r++) {
        let run = 1;
        for (let c = 0; c < size; c++) {
          darkCount += grid[r][c];
          if (c > 0 && grid[r][c] === grid[r][c - 1]) run++;
          else { if (run >= 5) pen += 3 + (run - 5); run = 1; }
        }
        if (run >= 5) pen += 3 + (run - 5);
      }
      for (let c = 0; c < size; c++) {
        let run = 1;
        for (let r = 1; r < size; r++) {
          if (grid[r][c] === grid[r - 1][c]) run++;
          else { if (run >= 5) pen += 3 + (run - 5); run = 1; }
        }
        if (run >= 5) pen += 3 + (run - 5);
      }
      for (let r = 0; r < size - 1; r++) {
        for (let c = 0; c < size - 1; c++) {
          const s = grid[r][c] + grid[r][c + 1] + grid[r + 1][c] + grid[r + 1][c + 1];
          if (s === 0 || s === 4) pen += 3;
        }
      }
      pen += Math.floor(Math.abs((darkCount * 100) / (size * size) - 50) / 5) * 10;
      if (pen < bestPen) {
        bestPen = pen;
        bestGrid = grid;
      }
    }
    return bestGrid;
  }

  function buildQrSvgElement(doc, payloadText) {
    const grid = encodeQrMatrix(payloadText);
    if (!grid) return null;
    const size = grid.length;
    const quiet = 4;
    const full = size + quiet * 2;
    const svg = doc.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 " + full + " " + full);
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "VietQR");

    const bg = doc.createElementNS(SVG_NS, "rect");
    bg.setAttribute("x", "0");
    bg.setAttribute("y", "0");
    bg.setAttribute("width", String(full));
    bg.setAttribute("height", String(full));
    bg.setAttribute("fill", "#FFFFFF");
    svg.appendChild(bg);

    const dParts = [];
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (grid[r][c]) {
          dParts.push("M" + (c + quiet) + "," + (r + quiet) + "h1v1h-1z");
        }
      }
    }
    const path = doc.createElementNS(SVG_NS, "path");
    path.setAttribute("d", dParts.join(""));
    path.setAttribute("fill", "#0B120C");
    svg.appendChild(path);
    return svg;
  }

  function formatEvalBadge(evaluation) {
    if (!evaluation || typeof evaluation.value !== "number") {
      return { text: "0.0", tone: "pos" };
    }
    const type = String(evaluation.type || "CP").toUpperCase();
    const val = evaluation.value;
    if (type === "MATE") {
      const prefix = val < 0 ? "-#M" : "#M";
      return { text: prefix + Math.abs(val), tone: "mate" };
    }
    const pawns = val / 100;
    const digits = Math.abs(pawns) >= 10 ? Math.abs(pawns).toFixed(0) : Math.abs(pawns).toFixed(1);
    if (val > 4) return { text: "+" + digits, tone: "pos" };
    if (val < -4) return { text: "-" + digits, tone: "neg" };
    return { text: "0.0", tone: "pos" };
  }

  function formatUciArrow(uci) {
    if (!uci || uci.length < 4) return "";
    const base = uci.slice(0, 2) + "\u2192" + uci.slice(2, 4);
    if (uci.length >= 5) {
      return base + "=" + uci.charAt(4).toUpperCase();
    }
    return base;
  }

  function humanizeSan(san, lang) {
    if (!san) return "";
    const s = String(san).trim().replace(/[!?]+$/, "");

    // Castling (O-O-O / O-O)
    const castleLongMatch = s.match(/^(?:O-O-O|0-0-0)([+#])?$/i);
    if (castleLongMatch) {
      return tr("castleQueen", lang) + (castleLongMatch[1] || "");
    }
    const castleShortMatch = s.match(/^(?:O-O|0-0)([+#])?$/i);
    if (castleShortMatch) {
      return tr("castleKing", lang) + (castleShortMatch[1] || "");
    }

    // Handle pre-localized Vietnamese SAN strings if passed in
    const viPieceMatch = s.match(/^(Mã|Tượng|Xe|Hậu|Vua)\s+(.+)$/i);
    if (viPieceMatch) {
      const viMap = {
        "mã": "pieceN",
        "tượng": "pieceB",
        "xe": "pieceR",
        "hậu": "pieceQ",
        "vua": "pieceK"
      };
      const pk = viMap[viPieceMatch[1].toLowerCase()];
      if (pk) return tr(pk, lang) + " " + viPieceMatch[2];
    }

    const first = s.charAt(0);
    if (PIECE_KEY_MAP[first] && s.length >= 2 && /[a-h1-8x]/.test(s.charAt(1))) {
      return tr(PIECE_KEY_MAP[first], lang) + " " + s.slice(1);
    }
    return s;
  }

  function categoryPrefix(cat) {
    const c = String(cat || "BEST").toUpperCase();
    if (c === "BOOK") return "\uD83D\uDCD6 ";
    if (c === "BRILLIANT") return "!! ";
    if (c === "PREMOVE") return "\u26A1 ";
    if (c === "GOOD") return "\u2713 ";
    return "\u2605 ";
  }

  function localizeDynamicReason(rawReason, lang, category) {
    if (!rawReason) {
      if (String(category || "").toUpperCase() === "BRILLIANT") {
        return tr("catBrilliant", lang);
      }
      return "";
    }
    const s = String(rawReason).trim();
    if (lang === "vi") return s;

    if (/^Sách khai cuộc:\s*/i.test(s)) {
      const bookName = localizeOpeningLabel(
        "book",
        s.replace(/^Sách khai cuộc:\s*/i, ""),
        "en"
      );
      return tr("catBook", "en") + ": " + bookName;
    }
    if (/^Chỉ dẫn Alien Gambit/i.test(s)) {
      return "Alien Gambit Guide";
    }
    const alienSacMatch = s.match(/^Alien Gambit\s*·\s*Bắt buộc thí Mã\s+([a-h][1-8]!*)/i);
    if (alienSacMatch) {
      return "Alien Gambit \u00B7 " + tr("catBrilliant", "en") + " Knight Sacrifice " + alienSacMatch[1];
    }
    if (/Thí quân chính xác tạo ưu thế quyết định/i.test(s)) {
      return tr("catBrilliant", "en") + " \u00B7 Decisive tactical sacrifice";
    }
    if (/Thí quân thiên tài cứu ván cờ/i.test(s)) {
      return tr("catBrilliant", "en") + " \u00B7 Game-saving sacrifice";
    }
    if (/Thí quân chính xác tạo ưu thế thắng lợi/i.test(s)) {
      return tr("catBrilliant", "en") + " \u00B7 Winning tactical sacrifice";
    }
    if (/Hy sinh buộc, gần như ngang nước máy tốt nhất/i.test(s)) {
      return tr("catBrilliant", "en") + " \u00B7 Forcing tactical sacrifice";
    }
    const matePremoveMatch = s.match(/^Premove\s+(\S+)\s*·\s*chiếu hết sau mọi nước đáp/i);
    if (matePremoveMatch) {
      return "Premove " + matePremoveMatch[1] + " \u00B7 checkmate against any reply";
    }
    const forcedPremoveMatch = s.match(/^Premove sau nước bắt buộc\s+(.+)$/i);
    if (forcedPremoveMatch) {
      return "Premove after forced " + forcedPremoveMatch[1];
    }
    if (/^(?:Gợi ý )?Premove an toàn$/i.test(s)) {
      return "Safe premove ready";
    }
    return localizeOpeningLabel("book", s, "en");
  }

  function localizeDynamicStatus(rawStatus, lang) {
    if (!rawStatus) return "";
    const s = String(rawStatus).trim();
    if (/^Hãy mở bàn cờ/i.test(s)) {
      return tr("statusOpenBoardHint", lang);
    }
    if (/^Đang tính nước tối ưu/i.test(s)) {
      return tr("statusCalculating", lang);
    }
    if (/^Lượt đối thủ/i.test(s)) {
      return tr("statusWaitingOpponent", lang);
    }
    if (lang === "vi") return s;

    if (/Độ sâu d(\d+)/i.test(s)) {
      return s.replace(/Độ sâu d(\d+)/i, "Depth d$1");
    }
    if (/^Chiếu hết\s*·\s*Đen thắng!?/i.test(s)) {
      return "Checkmate \u00B7 Black wins!";
    }
    if (/^Chiếu hết\s*·\s*Trắng thắng!?/i.test(s)) {
      return "Checkmate \u00B7 White wins!";
    }
    if (/^Ván cờ hòa/i.test(s)) {
      return "Draw (Stalemate)";
    }
    if (/^(?:Gợi ý )?Premove an toàn$/i.test(s)) {
      return "Safe premove ready";
    }
    return s;
  }

  function formatPrimaryMoveLine(topSuggestion, lang) {
    if (!topSuggestion || !topSuggestion.move) return tr("statusReady", lang);
    const cat = String(topSuggestion.category || "BEST").toUpperCase();
    const prefix = categoryPrefix(cat);
    const arrow = formatUciArrow(topSuggestion.move);

    if (cat === "BOOK" && topSuggestion.reason) {
      const shortBook = localizeOpeningLabel(
        "book",
        String(topSuggestion.reason)
          .replace(/^(?:Sách khai cuộc|Opening Book|Book Move):\s*/i, "")
          .split("(")[0]
          .trim(),
        lang
      );
      if (shortBook && shortBook.length <= 22) {
        return prefix + shortBook + " \u00B7 " + arrow;
      }
    }

    const readable = humanizeSan(topSuggestion.san || topSuggestion.move, lang);
    return arrow ? prefix + readable + " \u00B7 " + arrow : prefix + readable;
  }

  function formatBubbleShortMove(topSuggestion, showArrows, lang) {
    if (!showArrows) return lang === "vi" ? "Ẩn" : "Off";
    if (!topSuggestion || !topSuggestion.move) return "Duck";
    const raw = String(topSuggestion.san || topSuggestion.move).trim();
    const cat = String(topSuggestion.category || "").toUpperCase();
    if (cat === "BRILLIANT" && raw.indexOf("!!") === -1) return raw + "!!";
    return raw;
  }

  function FloatingHud(options) {
    if (!(this instanceof FloatingHud)) {
      return new FloatingHud(options);
    }

    const opts = options || {};
    this._doc = (opts.mountTarget && opts.mountTarget.ownerDocument) || document;
    this._mountTarget =
      opts.mountTarget || this._doc.documentElement || this._doc.body;
    this._authService =
      opts.authService ||
      opts.authQuota ||
      (root &&
        root.__DUCKCHESS_UNIVERSAL_CONTROLLER__ &&
        root.__DUCKCHESS_UNIVERSAL_CONTROLLER__.authQuota) ||
      null;
    this._onSettingsChange = typeof opts.onSettingsChange === "function" ? opts.onSettingsChange : null;
    this._onSync =
      typeof opts.onSync === "function"
        ? opts.onSync
        : typeof opts.onRefresh === "function"
        ? opts.onRefresh
        : null;
    this._onLoginClick = typeof opts.onLoginClick === "function" ? opts.onLoginClick : null;
    this._onPasteToken = typeof opts.onPasteToken === "function" ? opts.onPasteToken : null;
    this._onLogoutClick = typeof opts.onLogoutClick === "function" ? opts.onLogoutClick : null;
    this._onOpenUpgrade = typeof opts.onOpenUpgrade === "function" ? opts.onOpenUpgrade : null;
    this._onCloseUpgrade = typeof opts.onCloseUpgrade === "function" ? opts.onCloseUpgrade : null;
    this._onCheckPayment = typeof opts.onCheckPayment === "function" ? opts.onCheckPayment : null;
    this._onInternationalCheckout =
      typeof opts.onInternationalCheckout === "function" ? opts.onInternationalCheckout : null;
    this._enableShortcuts = opts.enableShortcuts !== false;

    const initialSettings =
      opts.settings ||
      (typeof NS.loadSettings === "function" ? NS.loadSettings() : NS.DEFAULT_SETTINGS) ||
      {};
    this._settings = Object.assign({}, NS.DEFAULT_SETTINGS || {}, initialSettings);

    this._panelOpen = false;
    this._pasteDrawerOpen = false;
    this._userPickedPayMode = null; // null (auto by lang / recommendedPaymentProvider) | "intl" | "vn"
    this._vipCelebrationUntil = 0;
    this._lastQrUrl = "";
    this._searchQuery = "";
    this._lastViewState = {};
    this._dragState = null;
    this._suppressNextClick = false;
    this._tipTimer = null;

    this._buildDom();
    this._bindEvents();
    this._syncControlsFromSettings();
    this.mount();
    this._applyPosition();
  }

  FloatingHud.create = function create(options) {
    return new FloatingHud(options);
  };

  FloatingHud.prototype._getLang = function _getLang() {
    return resolveEffectiveLang(this._settings && this._settings.lang);
  };

  FloatingHud.prototype._getAuthService = function _getAuthService() {
    if (this._authService) return this._authService;
    const ctrl = root && root.__DUCKCHESS_UNIVERSAL_CONTROLLER__;
    if (ctrl && ctrl.authQuota) {
      this._authService = ctrl.authQuota;
      return ctrl.authQuota;
    }
    return null;
  };

  FloatingHud.prototype._resolveActivePayMode = function _resolveActivePayMode() {
    if (this._userPickedPayMode === "intl" || this._userPickedPayMode === "vn") {
      return this._userPickedPayMode;
    }
    return "vn";
  };

  FloatingHud.prototype._buildDom = function _buildDom() {
    const doc = this._doc;
    const lang = this._getLang();

    let host = doc.getElementById(HOST_ID);
    if (!host) {
      host = createEl(doc, "div");
      host.id = HOST_ID;
    }
    host.style.cssText =
      "all:initial;position:fixed;inset:0;width:0;height:0;overflow:visible;pointer-events:none;z-index:2147483644;";

    const shadow = host.shadowRoot || host.attachShadow({ mode: "open" });
    while (shadow.firstChild) shadow.removeChild(shadow.firstChild);

    this.hostEl = host;
    this.shadowRoot = shadow;

    const styleEl = createEl(doc, "style", null, HUD_CSS);
    this._safeProbeEl = createEl(doc, "div", "dc-safe-probe");

    // Shared Shadow DOM Overlay Container for OverlayRenderer
    this.overlayRoot = createEl(doc, "div", "dc-overlay-root");

    // Floating HUD Container
    this.hudRoot = createEl(doc, "div", "dc-hud-wrap");

    // 1. Expanded Card
    this._cardEl = createEl(doc, "div", "dc-card");
    this._pillEl = createEl(doc, "div", "dc-pill");

    const logoBox = createEl(doc, "div", "dc-logo");
    logoBox.appendChild(buildBrandLogoNode(doc));

    const midCol = createEl(doc, "div", "dc-mid");
    const row1 = createEl(doc, "div", "dc-row1");
    this._evalBadgeEl = createEl(doc, "span", "dc-eval-pill", "0.0");
    this._mainMoveEl = createEl(doc, "span", "dc-move-main", tr("statusReady", lang));
    this._sideTagEl = createEl(doc, "span", "dc-side-tag");
    this._sideTagSide = "";
    this._sideTagLang = "";
    this._setHeaderSideBadge("white", lang);
    row1.appendChild(this._evalBadgeEl);
    row1.appendChild(this._mainMoveEl);
    row1.appendChild(this._sideTagEl);

    const row2Wrap = createEl(doc, "div", "dc-row2-wrap");
    const normMeta = getSpeedMeta("normal", lang);
    this._quickSpeedBtn = createEl(doc, "button", "dc-speed-pill");
    this._quickSpeedBtn.type = "button";
    this._quickSpeedBtn.setAttribute("data-action", "cycle-speed");
    setIconLabelContent(doc, this._quickSpeedBtn, normMeta.icon, normMeta.pillLabel);
    this._subLineEl = createEl(doc, "div", "dc-row2", tr("statusOpenBoardHint", lang));
    row2Wrap.appendChild(this._quickSpeedBtn);
    row2Wrap.appendChild(this._subLineEl);
    midCol.appendChild(row1);
    midCol.appendChild(row2Wrap);

    // Right button cluster: compact VI/EN language switch + 4 crisp vector SVG icon buttons
    const actions = createEl(doc, "div", "dc-actions");

    this._btnLang = createEl(doc, "button", "dc-icon-btn dc-lang-btn", lang.toUpperCase());
    this._btnLang.type = "button";
    this._btnLang.setAttribute("data-action", "toggle-lang");
    this._btnLang.setAttribute("data-lang", lang);
    this._btnLang.title = tr("langSwitchTitle", lang);
    this._btnLang.setAttribute("aria-label", tr("langSwitchTitle", lang));

    this._btnArrows = createEl(doc, "button", "dc-btn");
    this._btnArrows.type = "button";
    this._btnArrows.setAttribute("data-action", "toggle-arrows");
    setButtonIcon(doc, this._btnArrows, "eye");

    this._btnSync = createEl(doc, "button", "dc-btn");
    this._btnSync.type = "button";
    this._btnSync.setAttribute("data-action", "sync");
    setButtonIcon(doc, this._btnSync, "sync");

    this._btnGear = createEl(doc, "button", "dc-btn");
    this._btnGear.type = "button";
    this._btnGear.setAttribute("data-action", "settings");
    setButtonIcon(doc, this._btnGear, "settings");

    this._btnCollapse = createEl(doc, "button", "dc-btn");
    this._btnCollapse.type = "button";
    this._btnCollapse.setAttribute("data-action", "collapse");
    setButtonIcon(doc, this._btnCollapse, "minus");

    actions.appendChild(this._btnLang);
    actions.appendChild(this._btnArrows);
    actions.appendChild(this._btnSync);
    actions.appendChild(this._btnGear);
    actions.appendChild(this._btnCollapse);

    this._pillEl.appendChild(logoBox);
    this._pillEl.appendChild(midCol);
    this._pillEl.appendChild(actions);

    // 2. Auth/Quota Strip + Dual-Payment VIP Card + Quick Settings Panel
    this._quotaWrapEl = this._buildQuotaSection(doc, lang);
    this._payPanelEl = this._buildPayPanel(doc, lang);
    this._panelEl = this._buildSettingsPanel(doc, lang);

    this._cardEl.appendChild(this._pillEl);
    this._cardEl.appendChild(this._quotaWrapEl);
    this._cardEl.appendChild(this._payPanelEl);
    this._cardEl.appendChild(this._panelEl);

    // 3. Collapsed 44x44 Circular Bubble
    this._bubbleWrapEl = createEl(doc, "div", "dc-bubble-wrap dc-hidden");
    this._bubbleCircleEl = createEl(doc, "div", "dc-bubble");
    this._bubbleCircleEl.appendChild(buildBrandLogoNode(doc));
    this._bubbleBadgeEl = createEl(doc, "div", "dc-bubble-badge", "Duck");
    this._bubbleWrapEl.appendChild(this._bubbleCircleEl);
    this._bubbleWrapEl.appendChild(this._bubbleBadgeEl);

    this._tooltipEl = createEl(doc, "div", "dc-float-tip dc-hidden", "");

    this.hudRoot.appendChild(this._cardEl);
    this.hudRoot.appendChild(this._bubbleWrapEl);
    this.hudRoot.appendChild(this._tooltipEl);

    shadow.appendChild(styleEl);
    shadow.appendChild(this._safeProbeEl);
    shadow.appendChild(this.overlayRoot);
    shadow.appendChild(this.hudRoot);
  };

  FloatingHud.prototype._setHeaderSideBadge = function _setHeaderSideBadge(side, langOverride) {
    const normalized = side === "black" ? "black" : "white";
    const lang = langOverride || this._getLang();
    if (this._sideTagSide === normalized && this._sideTagLang === lang) return;
    this._sideTagSide = normalized;
    this._sideTagLang = lang;
    const doc = this._doc;
    while (this._sideTagEl.firstChild) this._sideTagEl.removeChild(this._sideTagEl.firstChild);
    this._sideTagEl.setAttribute("data-side", normalized);
    this._sideTagEl.appendChild(buildChessPawnSvg(doc, normalized));
    this._sideTagEl.appendChild(
      createEl(doc, "span", null, tr(normalized === "black" ? "sideBlack" : "sideWhite", lang))
    );
  };

  FloatingHud.prototype._buildSettingsPanel = function _buildSettingsPanel(doc, lang) {
    const panel = createEl(doc, "div", "dc-panel dc-hidden");
    const body = createEl(doc, "div", "dc-panel-body dc-scroll");

    // =========================================================================
    // GROUP 1: Engine Configuration (Move Speed + Engine Strength ELO + Hint Mode)
    // =========================================================================
    const engineGroup = createEl(doc, "div", "dc-group");
    const engineHdrRow = createEl(doc, "div", "dc-lbl-row");
    this._groupEngineHdrEl = createEl(doc, "div", "dc-group-hdr", tr("groupEngine", lang));
    this._engineDiagBadgeEl = createEl(doc, "span", "dc-val-highlight", "SF19");
    this._engineDiagBadgeEl.style.fontSize = "9.5px";
    engineHdrRow.appendChild(this._groupEngineHdrEl);
    engineHdrRow.appendChild(this._engineDiagBadgeEl);
    engineGroup.appendChild(engineHdrRow);

    // 1A. Move Speed Selector (Fast · Balanced · Deep)
    const speedSec = createEl(doc, "div", "dc-sec");
    const speedHdr = createEl(doc, "div", "dc-lbl-row");
    this._speedLabelEl = createEl(doc, "span", null, tr("speedLabel", lang));
    speedHdr.appendChild(this._speedLabelEl);
    this._speedHintEl = createEl(doc, "span", "dc-val-highlight", tr("speedNormalHint", lang));
    speedHdr.appendChild(this._speedHintEl);

    const speedSeg = createEl(doc, "div", "dc-seg-3");
    this._speedFastBtn = createEl(doc, "button", "dc-seg-btn");
    this._speedFastBtn.type = "button";
    this._speedFastBtn.setAttribute("data-speedmode", "fast");
    setIconLabelContent(doc, this._speedFastBtn, "bolt", tr("speedFast", lang));

    this._speedNormalBtn = createEl(doc, "button", "dc-seg-btn");
    this._speedNormalBtn.type = "button";
    this._speedNormalBtn.setAttribute("data-speedmode", "normal");
    setIconLabelContent(doc, this._speedNormalBtn, "gauge", tr("speedNormal", lang));

    this._speedSlowBtn = createEl(doc, "button", "dc-seg-btn");
    this._speedSlowBtn.type = "button";
    this._speedSlowBtn.setAttribute("data-speedmode", "slow");
    setIconLabelContent(doc, this._speedSlowBtn, "layers", tr("speedSlow", lang));

    speedSeg.appendChild(this._speedFastBtn);
    speedSeg.appendChild(this._speedNormalBtn);
    speedSeg.appendChild(this._speedSlowBtn);
    speedSec.appendChild(speedHdr);
    speedSec.appendChild(speedSeg);

    // 1B. ELO Slider (800 -> 3200)
    const eloSec = createEl(doc, "div", "dc-sec");
    const eloRow = createEl(doc, "div", "dc-lbl-row");
    this._eloTitleEl = createEl(doc, "span", null, tr("eloTitle", lang));
    eloRow.appendChild(this._eloTitleEl);
    this._eloLabelEl = createEl(doc, "span", "dc-val-highlight", "2600");
    eloRow.appendChild(this._eloLabelEl);

    this._eloSliderEl = createEl(doc, "input", "dc-range");
    this._eloSliderEl.type = "range";
    this._eloSliderEl.min = "800";
    this._eloSliderEl.max = "3200";
    this._eloSliderEl.step = "50";
    this._eloSliderEl.setAttribute("aria-label", tr("eloTitle", lang));

    eloSec.appendChild(eloRow);
    eloSec.appendChild(this._eloSliderEl);

    // 1C. Hint Mode Segmented Switch (My Turn / Both Sides)
    const modeSec = createEl(doc, "div", "dc-sec");
    const modeHdr = createEl(doc, "div", "dc-lbl-row");
    this._sideModeTitleEl = createEl(doc, "span", null, tr("sideModeLabel", lang));
    modeHdr.appendChild(this._sideModeTitleEl);
    modeSec.appendChild(modeHdr);

    const seg = createEl(doc, "div", "dc-seg");
    this._segMyTurnBtn = createEl(doc, "button", "dc-seg-btn", tr("sideModeMine", lang));
    this._segMyTurnBtn.type = "button";
    this._segMyTurnBtn.setAttribute("data-sidemode", "my_turn");

    this._segBothBtn = createEl(doc, "button", "dc-seg-btn", tr("sideModeBoth", lang));
    this._segBothBtn.type = "button";
    this._segBothBtn.setAttribute("data-sidemode", "both");

    seg.appendChild(this._segMyTurnBtn);
    seg.appendChild(this._segBothBtn);
    modeSec.appendChild(seg);

    engineGroup.appendChild(speedSec);
    engineGroup.appendChild(eloSec);
    engineGroup.appendChild(modeSec);

    // =========================================================================
    // GROUP 2: Opening Repertoire (Quick Search + White / Black Selectors)
    // =========================================================================
    const openGroup = createEl(doc, "div", "dc-group");
    const openSec = createEl(doc, "div", "dc-sec");
    const openHdr = createEl(doc, "div", "dc-lbl-row");
    this._groupOpeningHdrEl = createEl(doc, "span", null, tr("groupOpening", lang));
    openHdr.appendChild(this._groupOpeningHdrEl);
    openSec.appendChild(openHdr);

    this._searchInputEl = createEl(doc, "input", "dc-search");
    this._searchInputEl.type = "text";
    this._searchInputEl.placeholder = tr("openingSearchPlaceholder", lang);
    this._searchInputEl.autocomplete = "off";
    this._searchInputEl.spellcheck = false;
    this._searchInputEl.setAttribute("aria-label", tr("groupOpening", lang));
    openSec.appendChild(this._searchInputEl);

    this._searchResultsEl = createEl(doc, "div", "dc-filter-results dc-scroll dc-hidden");
    openSec.appendChild(this._searchResultsEl);

    const whiteRow = createEl(doc, "div", "dc-open-row");
    const whiteTag = buildOpeningSideTag(doc, "white", tr("sideWhite", lang));
    this._whiteSideTagTxtEl = whiteTag.txt;
    whiteRow.appendChild(whiteTag.wrap);
    this._whiteSelectEl = createEl(doc, "select", "dc-select");
    this._whiteSelectEl.setAttribute("aria-label", tr("sideWhite", lang));
    whiteRow.appendChild(this._whiteSelectEl);
    openSec.appendChild(whiteRow);

    const blackRow = createEl(doc, "div", "dc-open-row");
    const blackTag = buildOpeningSideTag(doc, "black", tr("sideBlack", lang));
    this._blackSideTagTxtEl = blackTag.txt;
    blackRow.appendChild(blackTag.wrap);
    this._blackSelectEl = createEl(doc, "select", "dc-select");
    this._blackSelectEl.setAttribute("aria-label", tr("sideBlack", lang));
    blackRow.appendChild(this._blackSelectEl);
    openSec.appendChild(blackRow);

    this._warningBannerEl = createEl(doc, "div", "dc-warn dc-hidden", "");
    openSec.appendChild(this._warningBannerEl);
    openGroup.appendChild(openSec);

    // =========================================================================
    // GROUP 3: Board Overlays (3 Stateful Toggle Chips + Arrow Opacity)
    // =========================================================================
    const dispGroup = createEl(doc, "div", "dc-group");
    const dispSec = createEl(doc, "div", "dc-sec");
    const dispHdr = createEl(doc, "div", "dc-lbl-row");
    this._groupDisplayHdrEl = createEl(doc, "span", null, tr("groupDisplay", lang));
    dispHdr.appendChild(this._groupDisplayHdrEl);
    dispSec.appendChild(dispHdr);

    const toggles = createEl(doc, "div", "dc-toggles");
    const chipA = buildToggleChip(doc, tr("chipArrows", lang));
    const chipE = buildToggleChip(doc, tr("chipEval", lang));
    const chipP = buildToggleChip(doc, tr("chipPremove", lang));
    this._chipArrows = chipA.btn;
    this._chipArrowsLbl = chipA.lbl;
    this._chipEval = chipE.btn;
    this._chipEvalLbl = chipE.lbl;
    this._chipPremove = chipP.btn;
    this._chipPremoveLbl = chipP.lbl;
    toggles.appendChild(this._chipArrows);
    toggles.appendChild(this._chipEval);
    toggles.appendChild(this._chipPremove);
    dispSec.appendChild(toggles);

    const opSec = createEl(doc, "div", "dc-sec");
    const opRow = createEl(doc, "div", "dc-lbl-row");
    this._opacityTitleEl = createEl(doc, "span", null, tr("opacityLabel", lang));
    opRow.appendChild(this._opacityTitleEl);
    this._opacityLabelEl = createEl(doc, "span", "dc-val-highlight", "88%");
    opRow.appendChild(this._opacityLabelEl);

    this._opacitySliderEl = createEl(doc, "input", "dc-range");
    this._opacitySliderEl.type = "range";
    this._opacitySliderEl.min = "25";
    this._opacitySliderEl.max = "100";
    this._opacitySliderEl.step = "1";
    this._opacitySliderEl.setAttribute("aria-label", tr("opacityLabel", lang));
    opSec.appendChild(opRow);
    opSec.appendChild(this._opacitySliderEl);

    dispGroup.appendChild(dispSec);
    dispGroup.appendChild(opSec);

    body.appendChild(engineGroup);
    body.appendChild(openGroup);
    body.appendChild(dispGroup);

    // =========================================================================
    // PINNED FOOTER: Sticky Account Card + Keyboard Shortcuts
    // =========================================================================
    const foot = createEl(doc, "div", "dc-panel-foot");
    this._acctBoxEl = createEl(doc, "div", "dc-acct-box");
    const acctMeta = createEl(doc, "div", "dc-acct-meta");
    this._acctNameEl = createEl(doc, "div", "dc-acct-name", tr("acctGuestName", lang));
    this._acctSubEl = createEl(doc, "div", "dc-acct-sub", tr("acctGuestSub", lang));
    acctMeta.appendChild(this._acctNameEl);
    acctMeta.appendChild(this._acctSubEl);
    this._btnLogout = createEl(doc, "button", "dc-ghost-btn", tr("acctSignInBtn", lang));
    this._btnLogout.type = "button";
    this._acctBoxEl.appendChild(acctMeta);
    this._acctBoxEl.appendChild(this._btnLogout);

    this._shortcutsEl = createEl(doc, "div", "dc-shortcuts", tr("shortcutsFooter", lang));

    foot.appendChild(this._acctBoxEl);
    foot.appendChild(this._shortcutsEl);

    panel.appendChild(body);
    panel.appendChild(foot);

    return panel;
  };

  FloatingHud.prototype._buildQuotaSection = function _buildQuotaSection(doc, lang) {
    const wrap = createEl(doc, "div", "dc-hidden");

    // 1. Clean Guest Sign-In Card (shown when unauthenticated — never overflows narrow mobile screens)
    this._guestAuthCardEl = createEl(doc, "div", "dc-auth-card dc-hidden");
    this._guestAuthTitleEl = createEl(doc, "div", "dc-auth-title", tr("authCardTitle", lang));
    this._guestAuthDescEl = createEl(doc, "div", "dc-auth-desc", tr("authCardDesc", lang));
    const guestActions = createEl(doc, "div", "dc-auth-actions");
    this._btnGuestLogin = createEl(doc, "button", "dc-cta-btn full", tr("authGoogleBtn", lang));
    this._btnGuestLogin.type = "button";
    this._btnGuestLogin.setAttribute("data-action", "auth-login");
    this._btnGuestTokenToggle = createEl(doc, "button", "dc-auth-link", tr("authTokenToggle", lang));
    this._btnGuestTokenToggle.type = "button";
    this._btnGuestTokenToggle.setAttribute("data-action", "toggle-token-paste");
    guestActions.appendChild(this._btnGuestLogin);
    guestActions.appendChild(this._btnGuestTokenToggle);
    this._guestAuthCardEl.appendChild(this._guestAuthTitleEl);
    this._guestAuthCardEl.appendChild(this._guestAuthDescEl);
    this._guestAuthCardEl.appendChild(guestActions);

    // 2. Daily Quota Exhausted Strip (shown when authenticated & daily free games used)
    this._quotaBarEl = createEl(doc, "div", "dc-quota-bar dc-hidden");
    this._quotaLeftEl = createEl(
      doc,
      "div",
      "dc-quota-left",
      tr("quotaFreeExhausted", lang, { limit: 5 })
    );
    const rightBtns = createEl(doc, "div", "dc-inline-row");
    this._btnPrimaryQuota = createEl(doc, "button", "dc-cta-btn gold", tr("quotaUnlockVipBtn", lang));
    this._btnPrimaryQuota.type = "button";
    this._btnSecondaryQuota = createEl(doc, "button", "dc-ghost-btn dc-hidden", "");
    this._btnSecondaryQuota.type = "button";
    rightBtns.appendChild(this._btnPrimaryQuota);
    rightBtns.appendChild(this._btnSecondaryQuota);
    this._quotaBarEl.appendChild(this._quotaLeftEl);
    this._quotaBarEl.appendChild(rightBtns);

    // 3. iOS Safari manual session-code paste drawer
    this._pasteRowEl = createEl(doc, "div", "dc-paste-row dc-hidden");
    this._pasteInpEl = createEl(doc, "input", "dc-paste-inp");
    this._pasteInpEl.type = "text";
    this._pasteInpEl.placeholder = tr("authTokenPlaceholder", lang);
    this._pasteInpEl.autocomplete = "off";
    this._pasteInpEl.spellcheck = false;
    this._btnApplyPaste = createEl(doc, "button", "dc-cta-btn", tr("authTokenApply", lang));
    this._btnApplyPaste.type = "button";
    this._pasteRowEl.appendChild(this._pasteInpEl);
    this._pasteRowEl.appendChild(this._btnApplyPaste);

    // 4. Error strip
    this._errStripEl = createEl(doc, "div", "dc-err-strip dc-hidden");
    this._errTextEl = createEl(doc, "span", null, "");
    this._btnRetryQuota = createEl(doc, "button", "dc-ghost-btn", lang === "vi" ? "Thử lại" : "Retry");
    this._btnRetryQuota.type = "button";
    this._errStripEl.appendChild(this._errTextEl);
    this._errStripEl.appendChild(this._btnRetryQuota);

    wrap.appendChild(this._guestAuthCardEl);
    wrap.appendChild(this._quotaBarEl);
    wrap.appendChild(this._pasteRowEl);
    wrap.appendChild(this._errStripEl);
    return wrap;
  };

  FloatingHud.prototype._buildPayPanel = function _buildPayPanel(doc, lang) {
    const pay = createEl(doc, "div", "dc-pay-panel dc-pay-card dc-scroll dc-hidden");

    // Header
    const hdr = createEl(doc, "div", "dc-pay-hdr");
    const hdrText = createEl(doc, "div");
    this._payTitleEl = createEl(doc, "div", "dc-pay-title", tr("payVipTitleNormal", lang));
    this._paySubEl = createEl(doc, "div", "dc-pay-sub", tr("payVipDescVn", lang, { limit: 5 }));
    hdrText.appendChild(this._payTitleEl);
    hdrText.appendChild(this._paySubEl);

    this._btnClosePay = createEl(doc, "button", "dc-close-btn");
    this._btnClosePay.type = "button";
    this._btnClosePay.setAttribute("data-action", "close-pay");
    setButtonIcon(doc, this._btnClosePay, "close");
    hdr.appendChild(hdrText);
    hdr.appendChild(this._btnClosePay);

    // 2-Tab Payment Method Switcher: Tab 1 (Default) = VietQR (20.000đ), Tab 2 = Apple Pay / Card ($3.99)
    const tabs = createEl(doc, "div", "dc-pay-tabs");
    tabs.setAttribute("role", "tablist");

    this._tabPayVn = createEl(doc, "button", "dc-pay-tab", tr("payMethodTabVn", lang));
    this._tabPayVn.type = "button";
    this._tabPayVn.setAttribute("role", "tab");
    this._tabPayVn.setAttribute("data-pay-tab", "vn");
    this._tabPayVn.setAttribute("data-selected", "true");
    this._tabPayVn.setAttribute("aria-selected", "true");

    this._tabPayIntl = createEl(doc, "button", "dc-pay-tab", tr("payMethodTabIntl", lang));
    this._tabPayIntl.type = "button";
    this._tabPayIntl.setAttribute("role", "tab");
    this._tabPayIntl.setAttribute("data-pay-tab", "intl");
    this._tabPayIntl.setAttribute("data-selected", "false");
    this._tabPayIntl.setAttribute("aria-selected", "false");

    tabs.appendChild(this._tabPayVn);
    tabs.appendChild(this._tabPayIntl);

    // =========================================================================
    // TAB 2 PANE: International Checkout (Polar — Apple Pay / Google Pay / Card $3.99)
    // =========================================================================
    this._payIntlPaneEl = createEl(doc, "div", "dc-intl-card dc-hidden");

    const badgesPill = createEl(doc, "div", "dc-intl-badges");
    badgesPill.appendChild(buildUiIconSvg(doc, "card"));
    this._intlBadgesTxtEl = createEl(doc, "span", null, tr("payIntlBadges", lang));
    badgesPill.appendChild(this._intlBadgesTxtEl);

    this._intlPriceLineEl = createEl(doc, "div", "dc-intl-price", tr("payIntlPriceLine", lang));
    this._intlPerksEl = createEl(doc, "div", "dc-intl-perks", tr("payIntlPerks", lang));

    this._btnIntlCheckout = createEl(
      doc,
      "button",
      "dc-cta-btn gold full",
      tr("payIntlCheckoutBtn", lang)
    );
    this._btnIntlCheckout.type = "button";
    this._btnIntlCheckout.setAttribute("data-action", "intl-checkout");

    const intlWaitRow = createEl(doc, "div", "dc-poll-row");
    intlWaitRow.appendChild(createEl(doc, "span", "dc-dot-live"));
    this._intlWaitLabelEl = createEl(doc, "span", null, tr("payIntlWaitHint", lang));
    intlWaitRow.appendChild(this._intlWaitLabelEl);

    const intlActions = createEl(doc, "div", "dc-pay-actions");
    this._btnVerifyIntl = createEl(doc, "button", "dc-ghost-btn", tr("payIntlCheckBtn", lang));
    this._btnVerifyIntl.type = "button";
    this._btnVerifyIntl.setAttribute("data-action", "intl-verify");
    this._btnDismissPayIntl = createEl(doc, "button", "dc-ghost-btn", tr("payLaterBtn", lang));
    this._btnDismissPayIntl.type = "button";
    intlActions.appendChild(this._btnVerifyIntl);
    intlActions.appendChild(this._btnDismissPayIntl);

    this._payIntlPaneEl.appendChild(badgesPill);
    this._payIntlPaneEl.appendChild(this._intlPriceLineEl);
    this._payIntlPaneEl.appendChild(this._intlPerksEl);
    this._payIntlPaneEl.appendChild(this._btnIntlCheckout);
    this._payIntlPaneEl.appendChild(intlWaitRow);
    this._payIntlPaneEl.appendChild(intlActions);

    // =========================================================================
    // TAB 1 PANE (DEFAULT): Vietnam Banking (VietQR 20.000đ / 30 days)
    // =========================================================================
    this._payVnPaneEl = createEl(doc, "div", "dc-vn-pane");

    const qrWrap = createEl(doc, "div", "dc-qr-wrap");
    this._qrSvgBoxEl = createEl(doc, "div", "dc-qr-svg-box dc-hidden");
    this._qrImgEl = createEl(doc, "img", "dc-qr-img dc-hidden");
    this._qrImgEl.alt = "VietQR";
    this._qrFallbackEl = createEl(
      doc,
      "div",
      "dc-warn dc-hidden",
      tr("payUnconfiguredVn", lang)
    );

    const txGrid = createEl(doc, "div", "dc-tx-grid");
    const rowAmount = createEl(doc, "div", "dc-tx-line");
    this._payRowAmountLblEl = createEl(doc, "span", null, tr("payRowAmount", lang));
    rowAmount.appendChild(this._payRowAmountLblEl);
    this._payAmountEl = createEl(doc, "span", "dc-val-highlight", tr("payAmountVn", lang));
    rowAmount.appendChild(this._payAmountEl);

    const rowBank = createEl(doc, "div", "dc-tx-line");
    this._payRowAccountLblEl = createEl(doc, "span", null, tr("payRowAccount", lang));
    rowBank.appendChild(this._payRowAccountLblEl);
    this._payBankEl = createEl(doc, "span", null, "---");
    rowBank.appendChild(this._payBankEl);

    const rowCode = createEl(doc, "div", "dc-tx-line");
    this._payRowMemoLblEl = createEl(doc, "span", null, tr("payRowMemo", lang));
    rowCode.appendChild(this._payRowMemoLblEl);
    const codeRight = createEl(doc, "div", "dc-inline-row");
    this._payCodeEl = createEl(doc, "span", "dc-tx-code", "DUCK------");
    this._btnCopyPayCode = createEl(doc, "button", "dc-ghost-btn", tr("payCopyBtn", lang));
    this._btnCopyPayCode.type = "button";
    codeRight.appendChild(this._payCodeEl);
    codeRight.appendChild(this._btnCopyPayCode);
    rowCode.appendChild(codeRight);

    txGrid.appendChild(rowAmount);
    txGrid.appendChild(rowBank);
    txGrid.appendChild(rowCode);

    qrWrap.appendChild(this._qrSvgBoxEl);
    qrWrap.appendChild(this._qrImgEl);
    qrWrap.appendChild(this._qrFallbackEl);
    qrWrap.appendChild(txGrid);

    const pollRow = createEl(doc, "div", "dc-poll-row");
    pollRow.appendChild(createEl(doc, "span", "dc-dot-live"));
    this._pollLabelEl = createEl(doc, "span", null, tr("payAutoWaitVn", lang));
    pollRow.appendChild(this._pollLabelEl);

    const vnActions = createEl(doc, "div", "dc-pay-actions");
    this._btnCheckPayNow = createEl(
      doc,
      "button",
      "dc-cta-btn gold",
      tr("payCheckNowVn", lang)
    );
    this._btnCheckPayNow.type = "button";
    this._btnDismissPay = createEl(doc, "button", "dc-ghost-btn", tr("payLaterBtn", lang));
    this._btnDismissPay.type = "button";
    vnActions.appendChild(this._btnCheckPayNow);
    vnActions.appendChild(this._btnDismissPay);

    this._payVnPaneEl.appendChild(qrWrap);
    this._payVnPaneEl.appendChild(pollRow);
    this._payVnPaneEl.appendChild(vnActions);

    pay.appendChild(hdr);
    pay.appendChild(tabs);
    pay.appendChild(this._payVnPaneEl);
    pay.appendChild(this._payIntlPaneEl);

    const redeemBox = createEl(doc, "div", "dc-redeem-box");
    this._redeemLblEl = createEl(doc, "div", "dc-redeem-lbl", tr("payRedeemLabel", lang));
    const redeemRow = createEl(doc, "div", "dc-redeem-row");
    this._redeemInputEl = createEl(doc, "input", "dc-redeem-input");
    this._redeemInputEl.type = "text";
    this._redeemInputEl.maxLength = 40;
    this._redeemInputEl.placeholder = tr("payRedeemPlaceholder", lang);
    this._redeemInputEl.setAttribute("autocomplete", "off");
    this._redeemInputEl.setAttribute("spellcheck", "false");
    this._btnRedeemCode = createEl(doc, "button", "dc-redeem-btn", tr("payRedeemBtn", lang));
    this._btnRedeemCode.type = "button";
    redeemRow.appendChild(this._redeemInputEl);
    redeemRow.appendChild(this._btnRedeemCode);
    this._redeemMsgEl = createEl(doc, "div", "dc-redeem-msg dc-hidden");
    redeemBox.appendChild(this._redeemLblEl);
    redeemBox.appendChild(redeemRow);
    redeemBox.appendChild(this._redeemMsgEl);
    pay.appendChild(redeemBox);
    return pay;
  };

  FloatingHud.prototype._populateOpeningSelects = function _populateOpeningSelects() {
    const doc = this._doc;
    const lang = this._getLang();
    const whiteList = getNormalizedOpenings("white", lang);
    const blackList = getNormalizedOpenings("black", lang);

    function fillSelect(selectEl, items, currentKey) {
      while (selectEl.firstChild) selectEl.removeChild(selectEl.firstChild);
      for (let i = 0; i < items.length; i++) {
        const opt = createEl(doc, "option", null, items[i].label);
        opt.value = items[i].key;
        if (items[i].key === currentKey) opt.selected = true;
        selectEl.appendChild(opt);
      }
      selectEl.value = currentKey || "";
    }

    fillSelect(this._whiteSelectEl, whiteList, this._settings.whiteOpeningKey || "");
    fillSelect(this._blackSelectEl, blackList, this._settings.blackOpeningKey || "");
    this._renderOpeningSearchResults();
  };

  FloatingHud.prototype._renderOpeningSearchResults = function _renderOpeningSearchResults() {
    const q = stripDiacritics(this._searchQuery).trim();
    const box = this._searchResultsEl;
    while (box.firstChild) box.removeChild(box.firstChild);

    if (!q) {
      box.classList.add("dc-hidden");
      return;
    }

    box.classList.remove("dc-hidden");
    const doc = this._doc;
    const lang = this._getLang();
    const whiteList = getNormalizedOpenings("white", lang);
    const blackList = getNormalizedOpenings("black", lang);
    const matches = [];

    for (let i = 0; i < whiteList.length; i++) {
      const it = whiteList[i];
      if (!it.key) continue;
      if (stripDiacritics(it.label + " " + it.key).indexOf(q) !== -1) {
        matches.push({ side: "white", key: it.key, label: it.label });
      }
    }
    for (let i = 0; i < blackList.length; i++) {
      const it = blackList[i];
      if (!it.key) continue;
      if (stripDiacritics(it.label + " " + it.key).indexOf(q) !== -1) {
        matches.push({ side: "black", key: it.key, label: it.label });
      }
    }

    if (matches.length === 0) {
      box.appendChild(
        createEl(
          doc,
          "div",
          "dc-filter-empty",
          lang === "vi" ? "Không tìm thấy khai cuộc phù hợp" : "No matching opening found"
        )
      );
      return;
    }

    const self = this;
    const whitePrefix = tr("sideWhite", lang) + ": ";
    const blackPrefix = tr("sideBlack", lang) + ": ";

    for (let i = 0; i < matches.length; i++) {
      const m = matches[i];
      const isSelected =
        m.side === "white"
          ? this._settings.whiteOpeningKey === m.key
          : this._settings.blackOpeningKey === m.key;

      const btn = createEl(doc, "button", "dc-filter-item");
      btn.type = "button";
      btn.setAttribute("data-picked", isSelected ? "true" : "false");

      const badge = createEl(doc, "span", "dc-piece-icon");
      badge.setAttribute("data-side", m.side);
      badge.appendChild(buildChessPawnSvg(doc, m.side));
      btn.appendChild(badge);

      const prefix = m.side === "white" ? whitePrefix : blackPrefix;
      const nameSpan = createEl(doc, "span", null, prefix + m.label);
      nameSpan.style.overflow = "hidden";
      nameSpan.style.textOverflow = "ellipsis";
      nameSpan.style.whiteSpace = "nowrap";
      btn.appendChild(nameSpan);

      btn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        const patch =
          m.side === "white" ? { whiteOpeningKey: m.key } : { blackOpeningKey: m.key };
        self._searchQuery = "";
        self._searchInputEl.value = "";
        self._commitSettingsPatch(patch);
      });

      box.appendChild(btn);
    }
  };

  FloatingHud.prototype._showHoverTooltip = function _showHoverTooltip(anchorEl, text, autoHideMs) {
    if (!this._tooltipEl || !anchorEl || !text) return;
    if (this._tipTimer) {
      clearTimeout(this._tipTimer);
      this._tipTimer = null;
    }
    this._tooltipEl.textContent = text;
    this._tooltipEl.classList.remove("dc-hidden");
    const anchorRect = anchorEl.getBoundingClientRect();
    const cardRect = this._cardEl ? this._cardEl.getBoundingClientRect() : anchorRect;
    const tipRect = this._tooltipEl.getBoundingClientRect();
    const vw = root.innerWidth || 1024;
    const tipW = tipRect.width > 10 ? tipRect.width : 210;
    const tipH = tipRect.height > 10 ? tipRect.height : 30;

    let left = anchorRect.left + anchorRect.width / 2 - tipW / 2;
    left = clamp(left, 8, Math.max(8, vw - tipW - 8));

    let top = anchorRect.top - tipH - 7;
    if (top < 6) {
      if (this._panelOpen && anchorEl === this._quickSpeedBtn && cardRect.left >= tipW + 14) {
        left = cardRect.left - tipW - 8;
        top = Math.max(8, anchorRect.top - 4);
      } else {
        top = anchorRect.bottom + 7;
      }
    }

    this._tooltipEl.style.left = left.toFixed(1) + "px";
    this._tooltipEl.style.top = top.toFixed(1) + "px";
    this._tooltipEl.setAttribute("data-show", "true");

    if (autoHideMs && autoHideMs > 0) {
      const self = this;
      this._tipTimer = setTimeout(function () {
        self._tipTimer = null;
        self._hideHoverTooltip();
      }, autoHideMs);
    }
  };

  FloatingHud.prototype._hideHoverTooltip = function _hideHoverTooltip() {
    if (this._tipTimer) {
      clearTimeout(this._tipTimer);
      this._tipTimer = null;
    }
    if (!this._tooltipEl) return;
    this._tooltipEl.setAttribute("data-show", "false");
    this._tooltipEl.classList.add("dc-hidden");
  };

  FloatingHud.prototype._cycleSpeedMode = function _cycleSpeedMode() {
    const cur = this._settings.speedMode || "normal";
    const idx = SPEED_ORDER.indexOf(cur);
    const next = SPEED_ORDER[(idx + 1) % SPEED_ORDER.length];
    this._commitSettingsPatch({ speedMode: next });
  };

  FloatingHud.prototype._toggleLanguage = function _toggleLanguage() {
    const curLang = this._getLang();
    const nextLang = curLang === "vi" ? "en" : "vi";
    this._emitSettingsChange({ lang: nextLang });
  };

  FloatingHud.prototype._bindEvents = function _bindEvents() {
    const self = this;

    // 1-Click Quick Speed Switcher on Main Pill + Instant Localized Hover Tooltip
    this._quickSpeedBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (self._suppressNextClick) return;
      self._cycleSpeedMode();
      const meta = getSpeedMeta(self._settings.speedMode, self._getLang());
      self._showHoverTooltip(self._quickSpeedBtn, meta.pillTooltip, 1600);
    });
    this._quickSpeedBtn.addEventListener("mouseenter", function () {
      const meta = getSpeedMeta(self._settings.speedMode, self._getLang());
      self._showHoverTooltip(self._quickSpeedBtn, meta.pillTooltip);
    });
    this._quickSpeedBtn.addEventListener("mouseleave", function () {
      self._hideHoverTooltip();
    });

    // 3-Speed Segmented Buttons in Settings Panel + Instant Localized Hover Descriptions
    [
      [this._speedFastBtn, "fast"],
      [this._speedNormalBtn, "normal"],
      [this._speedSlowBtn, "slow"]
    ].forEach(function (pair) {
      const btn = pair[0];
      const speedKey = pair[1];
      btn.addEventListener("click", function () {
        self._commitSettingsPatch({ speedMode: speedKey });
      });
      btn.addEventListener("mouseenter", function () {
        const meta = getSpeedMeta(speedKey, self._getLang());
        self._speedHintEl.textContent = meta.shortDesc;
        self._showHoverTooltip(btn, meta.tooltip);
      });
      btn.addEventListener("mouseleave", function () {
        const curMeta = getSpeedMeta(self._settings.speedMode, self._getLang());
        self._speedHintEl.textContent = curMeta.shortDesc;
        self._hideHoverTooltip();
      });
    });

    // Header Action Buttons (VI/EN toggle + Eye + Sync + Gear + Collapse)
    this._btnLang.addEventListener("click", function (e) {
      e.stopPropagation();
      if (self._suppressNextClick) return;
      self._toggleLanguage();
    });

    this._btnArrows.addEventListener("click", function (e) {
      e.stopPropagation();
      if (self._suppressNextClick) return;
      self._commitSettingsPatch({ showArrows: !self._settings.showArrows });
    });

    this._btnSync.addEventListener("click", function (e) {
      e.stopPropagation();
      if (self._suppressNextClick) return;
      self._triggerSyncPulse();
      if (self._onSync) self._onSync();
    });

    this._btnGear.addEventListener("click", function (e) {
      e.stopPropagation();
      if (self._suppressNextClick) return;
      self.toggleSettingsPanel();
    });

    this._btnCollapse.addEventListener("click", function (e) {
      e.stopPropagation();
      if (self._suppressNextClick) return;
      self.setCollapsed(true);
    });

    // Collapsed bubble tap to expand
    this._bubbleWrapEl.addEventListener("click", function (e) {
      e.stopPropagation();
      if (self._suppressNextClick) return;
      self.setCollapsed(false);
    });

    // Drag handling on Pill header & Collapsed Bubble with touchSlop = 7px
    this._attachDragSurface(this._pillEl);
    this._attachDragSurface(this._bubbleWrapEl);

    // Settings controls
    this._eloSliderEl.addEventListener("input", function () {
      const val = Number(self._eloSliderEl.value) || 2600;
      self._eloLabelEl.textContent = val >= 3200 ? tr("eloMaxVal", self._getLang()) : String(val);
    });
    this._eloSliderEl.addEventListener("change", function () {
      const val = clamp(Number(self._eloSliderEl.value) || 2600, 800, 3200);
      self._commitSettingsPatch({ elo: val });
    });

    this._segMyTurnBtn.addEventListener("click", function () {
      self._commitSettingsPatch({ sideMode: "my_turn" });
    });
    this._segBothBtn.addEventListener("click", function () {
      self._commitSettingsPatch({ sideMode: "both" });
    });

    this._whiteSelectEl.addEventListener("change", function () {
      self._commitSettingsPatch({ whiteOpeningKey: self._whiteSelectEl.value || "" });
    });
    this._blackSelectEl.addEventListener("change", function () {
      self._commitSettingsPatch({ blackOpeningKey: self._blackSelectEl.value || "" });
    });

    this._searchInputEl.addEventListener("input", function () {
      self._searchQuery = self._searchInputEl.value || "";
      self._renderOpeningSearchResults();
    });

    ["keydown", "keyup", "keypress"].forEach(function (evtName) {
      self._searchInputEl.addEventListener(evtName, function (ev) {
        if (evtName === "keydown" && ev.key === "Escape") {
          self._searchQuery = "";
          self._searchInputEl.value = "";
          self._renderOpeningSearchResults();
          self._searchInputEl.blur();
        }
        ev.stopPropagation();
      });
    });

    this._chipArrows.addEventListener("click", function () {
      self._commitSettingsPatch({ showArrows: !self._settings.showArrows });
    });
    this._chipEval.addEventListener("click", function () {
      self._commitSettingsPatch({ showEvalBar: !self._settings.showEvalBar });
    });
    this._chipPremove.addEventListener("click", function () {
      self._commitSettingsPatch({ showPremove: !self._settings.showPremove });
    });

    this._opacitySliderEl.addEventListener("input", function () {
      const op = clamp(Number(self._opacitySliderEl.value) || 88, 25, 100);
      self._opacityLabelEl.textContent = op + "%";
      self._commitSettingsPatch({ arrowOpacity: op });
    });

    // Auth, Quota & Dual-Checkout VIP Events (v2.8.0)
    const triggerLogin = function () {
      const curLang = self._getLang();
      const svc = self._getAuthService();
      if (svc && typeof svc.openLoginPopup === "function") {
        svc.openLoginPopup(curLang);
      } else if (self._onLoginClick) {
        self._onLoginClick(curLang);
      }
    };

    this._btnGuestLogin.addEventListener("click", function (e) {
      e.stopPropagation();
      triggerLogin();
    });

    this._btnGuestTokenToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      self._pasteDrawerOpen = !self._pasteDrawerOpen;
      self._pasteRowEl.classList.toggle("dc-hidden", !self._pasteDrawerOpen);
      if (self._pasteDrawerOpen) self._pasteInpEl.focus();
    });

    this._btnPrimaryQuota.addEventListener("click", function (e) {
      e.stopPropagation();
      const aq = (self._lastViewState && self._lastViewState.authQuota) || null;
      if (!aq || !aq.authenticated) {
        triggerLogin();
      } else if (self._onOpenUpgrade) {
        self._onOpenUpgrade();
      } else {
        const svc = self._getAuthService();
        if (svc && typeof svc.setUpgradeModalOpen === "function") {
          svc.setUpgradeModalOpen(true);
        }
      }
    });

    this._btnSecondaryQuota.addEventListener("click", function (e) {
      e.stopPropagation();
      const aq = (self._lastViewState && self._lastViewState.authQuota) || null;
      if (!aq || !aq.authenticated) {
        self._pasteDrawerOpen = !self._pasteDrawerOpen;
        self._pasteRowEl.classList.toggle("dc-hidden", !self._pasteDrawerOpen);
        if (self._pasteDrawerOpen) self._pasteInpEl.focus();
      } else if (self._onCheckPayment) {
        self._onCheckPayment();
      }
    });

    this._btnApplyPaste.addEventListener("click", function (e) {
      e.stopPropagation();
      const val = (self._pasteInpEl.value || "").trim();
      if (!val) return;
      if (self._onPasteToken) {
        self._onPasteToken(val);
      } else {
        const svc = self._getAuthService();
        if (svc && typeof svc.applyManualToken === "function") {
          svc.applyManualToken(val);
        }
      }
      self._pasteInpEl.value = "";
      self._pasteDrawerOpen = false;
      self._pasteRowEl.classList.add("dc-hidden");
    });

    ["keydown", "keyup", "keypress"].forEach(function (evtName) {
      self._pasteInpEl.addEventListener(evtName, function (ev) {
        if (evtName === "keydown" && ev.key === "Enter") {
          ev.preventDefault();
          self._btnApplyPaste.click();
        } else if (evtName === "keydown" && ev.key === "Escape") {
          self._pasteDrawerOpen = false;
          self._pasteRowEl.classList.add("dc-hidden");
        }
        ev.stopPropagation();
      });
    });

    this._btnRetryQuota.addEventListener("click", function (e) {
      e.stopPropagation();
      if (self._onCheckPayment) {
        self._onCheckPayment();
      } else {
        const svc = self._getAuthService();
        if (svc && typeof svc.refreshQuotaStatus === "function") {
          svc.refreshQuotaStatus(false);
        }
      }
    });

    this._btnLogout.addEventListener("click", function (e) {
      e.stopPropagation();
      const aq = (self._lastViewState && self._lastViewState.authQuota) || null;
      if (!aq || !aq.authenticated) {
        triggerLogin();
        return;
      }
      if (self._onLogoutClick) {
        self._onLogoutClick();
      } else {
        const svc = self._getAuthService();
        if (svc && typeof svc.logout === "function") {
          svc.logout();
        }
      }
    });

    // Dual-Payment Tab Switcher
    this._tabPayIntl.addEventListener("click", function (e) {
      e.stopPropagation();
      self._userPickedPayMode = "intl";
      self._refreshHudText();
    });

    this._tabPayVn.addEventListener("click", function (e) {
      e.stopPropagation();
      self._userPickedPayMode = "vn";
      self._refreshHudText();
    });

    // International Checkout & Verify Actions
    this._btnIntlCheckout.addEventListener("click", function (e) {
      e.stopPropagation();
      const curLang = self._getLang();
      const svc = self._getAuthService();
      if (svc && typeof svc.openInternationalCheckout === "function") {
        svc.openInternationalCheckout(curLang);
      } else if (self._onInternationalCheckout) {
        self._onInternationalCheckout(curLang);
      }
    });

    this._btnVerifyIntl.addEventListener("click", function (e) {
      e.stopPropagation();
      self._intlWaitLabelEl.textContent = tr("payCheckingBtn", self._getLang());
      const svc = self._getAuthService();
      if (svc && typeof svc.verifyInternationalCheckout === "function") {
        svc.verifyInternationalCheckout();
      } else if (self._onCheckPayment) {
        self._onCheckPayment();
      }
    });

    const closeUpgradeModal = function (e) {
      if (e) e.stopPropagation();
      if (self._onCloseUpgrade) {
        self._onCloseUpgrade();
      } else {
        const svc = self._getAuthService();
        if (svc && typeof svc.setUpgradeModalOpen === "function") {
          svc.setUpgradeModalOpen(false);
        }
      }
    };

    this._btnClosePay.addEventListener("click", closeUpgradeModal);
    this._btnDismissPay.addEventListener("click", closeUpgradeModal);
    this._btnDismissPayIntl.addEventListener("click", closeUpgradeModal);

    const submitRedeemCode = function () {
      const lang = self._getLang();
      const rawCode = String(self._redeemInputEl.value || "").trim();
      if (!rawCode) {
        self._redeemMsgEl.textContent = tr("payRedeemEmpty", lang);
        self._redeemMsgEl.removeAttribute("data-ok");
        self._redeemMsgEl.classList.remove("dc-hidden");
        return;
      }
      const svc = self._getAuthService();
      if (!svc || typeof svc.redeemActivationCode !== "function") return;
      self._btnRedeemCode.disabled = true;
      self._btnRedeemCode.textContent = tr("payRedeemBusy", lang);
      self._redeemMsgEl.classList.add("dc-hidden");
      svc
        .redeemActivationCode(rawCode)
        .then(function (res) {
          self._btnRedeemCode.disabled = false;
          self._btnRedeemCode.textContent = tr("payRedeemBtn", self._getLang());
          if (res && res.ok) {
            self._redeemInputEl.value = "";
            self._redeemMsgEl.classList.add("dc-hidden");
            self.celebrateVipUnlock();
            if (typeof svc.setUpgradeModalOpen === "function") {
              svc.setUpgradeModalOpen(false);
            }
          } else {
            self._redeemMsgEl.textContent = (res && res.error) || tr("payRedeemErr", self._getLang());
            self._redeemMsgEl.removeAttribute("data-ok");
            self._redeemMsgEl.classList.remove("dc-hidden");
          }
        })
        .catch(function () {
          self._btnRedeemCode.disabled = false;
          self._btnRedeemCode.textContent = tr("payRedeemBtn", self._getLang());
          self._redeemMsgEl.textContent = tr("payRedeemErr", self._getLang());
          self._redeemMsgEl.removeAttribute("data-ok");
          self._redeemMsgEl.classList.remove("dc-hidden");
        });
    };

    this._btnRedeemCode.addEventListener("click", function (e) {
      e.stopPropagation();
      submitRedeemCode();
    });
    this._redeemInputEl.addEventListener("keydown", function (e) {
      e.stopPropagation();
      if (e.key === "Enter") {
        e.preventDefault();
        submitRedeemCode();
      }
    });

    this._btnCheckPayNow.addEventListener("click", function (e) {
      e.stopPropagation();
      self._pollLabelEl.textContent = tr("payCheckingBtn", self._getLang());
      if (self._onCheckPayment) {
        self._onCheckPayment();
      } else {
        const svc = self._getAuthService();
        if (svc && typeof svc.refreshQuotaStatus === "function") {
          svc.refreshQuotaStatus(false);
        }
      }
    });

    this._btnCopyPayCode.addEventListener("click", function (e) {
      e.stopPropagation();
      const codeText = self._payCodeEl.textContent || "";
      if (codeText && root.navigator && root.navigator.clipboard && root.navigator.clipboard.writeText) {
        root.navigator.clipboard.writeText(codeText).then(function () {
          self._btnCopyPayCode.textContent = "\u2713 " + tr("payCopiedBtn", self._getLang());
          setTimeout(function () {
            self._btnCopyPayCode.textContent = tr("payCopyBtn", self._getLang());
          }, 1800);
        });
      }
    });

    // Window resize / orientationchange re-clamping
    this._onResizeBound = function () {
      self._applyPosition();
    };
    root.addEventListener("resize", this._onResizeBound, { passive: true });

    // PC Keyboard Shortcuts: Alt+A (Arrows), Alt+S (Speed), Alt+H (Collapse), Alt+R (Sync)
    if (this._enableShortcuts) {
      this._onKeyDownBound = function (e) {
        if (e.defaultPrevented || !e.altKey || e.ctrlKey || e.metaKey) return;
        const active = self._doc.activeElement;
        if (
          active &&
          active !== self.hostEl &&
          (active.tagName === "INPUT" ||
            active.tagName === "TEXTAREA" ||
            active.tagName === "SELECT" ||
            active.isContentEditable)
        ) {
          return;
        }

        const code = (e.code || "").toLowerCase();
        const key = (e.key || "").toLowerCase();
        if (code === "keya" || key === "a") {
          e.preventDefault();
          self._commitSettingsPatch({ showArrows: !self._settings.showArrows });
        } else if (code === "keys" || key === "s") {
          e.preventDefault();
          self._cycleSpeedMode();
        } else if (code === "keyh" || key === "h") {
          e.preventDefault();
          self.setCollapsed(!self._settings.collapsed);
        } else if (code === "keyr" || key === "r") {
          e.preventDefault();
          self._triggerSyncPulse();
          if (self._onSync) self._onSync();
        }
      };
      root.addEventListener("keydown", this._onKeyDownBound);
    }
  };

  FloatingHud.prototype._attachDragSurface = function _attachDragSurface(surfaceEl) {
    const self = this;

    surfaceEl.addEventListener("pointerdown", function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      const hudRect = self.hudRoot.getBoundingClientRect();
      self._dragState = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        originLeft: hudRect.left,
        originTop: hudRect.top,
        dragging: false,
        surface: surfaceEl
      };
      self._suppressNextClick = false;
    });

    root.addEventListener(
      "pointermove",
      function (e) {
        const st = self._dragState;
        if (!st || st.pointerId !== e.pointerId) return;

        const dx = e.clientX - st.startX;
        const dy = e.clientY - st.startY;

        if (!st.dragging) {
          if (Math.hypot(dx, dy) < TOUCH_SLOP_PX) return;
          st.dragging = true;
          self._suppressNextClick = true;
          if (typeof st.surface.setPointerCapture === "function") {
            try {
              st.surface.setPointerCapture(e.pointerId);
            } catch (_) {}
          }
        }

        e.preventDefault();
        const clamped = self._clampHudCoords(st.originLeft + dx, st.originTop + dy);
        self.hudRoot.style.left = clamped.left.toFixed(1) + "px";
        self.hudRoot.style.top = clamped.top.toFixed(1) + "px";
        self.hudRoot.style.right = "auto";
      },
      { passive: false }
    );

    function finishPointer(e) {
      const st = self._dragState;
      if (!st || st.pointerId !== e.pointerId) return;
      self._dragState = null;

      if (st.dragging) {
        if (typeof st.surface.releasePointerCapture === "function") {
          try {
            st.surface.releasePointerCapture(e.pointerId);
          } catch (_) {}
        }
        const rect = self.hudRoot.getBoundingClientRect();
        const vw = root.innerWidth || 375;
        const freeX = Math.max(1, vw - rect.width);
        const hudPos = {
          xRatio: clamp(rect.left / freeX, 0, 1),
          yPx: Math.round(rect.top)
        };
        self._commitSettingsPatch({ hudPos: hudPos }, true);

        setTimeout(function () {
          self._suppressNextClick = false;
        }, 60);
      }
    }

    root.addEventListener("pointerup", finishPointer);
    root.addEventListener("pointercancel", finishPointer);
  };

  FloatingHud.prototype._readSafeAreaInsets = function _readSafeAreaInsets() {
    let top = 0;
    let bottom = 0;
    if (this._safeProbeEl && typeof root.getComputedStyle === "function") {
      try {
        const cs = root.getComputedStyle(this._safeProbeEl);
        top = parseFloat(cs.paddingTop || "0") || 0;
        bottom = parseFloat(cs.paddingBottom || "0") || 0;
      } catch (_) {}
    }
    return { top: top, bottom: bottom };
  };

  FloatingHud.prototype._clampHudCoords = function _clampHudCoords(left, top) {
    const vw = root.innerWidth || 375;
    const vh = root.innerHeight || 667;
    const safe = this._readSafeAreaInsets();
    const rect = this.hudRoot.getBoundingClientRect();
    const w = rect.width > 20 ? rect.width : this._settings.collapsed ? 48 : Math.min(350, vw - 16);
    const h = rect.height > 20 ? rect.height : 48;

    const minX = 6;
    const maxX = Math.max(minX, vw - w - 6);
    const minY = Math.max(6, safe.top + 4);
    const maxY = Math.max(minY, vh - h - Math.max(6, safe.bottom + 4));

    return {
      left: clamp(left, minX, maxX),
      top: clamp(top, minY, maxY)
    };
  };

  FloatingHud.prototype._applyPosition = function _applyPosition(boardRectHint) {
    const vw = root.innerWidth || 375;
    const vh = root.innerHeight || 667;
    const safe = this._readSafeAreaInsets();
    const saved = this._settings.hudPos;
    const hudRect = this.hudRoot.getBoundingClientRect();
    const w = hudRect.width > 20 ? hudRect.width : this._settings.collapsed ? 48 : Math.min(368, vw - 16);
    const h = hudRect.height > 20 ? hudRect.height : 46;

    let targetLeft;
    let targetTop;

    if (saved && typeof saved === "object") {
      if (typeof saved.xRatio === "number" && typeof saved.yPx === "number") {
        targetLeft = saved.xRatio * Math.max(1, vw - w);
        targetTop = saved.yPx;
      } else if (typeof saved.left === "number" && typeof saved.top === "number") {
        targetLeft = saved.left;
        targetTop = saved.top;
      }
    }

    if (targetLeft === undefined || targetTop === undefined) {
      if (vw <= 768) {
        targetLeft = 8;
        targetTop = Math.max(8, safe.top + 6);
        if (boardRectHint && boardRectHint.width >= 120) {
          const overlapsTop = targetTop + h > boardRectHint.top && targetTop < boardRectHint.bottom;
          if (overlapsTop && vh - boardRectHint.bottom >= h + 16) {
            targetTop = boardRectHint.bottom + 8;
          }
        }
      } else {
        targetLeft = vw - w - 18;
        targetTop = 14;
      }
    }

    const clamped = this._clampHudCoords(targetLeft, targetTop);
    this.hudRoot.style.left = clamped.left.toFixed(1) + "px";
    this.hudRoot.style.top = clamped.top.toFixed(1) + "px";
    this.hudRoot.style.right = "auto";
  };

  FloatingHud.prototype._triggerSyncPulse = function _triggerSyncPulse() {
    const btn = this._btnSync;
    btn.classList.remove("dc-spinning");
    void btn.offsetWidth;
    btn.classList.add("dc-spinning");
  };

  FloatingHud.prototype._commitSettingsPatch = function _commitSettingsPatch(patch, skipPositionReset) {
    const next = Object.assign({}, this._settings, patch || {});
    if (typeof NS.saveSettings === "function") {
      this._settings = NS.saveSettings(next);
    } else {
      this._settings = next;
    }
    this._syncControlsFromSettings();
    if (!skipPositionReset) {
      this._applyPosition();
    }
    this._refreshHudText();
    if (this._onSettingsChange) {
      this._onSettingsChange(Object.assign({}, this._settings), patch || {});
    }
  };

  FloatingHud.prototype._emitSettingsChange = FloatingHud.prototype._commitSettingsPatch;

  FloatingHud.prototype._applyStaticTranslations = function _applyStaticTranslations(lang) {
    const s = this._settings;

    // Header action tooltips & language badge
    this._btnLang.textContent = lang.toUpperCase();
    this._btnLang.setAttribute("data-lang", lang);
    this._btnLang.title = tr("langSwitchTitle", lang);
    this._btnLang.setAttribute("aria-label", tr("langSwitchTitle", lang));

    const arrowTip = tr(s.showArrows ? "toggleArrowsHide" : "toggleArrowsShow", lang);
    this._btnArrows.title = arrowTip;
    this._btnArrows.setAttribute("aria-label", arrowTip);

    const syncTip = tr("resyncTitle", lang);
    this._btnSync.title = syncTip;
    this._btnSync.setAttribute("aria-label", syncTip);

    const gearTip = tr("settingsTitle", lang);
    this._btnGear.title = gearTip;
    this._btnGear.setAttribute("aria-label", gearTip);

    const collapseTip = tr("collapseTitle", lang);
    this._btnCollapse.title = collapseTip;
    this._btnCollapse.setAttribute("aria-label", collapseTip);

    // Group 1: Engine Configuration
    this._groupEngineHdrEl.textContent = tr("groupEngine", lang);
    this._speedLabelEl.textContent = tr("speedLabel", lang);

    const fastMeta = getSpeedMeta("fast", lang);
    const normMeta = getSpeedMeta("normal", lang);
    const slowMeta = getSpeedMeta("slow", lang);
    setIconLabelContent(this._doc, this._speedFastBtn, fastMeta.icon, fastMeta.label);
    this._speedFastBtn.setAttribute("aria-label", fastMeta.tooltip);
    setIconLabelContent(this._doc, this._speedNormalBtn, normMeta.icon, normMeta.label);
    this._speedNormalBtn.setAttribute("aria-label", normMeta.tooltip);
    setIconLabelContent(this._doc, this._speedSlowBtn, slowMeta.icon, slowMeta.label);
    this._speedSlowBtn.setAttribute("aria-label", slowMeta.tooltip);

    this._eloTitleEl.textContent = tr("eloTitle", lang);
    this._eloSliderEl.setAttribute("aria-label", tr("eloTitle", lang));
    this._sideModeTitleEl.textContent = tr("sideModeLabel", lang);
    this._segMyTurnBtn.textContent = tr("sideModeMine", lang);
    this._segBothBtn.textContent = tr("sideModeBoth", lang);

    // Group 2: Opening Repertoire
    this._groupOpeningHdrEl.textContent = tr("groupOpening", lang);
    this._searchInputEl.placeholder = tr("openingSearchPlaceholder", lang);
    this._searchInputEl.setAttribute("aria-label", tr("groupOpening", lang));
    this._whiteSideTagTxtEl.textContent = tr("sideWhite", lang);
    this._whiteSelectEl.setAttribute("aria-label", tr("sideWhite", lang));
    this._blackSideTagTxtEl.textContent = tr("sideBlack", lang);
    this._blackSelectEl.setAttribute("aria-label", tr("sideBlack", lang));
    this._warningBannerEl.textContent =
      lang === "vi"
        ? "\u26A0 Cảnh báo Gambit Mạo Hiểm / Troll: Khai cuộc đang chọn chủ động thí quân hoặc đi Vua sớm — cân nhắc kỹ khi đấu xếp hạng!"
        : "\u26A0 Risky / Troll Gambit Warning: This repertoire intentionally sacrifices material or moves the King early — use caution in rated games!";

    // Group 3: Board Overlays
    this._groupDisplayHdrEl.textContent = tr("groupDisplay", lang);
    this._chipArrowsLbl.textContent = tr("chipArrows", lang);
    this._chipEvalLbl.textContent = tr("chipEval", lang);
    this._chipPremoveLbl.textContent = tr("chipPremove", lang);
    this._opacityTitleEl.textContent = tr("opacityLabel", lang);
    this._opacitySliderEl.setAttribute("aria-label", tr("opacityLabel", lang));

    // Sticky Footer
    this._shortcutsEl.textContent = tr("shortcutsFooter", lang);

    // Auth Guest Card & Paste Drawer
    this._guestAuthTitleEl.textContent = tr("authCardTitle", lang);
    this._guestAuthDescEl.textContent = tr("authCardDesc", lang);
    this._btnGuestLogin.textContent = tr("authGoogleBtn", lang);
    this._btnGuestTokenToggle.textContent = tr("authTokenToggle", lang);
    this._pasteInpEl.placeholder = tr("authTokenPlaceholder", lang);
    this._btnApplyPaste.textContent = tr("authTokenApply", lang);
    this._btnRetryQuota.textContent = lang === "vi" ? "Thử lại" : "Retry";

    // Dual-Payment Card Static Labels
    const closePayTip = lang === "vi" ? "Đóng bảng nâng cấp" : "Close upgrade card";
    this._btnClosePay.title = closePayTip;
    this._btnClosePay.setAttribute("aria-label", closePayTip);
    this._tabPayIntl.textContent = tr("payMethodTabIntl", lang);
    this._tabPayVn.textContent = tr("payMethodTabVn", lang);
    this._intlBadgesTxtEl.textContent = tr("payIntlBadges", lang);
    this._intlPriceLineEl.textContent = tr("payIntlPriceLine", lang);
    this._intlPerksEl.textContent = tr("payIntlPerks", lang);
    this._btnVerifyIntl.textContent = tr("payIntlCheckBtn", lang);
    this._btnDismissPayIntl.textContent = tr("payLaterBtn", lang);

    this._qrFallbackEl.textContent = tr("payUnconfiguredVn", lang);
    this._payRowAmountLblEl.textContent = tr("payRowAmount", lang);
    this._payRowAccountLblEl.textContent = tr("payRowAccount", lang);
    this._payRowMemoLblEl.textContent = tr("payRowMemo", lang);
    this._btnCopyPayCode.textContent = tr("payCopyBtn", lang);
    this._btnCheckPayNow.textContent = tr("payCheckNowVn", lang);
    this._btnDismissPay.textContent = tr("payLaterBtn", lang);
    if (this._redeemLblEl) this._redeemLblEl.textContent = tr("payRedeemLabel", lang);
    if (this._redeemInputEl) this._redeemInputEl.placeholder = tr("payRedeemPlaceholder", lang);
    if (this._btnRedeemCode && !this._btnRedeemCode.disabled) {
      this._btnRedeemCode.textContent = tr("payRedeemBtn", lang);
    }
  };

  FloatingHud.prototype._syncControlsFromSettings = function _syncControlsFromSettings() {
    const s = this._settings;
    const lang = this._getLang();

    this._applyStaticTranslations(lang);

    // Collapsed vs Expanded
    if (s.collapsed) {
      this._cardEl.classList.add("dc-hidden");
      this._bubbleWrapEl.classList.remove("dc-hidden");
    } else {
      this._bubbleWrapEl.classList.add("dc-hidden");
      this._cardEl.classList.remove("dc-hidden");
    }

    // Eye button state
    if (s.showArrows) {
      this._btnArrows.setAttribute("data-active", "true");
      this._btnArrows.removeAttribute("data-muted");
      if (this._arrowsIconState !== "on") {
        this._arrowsIconState = "on";
        setButtonIcon(this._doc, this._btnArrows, "eye");
      }
    } else {
      this._btnArrows.removeAttribute("data-active");
      this._btnArrows.setAttribute("data-muted", "true");
      if (this._arrowsIconState !== "off") {
        this._arrowsIconState = "off";
        setButtonIcon(this._doc, this._btnArrows, "eye-off");
      }
    }

    this._btnGear.setAttribute("data-active", this._panelOpen ? "true" : "false");
    this._btnGear.setAttribute("aria-expanded", this._panelOpen ? "true" : "false");

    // Speed Mode (`fast` | `normal` | `slow`)
    const spd =
      s.speedMode === "fast" || s.speedMode === "slow" ? s.speedMode : "normal";
    const spdMeta = getSpeedMeta(spd, lang);
    this._speedFastBtn.setAttribute("data-selected", spd === "fast" ? "true" : "false");
    this._speedNormalBtn.setAttribute("data-selected", spd === "normal" ? "true" : "false");
    this._speedSlowBtn.setAttribute("data-selected", spd === "slow" ? "true" : "false");
    this._speedHintEl.textContent = spdMeta.shortDesc;

    const speedCacheKey = spd + ":" + lang;
    if (this._quickSpeedState !== speedCacheKey) {
      this._quickSpeedState = speedCacheKey;
      setIconLabelContent(this._doc, this._quickSpeedBtn, spdMeta.icon, spdMeta.pillLabel);
    }
    this._quickSpeedBtn.setAttribute("data-speed", spd);
    this._quickSpeedBtn.setAttribute("aria-label", spdMeta.pillTooltip);

    // ELO
    const elo = clamp(Number(s.elo) || 2600, 800, 3200);
    this._eloSliderEl.value = String(elo);
    this._eloLabelEl.textContent = elo >= 3200 ? tr("eloMaxVal", lang) : String(elo);

    // Side mode
    const isBoth = s.sideMode === "both";
    this._segMyTurnBtn.setAttribute("data-selected", isBoth ? "false" : "true");
    this._segBothBtn.setAttribute("data-selected", isBoth ? "true" : "false");

    // Openings & Risky Warning
    this._populateOpeningSelects();
    const risky =
      isRiskyOpeningKey(s.whiteOpeningKey) || isRiskyOpeningKey(s.blackOpeningKey);
    if (risky) {
      this._warningBannerEl.classList.remove("dc-hidden");
    } else {
      this._warningBannerEl.classList.add("dc-hidden");
    }

    // Display chips & opacity
    this._chipArrows.setAttribute("data-on", s.showArrows ? "true" : "false");
    this._chipArrows.setAttribute("aria-checked", s.showArrows ? "true" : "false");
    this._chipEval.setAttribute("data-on", s.showEvalBar ? "true" : "false");
    this._chipEval.setAttribute("aria-checked", s.showEvalBar ? "true" : "false");
    this._chipPremove.setAttribute("data-on", s.showPremove ? "true" : "false");
    this._chipPremove.setAttribute("aria-checked", s.showPremove ? "true" : "false");

    const op = clamp(Number(s.arrowOpacity) || 88, 25, 100);
    this._opacitySliderEl.value = String(op);
    this._opacityLabelEl.textContent = op + "%";
  };

  FloatingHud.prototype._refreshHudText = function _refreshHudText() {
    const lang = this._getLang();
    const st = this._lastViewState || {};
    const gs = st.gameState || {};
    const aq = st.authQuota || null;
    const gateCode = aq && aq.gateCode ? aq.gateCode : "ALLOWED";
    const suggestions = Array.isArray(st.suggestions) ? st.suggestions : [];
    const top1 = suggestions[0] || st.premove || null;

    const orientation = st.orientation || gs.orientation || "white";
    const isMyTurn =
      st.isMyTurn !== undefined
        ? Boolean(st.isMyTurn)
        : gs.isMyTurn !== undefined
        ? Boolean(gs.isMyTurn)
        : true;
    const isViewingHistory = Boolean(st.isViewingHistory || gs.isViewingHistory);

    // Side badge (Trắng / Đen <-> White / Black)
    this._setHeaderSideBadge(orientation === "black" ? "black" : "white", lang);

    // Evaluation badge
    const evalObj = st.evaluation || (top1 && top1.evaluation) || null;
    const evalFormatted = formatEvalBadge(evalObj);
    this._evalBadgeEl.textContent = evalFormatted.text;
    this._evalBadgeEl.setAttribute("data-tone", evalFormatted.tone);

    // Primary move line (respects Auth & Daily Quota gates, 100% bilingual)
    if (gateCode === "AUTH_REQUIRED") {
      this._mainMoveEl.textContent = tr("statusAuthRequired", lang);
      this._mainMoveEl.removeAttribute("data-cat");
    } else if (gateCode === "DAILY_LIMIT_REACHED") {
      this._mainMoveEl.textContent = tr("statusLimitReached", lang);
      this._mainMoveEl.setAttribute("data-cat", "PREMOVE");
    } else if (top1 && top1.move) {
      this._mainMoveEl.textContent = formatPrimaryMoveLine(top1, lang);
      this._mainMoveEl.setAttribute("data-cat", String(top1.category || "BEST").toUpperCase());
    } else if (st.isAnalyzing) {
      this._mainMoveEl.textContent = tr("statusCalculating", lang);
      this._mainMoveEl.removeAttribute("data-cat");
    } else if (!isMyTurn && this._settings.sideMode === "my_turn") {
      this._mainMoveEl.textContent = tr("statusWaitingOpponent", lang);
      this._mainMoveEl.removeAttribute("data-cat");
    } else {
      this._mainMoveEl.textContent =
        localizeDynamicStatus(st.statusText, lang) || tr("statusReady", lang);
      this._mainMoveEl.removeAttribute("data-cat");
    }

    // Secondary line (reason / alternative PV lines / localized status)
    const subParts = [];
    if (this._vipCelebrationUntil > Date.now()) {
      subParts.push(
        lang === "vi"
          ? "\uD83C\uDF89 Đã kích hoạt VIP thành công! Chơi không giới hạn"
          : "\uD83C\uDF89 VIP Unlimited unlocked! Enjoy unlimited daily games"
      );
    } else if (gateCode === "AUTH_REQUIRED") {
      subParts.push(tr("statusAuthSub", lang));
    } else if (gateCode === "DAILY_LIMIT_REACHED") {
      subParts.push(tr("statusLimitSub", lang));
    } else {
      if (isViewingHistory) {
        subParts.push(tr("statusReviewMode", lang));
      } else if (!this._settings.showArrows) {
        subParts.push(tr("statusPausedArrows", lang));
      }
      if (top1 && (top1.reason || String(top1.category || "").toUpperCase() === "BRILLIANT")) {
        const locReason = localizeDynamicReason(top1.reason, lang, top1.category);
        if (locReason) subParts.push(locReason);
      }
      if (suggestions.length > 1) {
        const alts = [];
        for (let i = 1; i < Math.min(3, suggestions.length); i++) {
          const alt = suggestions[i];
          if (!alt || !alt.move) continue;
          const altSan = alt.san || alt.move;
          const altEval = alt.evaluation ? " (" + formatEvalBadge(alt.evaluation).text + ")" : "";
          alts.push((i + 1) + ". " + altSan + altEval);
        }
        if (alts.length > 0) subParts.push(alts.join(" \u00B7 "));
      }
      if (subParts.length === 0) {
        if (!isMyTurn && this._settings.sideMode === "my_turn") {
          subParts.push(tr("statusWaitingOpponent", lang));
        } else if (st.statusText) {
          subParts.push(localizeDynamicStatus(st.statusText, lang));
        } else {
          const eloPart =
            this._settings.elo >= 3200
              ? tr("statusEloMax", lang)
              : "ELO " + this._settings.elo;
          subParts.push(eloPart + " \u00B7 " + tr("statusAutoSync", lang));
        }
      }
    }

    if (gateCode === "AUTH_REQUIRED" || gateCode === "DAILY_LIMIT_REACHED") {
      this._quickSpeedBtn.classList.add("dc-hidden");
    } else {
      this._quickSpeedBtn.classList.remove("dc-hidden");
    }
    const engTier = st.engineTier || "";
    const engDiag = st.engineDiag || "";
    if (this._engineDiagBadgeEl) {
      if (engTier && engTier.indexOf("wasm") !== -1) {
        this._engineDiagBadgeEl.textContent = "SF19 \u00B7 " + engTier.replace("wasm-", "");
        this._engineDiagBadgeEl.style.color = "#C1F178";
      } else if (engDiag) {
        this._engineDiagBadgeEl.textContent = "JS [" + engDiag + "]";
        this._engineDiagBadgeEl.style.color = "#FCA5A5";
      }
    }
    if (engTier === "fallback" && engDiag && gateCode === "ALLOWED") {
      subParts.unshift("\u26A0 JS [" + engDiag + "]");
    }
    this._subLineEl.textContent = subParts.join(" \u00B7 ");

    // Collapsed bubble mini badge
    if (gateCode === "AUTH_REQUIRED") {
      this._bubbleBadgeEl.textContent = "Login";
    } else if (gateCode === "DAILY_LIMIT_REACHED") {
      const lim = aq && aq.dailyLimit ? aq.dailyLimit : 5;
      this._bubbleBadgeEl.textContent = "0/" + lim;
    } else {
      this._bubbleBadgeEl.textContent = formatBubbleShortMove(top1, this._settings.showArrows, lang);
    }

    this._refreshAuthQuotaUi(aq, gateCode, lang);
  };

  FloatingHud.prototype.celebrateVipUnlock = function celebrateVipUnlock() {
    this._vipCelebrationUntil = Date.now() + 12000;
    this._refreshHudText();
  };

  FloatingHud.prototype._refreshAuthQuotaUi = function _refreshAuthQuotaUi(aq, gateCode, lang) {
    // Update sticky footer account box even if aq is null
    if (!aq || !aq.authenticated) {
      this._acctNameEl.textContent = tr("acctGuestName", lang);
      this._acctSubEl.textContent = tr("acctGuestSub", lang);
      this._btnLogout.textContent = tr("acctSignInBtn", lang);
    }

    if (!aq) {
      this._quotaWrapEl.classList.add("dc-hidden");
      this._payPanelEl.classList.add("dc-hidden");
      return;
    }

    // Error strip
    if (aq.errorText) {
      this._errTextEl.textContent = aq.errorText;
      this._errStripEl.classList.remove("dc-hidden");
    } else {
      this._errStripEl.classList.add("dc-hidden");
    }

    if (!aq.authenticated) {
      this._quotaWrapEl.classList.remove("dc-hidden");
      this._guestAuthCardEl.classList.remove("dc-hidden");
      this._quotaBarEl.classList.add("dc-hidden");
      this._guestAuthTitleEl.textContent = aq.loading
        ? tr("statusSyncingSession", lang)
        : tr("authCardTitle", lang);
      this._guestAuthDescEl.textContent = tr("authCardDesc", lang);
      this._btnGuestLogin.textContent = tr("authGoogleBtn", lang);
      this._btnGuestTokenToggle.textContent = tr("authTokenToggle", lang);
      this._payPanelEl.classList.add("dc-hidden");
      return;
    }

    // Authenticated user
    this._guestAuthCardEl.classList.add("dc-hidden");
    this._pasteDrawerOpen = false;
    this._pasteRowEl.classList.add("dc-hidden");

    const limit = Math.max(1, Number(aq.dailyLimit || 5));
    const left = Math.max(0, Number(aq.gamesLeftToday || 0));
    const u = aq.user || {};
    const nameStr = u.displayName || u.username || "DuckChess";
    const codeStr = u.publicCode ? " \u00B7 " + u.publicCode : "";
    this._acctNameEl.textContent = nameStr + codeStr;
    const vipRemainMs = aq.isVip && aq.vipUntilMs ? Math.max(0, Number(aq.vipUntilMs) - Date.now()) : 0;
    const shortVipText =
      aq.isVip && vipRemainMs > 0 && vipRemainMs < 24 * 3600_000
        ? (lang === "en"
            ? "VIP \u00B7 " + Math.max(1, Math.ceil(vipRemainMs / 60_000)) + "m left"
            : "VIP \u00B7 C\u00F2n " + Math.max(1, Math.ceil(vipRemainMs / 60_000)) + " ph\u00FAt")
        : "";
    this._acctSubEl.textContent = aq.isVip
      ? (shortVipText || tr("acctVipSub", lang, { days: aq.vipDaysLeft }))
      : tr("acctFreeSub", lang, { left: left, limit: limit });
    this._btnLogout.textContent = tr("acctSignOutBtn", lang);

    const isExhausted = !aq.isVip && gateCode === "DAILY_LIMIT_REACHED";

    if (aq.isVip) {
      this._quotaLeftEl.textContent = shortVipText || tr("quotaVipBadge", lang, { days: aq.vipDaysLeft });
      this._quotaLeftEl.setAttribute("data-vip", "true");
      this._quotaLeftEl.removeAttribute("data-low");
      this._quotaLeftEl.removeAttribute("data-empty");
      this._btnPrimaryQuota.textContent = tr("quotaVipUpgradeMore", lang);
      this._btnPrimaryQuota.classList.add("gold");
      this._btnSecondaryQuota.classList.add("dc-hidden");
    } else {
      this._quotaLeftEl.textContent =
        left > 0
          ? tr("quotaFreeLeft", lang, { left: left, limit: limit })
          : tr("quotaFreeExhausted", lang, { limit: limit });
      this._quotaLeftEl.removeAttribute("data-vip");
      if (left === 0) {
        this._quotaLeftEl.setAttribute("data-empty", "true");
        this._quotaLeftEl.removeAttribute("data-low");
      } else if (left === 1) {
        this._quotaLeftEl.setAttribute("data-low", "true");
        this._quotaLeftEl.removeAttribute("data-empty");
      } else {
        this._quotaLeftEl.removeAttribute("data-low");
        this._quotaLeftEl.removeAttribute("data-empty");
      }
      this._btnPrimaryQuota.textContent = tr("quotaUnlockVipBtn", lang);
      this._btnPrimaryQuota.classList.add("gold");
      this._btnSecondaryQuota.classList.add("dc-hidden");
    }

    if (isExhausted) {
      this._quotaBarEl.classList.remove("dc-hidden");
    } else {
      this._quotaBarEl.classList.add("dc-hidden");
    }

    const showPay = Boolean(aq.upgradeModalOpen);
    const hasVisibleQuotaChild = isExhausted || Boolean(aq.errorText);
    if (hasVisibleQuotaChild) {
      this._quotaWrapEl.classList.remove("dc-hidden");
    } else {
      this._quotaWrapEl.classList.add("dc-hidden");
    }

    if (!showPay) {
      this._payPanelEl.classList.add("dc-hidden");
      return;
    }

    // Dual-Payment VIP Upgrade Card (`intl` Polar Apple Pay / Card $3.99 + `vn` VietQR 20.000đ)
    this._payPanelEl.classList.remove("dc-hidden");
    const payMode = this._resolveActivePayMode(lang, aq);
    const isIntl = payMode === "intl";

    this._tabPayIntl.setAttribute("data-selected", isIntl ? "true" : "false");
    this._tabPayIntl.setAttribute("aria-selected", isIntl ? "true" : "false");
    this._tabPayVn.setAttribute("data-selected", isIntl ? "false" : "true");
    this._tabPayVn.setAttribute("aria-selected", isIntl ? "false" : "true");

    this._payIntlPaneEl.classList.toggle("dc-hidden", !isIntl);
    this._payVnPaneEl.classList.toggle("dc-hidden", isIntl);

    if (gateCode === "DAILY_LIMIT_REACHED" && !aq.isVip) {
      this._payTitleEl.textContent = tr("payVipTitleLimit", lang, { limit: limit });
    } else {
      this._payTitleEl.textContent = tr("payVipTitleNormal", lang);
    }
    this._paySubEl.textContent = isIntl
      ? tr("payVipDescIntl", lang, { limit: limit })
      : tr("payVipDescVn", lang, { limit: limit });

    // International Tab State
    this._btnIntlCheckout.textContent = aq.intlCheckoutOpening
      ? tr("payIntlOpeningBtn", lang)
      : tr("payIntlCheckoutBtn", lang);
    this._btnIntlCheckout.disabled = Boolean(aq.intlCheckoutOpening);
    this._intlWaitLabelEl.textContent = tr("payIntlWaitHint", lang);

    // VietQR Tab State
    const pay = aq.payment || {};
    this._payAmountEl.textContent = tr("payAmountVn", lang);
    this._payCodeEl.textContent = pay.transferContent || "DUCK------";
    const bankParts = [pay.bankId, pay.accountNo, pay.accountName].filter(Boolean);
    this._payBankEl.textContent =
      bankParts.length > 0 ? bankParts.join(" \u00B7 ") : "VietQR";

    const emvPayload = pay.configured ? buildVietQrEmvPayload(pay) : "";
    if (emvPayload) {
      if (this._lastQrPayload !== emvPayload) {
        this._lastQrPayload = emvPayload;
        while (this._qrSvgBoxEl.firstChild) this._qrSvgBoxEl.removeChild(this._qrSvgBoxEl.firstChild);
        const svgNode = buildQrSvgElement(this._doc, emvPayload);
        if (svgNode) {
          this._qrSvgBoxEl.appendChild(svgNode);
        }
      }
      this._qrSvgBoxEl.classList.remove("dc-hidden");
      this._qrImgEl.classList.add("dc-hidden");
      this._qrFallbackEl.classList.add("dc-hidden");
    } else if (pay.configured && isValidVietQrImageUrl(pay.qrImageUrl)) {
      this._qrSvgBoxEl.classList.add("dc-hidden");
      this._qrImgEl.classList.remove("dc-hidden");
      this._qrFallbackEl.classList.add("dc-hidden");
      if (this._lastQrUrl !== pay.qrImageUrl) {
        this._lastQrUrl = pay.qrImageUrl;
        this._qrImgEl.src = pay.qrImageUrl;
      }
    } else {
      this._qrSvgBoxEl.classList.add("dc-hidden");
      this._qrImgEl.removeAttribute("src");
      this._lastQrUrl = "";
      this._lastQrPayload = "";
      this._qrImgEl.classList.add("dc-hidden");
      this._qrFallbackEl.classList.remove("dc-hidden");
    }
    this._pollLabelEl.textContent = tr("payAutoWaitVn", lang);
  };

  FloatingHud.prototype.mount = function mount() {
    if (!this.hostEl.isConnected && this._mountTarget) {
      this._mountTarget.appendChild(this.hostEl);
    }
    return this;
  };

  FloatingHud.prototype.getOverlayRoot = function getOverlayRoot() {
    return this.overlayRoot;
  };

  FloatingHud.prototype.getHudRoot = function getHudRoot() {
    return this.hudRoot;
  };

  FloatingHud.prototype.getSettings = function getSettings() {
    return Object.assign({}, this._settings);
  };

  FloatingHud.prototype.setSettings = function setSettings(nextSettings, silent) {
    this._settings = Object.assign({}, NS.DEFAULT_SETTINGS || {}, nextSettings || {});
    this._syncControlsFromSettings();
    this._applyPosition();
    this._refreshHudText();
    if (!silent && this._onSettingsChange) {
      this._onSettingsChange(Object.assign({}, this._settings), nextSettings || {});
    }
  };

  FloatingHud.prototype.setCollapsed = function setCollapsed(collapsed) {
    const next = Boolean(collapsed);
    this._hideHoverTooltip();
    if (next && this._panelOpen) {
      this._panelOpen = false;
      this._panelEl.classList.add("dc-hidden");
    }
    this._commitSettingsPatch({ collapsed: next });
  };

  FloatingHud.prototype.toggleSettingsPanel = function toggleSettingsPanel(forceOpen) {
    this._panelOpen = forceOpen !== undefined ? Boolean(forceOpen) : !this._panelOpen;
    this._hideHoverTooltip();
    if (this._panelOpen) {
      this._populateOpeningSelects();
      this._panelEl.classList.remove("dc-hidden");
    } else {
      this._panelEl.classList.add("dc-hidden");
    }
    this._btnGear.setAttribute("data-active", this._panelOpen ? "true" : "false");
    this._btnGear.setAttribute("aria-expanded", this._panelOpen ? "true" : "false");
    this._applyPosition();
  };

  /**
   * Update HUD display with latest engine suggestions, evaluation, and game state.
   * @param {Object} viewState
   */
  FloatingHud.prototype.update = function update(viewState) {
    this._lastViewState = viewState || {};
    this._refreshHudText();
    if (!this._settings.hudPos && this._lastViewState.boardRect) {
      this._applyPosition(this._lastViewState.boardRect);
    }
  };

  FloatingHud.prototype.render = FloatingHud.prototype.update;
  FloatingHud.prototype.setState = FloatingHud.prototype.update;

  FloatingHud.prototype.destroy = function destroy() {
    this._hideHoverTooltip();
    if (this._onResizeBound) {
      root.removeEventListener("resize", this._onResizeBound);
    }
    if (this._onKeyDownBound) {
      root.removeEventListener("keydown", this._onKeyDownBound);
    }
    if (this.hostEl && this.hostEl.parentNode) {
      this.hostEl.parentNode.removeChild(this.hostEl);
    }
  };

  NS.FloatingHud = FloatingHud;
})(typeof globalThis !== "undefined" ? globalThis : window);

/* ==================== main.js ==================== */
/**
 * DuckChess Universal Browser Extension & iOS Safari Userscript
 * Main Orchestrator (`src/main.js`)
 *
 * Connects site DOM adapters (`ChessComAdapter` / `LichessAdapter`),
 * `GameStateSynchronizer`, 3-tier `EngineService`, `FloatingHud`, and `OverlayRenderer`.
 */
(function (root) {
  "use strict";

  const NS = (root.DuckChess = root.DuckChess || {});

  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  // Only run in top-level frame (never inside ad iframes or analytics frames)
  try {
    if (window.self !== window.top) return;
  } catch (_) {
    return;
  }

  if (window.__DUCKCHESS_UNIVERSAL_CONTROLLER__) {
    try {
      window.__DUCKCHESS_UNIVERSAL_CONTROLLER__.forceSync();
    } catch (_) {}
    return;
  }

  function detectAdapter() {
    const host = String(window.location && window.location.hostname ? window.location.hostname : "").toLowerCase();
    if (NS.ChessComAdapter && NS.ChessComAdapter.matchesHost(host)) {
      return { site: "chesscom", adapter: NS.ChessComAdapter };
    }
    if (NS.LichessAdapter && NS.LichessAdapter.matchesHost(host)) {
      return { site: "lichess", adapter: NS.LichessAdapter };
    }
    return null;
  }

  class DuckChessController {
    constructor(site, adapter) {
      this.site = site;
      this.adapter = adapter;
      this.settings = NS.loadSettings();
      this.synchronizer = new NS.GameStateSynchronizer();
      this.engine = new NS.EngineService();
      this.authQuota = NS.AuthQuotaService
        ? new NS.AuthQuotaService({
            onChange: (snap) => this._handleAuthQuotaChange(snap),
            onVipUnlocked: () => {
              if (this.hud && typeof this.hud.celebrateVipUnlock === "function") {
                this.hud.celebrateVipUnlock();
              }
              this._activeGateCode = NS.AccessGateCode ? NS.AccessGateCode.ALLOWED : "ALLOWED";
              this.forceSync();
            }
          })
        : null;

      this.hud = null;
      this.overlay = null;
      this._activeGateCode = "ALLOWED";
      this._lastSnapshot = null;

      this._activeBoardEl = null;
      this._boardResizeObserver = null;
      this._mutationObserver = null;
      this._debounceTimer = null;
      this._heartbeatTimer = null;
      this._rafRectPending = false;

      this._lastAnalyzedKey = "";
      this._lastSyncedState = null;
      this._lastAnalysis = null;
      this._lastPremove = null;
      this._isAnalyzing = false;
      this._analysisSeq = 0;
    }

    start() {
      this.hud = new NS.FloatingHud({
        settings: this.settings,
        onSettingsChange: (nextSettings, patch) => this._handleSettingsChange(nextSettings, patch),
        onSync: () => this.forceSync(),
        onLoginClick: (lang) => {
          if (this.authQuota) this.authQuota.openLoginPopup(lang || this.settings.lang);
        },
        onPasteToken: (tok) => {
          if (this.authQuota) this.authQuota.applyManualToken(tok);
        },
        onLogoutClick: () => {
          if (this.authQuota) this.authQuota.logout();
        },
        onOpenUpgrade: () => {
          if (this.authQuota) this.authQuota.setUpgradeModalOpen(true);
        },
        onCloseUpgrade: () => {
          if (this.authQuota) this.authQuota.setUpgradeModalOpen(false);
        },
        onCheckPayment: () => {
          if (this.authQuota) this.authQuota.refreshQuotaStatus(false);
        }
      });
      this.hud.mount();

      this.overlay = new NS.OverlayRenderer(this.hud.getOverlayRoot());

      if (this.authQuota) {
        this.authQuota.init();
      }

      // Warm up Stockfish WASM worker; on iOS/Mobile stagger compilation by 850ms so our JSC WASM JIT
      // never collides simultaneously with Chess.com's own Bot WASM initialization peak!
      this._onEngineReadyUpgrade = (tier) => {
        if (tier && tier !== "fallback" && (!this._lastAnalysis || this._lastAnalysis.tier === "fallback")) {
          this.forceSync();
        }
      };
      if (typeof this.engine.onReady === "function") {
        this.engine.onReady(this._onEngineReadyUpgrade);
      }
      this._mobileEngineWarmupTimer = null;
      this._mobileWarmupFirstScheduledAt = 0;
      this._lastUserTapAt = 0;
      const isMobileRuntime =
        NS.EngineService && typeof NS.EngineService.isIosOrMobile === "function"
          ? NS.EngineService.isIosOrMobile()
          : false;
      if (!isMobileRuntime) {
        this.engine.init().then(this._onEngineReadyUpgrade).catch(() => {});
      } else {
        this._scheduleMobileEngineWarmup(this._getMobileWarmupDelayMs());
      }

      this._installObservers();
      this._installExtensionMessageBridge();

      // Initial scan
      this._scheduleScan(20);
    }

    _isBotComputerRoute() {
      try {
        const p = String((window.location && window.location.pathname) || "").toLowerCase();
        return p.indexOf("/play/computer") !== -1 || p.indexOf("/bots") !== -1;
      } catch (_) {
        return false;
      }
    }

    _getMobileWarmupDelayMs() {
      // On Chess.com /play/computer, Chess.com compiles its own 128MB Bot WASM when tapping Play;
      // stagger our WASM boot slightly so WebKit Jetsam never sees two simultaneous WASM JIT peaks.
      return this._isBotComputerRoute() ? 2400 : 1100;
    }

    _canBootMobileEngineNow() {
      if (document.hidden) return false;
      if (this.authQuota) {
        const snap = this.authQuota.getSnapshot(this._activeGateCode);
        if (!snap || !snap.authenticated) return false;
        if (!snap.isVip && snap.gamesLeftToday <= 0) return false;
      }
      return true;
    }

    _scheduleMobileEngineWarmup(delayMs) {
      if (this.engine.getActiveTier() !== "fallback" || this._mobileEngineWarmupTimer) return;
      if (!this._canBootMobileEngineNow()) return;
      if (!this._mobileWarmupFirstScheduledAt) {
        this._mobileWarmupFirstScheduledAt = Date.now();
      }
      const waitMs = Math.max(400, Number(delayMs) || this._getMobileWarmupDelayMs());
      this._mobileEngineWarmupTimer = window.setTimeout(() => {
        this._mobileEngineWarmupTimer = null;
        if (!this._canBootMobileEngineNow()) return;
        const sinceTap = Date.now() - (this._lastUserTapAt || 0);
        const totalWaited = Date.now() - (this._mobileWarmupFirstScheduledAt || Date.now());
        if (this._lastUserTapAt > 0 && sinceTap < 1600 && totalWaited < 6500) {
          this._scheduleMobileEngineWarmup(1600 - sinceTap + 150);
          return;
        }
        if (this._activeBoardEl && this._activeBoardEl.isConnected) {
          this.engine.init().then(this._onEngineReadyUpgrade).catch(() => {});
        }
      }, waitMs);
    }

    _installObservers() {
      const hostEl = this.hud && this.hud.hostEl;

      this._mutationObserver = new MutationObserver((mutations) => {
        const activeBoard =
          this._activeBoardEl && this._activeBoardEl.isConnected ? this._activeBoardEl : null;
        for (let i = 0; i < mutations.length; i++) {
          const mut = mutations[i];
          const target = mut && mut.target;
          if (!target) continue;
          if (hostEl && (target === hostEl || hostEl.contains(target))) {
            continue;
          }
          // When a board is already locked, ignore off-board attribute noise (60fps clock progress bars, bot avatars, ads)
          if (activeBoard && mut.type === "attributes") {
            const insideBoard = target === activeBoard || activeBoard.contains(target);
            if (!insideBoard) {
              const relevantUi =
                target.nodeType === 1 &&
                typeof target.closest === "function" &&
                Boolean(
                  target.closest(
                    "wc-simple-move-list, vertical-move-list, .move-list, .tview2, l4x, .clock-player-turn"
                  )
                );
              if (!relevantUi) continue;
            }
          }
          this._scheduleScan(60);
          return;
        }
      });

      const observeTarget = document.body || document.documentElement;
      if (observeTarget) {
        this._mutationObserver.observe(observeTarget, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ["class", "style", "transform"]
        });
      }

      const onViewportShift = () => {
        if (this._rafRectPending) return;
        this._rafRectPending = true;
        window.requestAnimationFrame(() => {
          this._rafRectPending = false;
          if (this._activeBoardEl && this._activeBoardEl.isConnected) {
            this.overlay.syncBoardRect(this._activeBoardEl);
          } else {
            this._scheduleScan(40);
          }
        });
      };

      const markTap = () => {
        this._lastUserTapAt = Date.now();
      };
      window.addEventListener("pointerdown", markTap, { passive: true, capture: true });
      window.addEventListener("touchstart", markTap, { passive: true, capture: true });
      window.addEventListener("scroll", onViewportShift, { passive: true, capture: true });
      window.addEventListener("resize", onViewportShift, { passive: true });
      window.addEventListener("pointerup", () => this._scheduleScan(35), { passive: true, capture: true });
      window.addEventListener("touchend", () => this._scheduleScan(35), { passive: true, capture: true });
      document.addEventListener("visibilitychange", () => {
        if (document.hidden && this.engine) {
          this.engine.stop();
        }
      });

      // Lightweight 950ms heartbeat catches SPA URL changes & silent canvas/DOM swaps
      this._heartbeatTimer = window.setInterval(() => {
        if (document.hidden) return;
        if (this.hud && !this.hud.hostEl.isConnected) {
          this.hud.mount();
        }
        this._scanNow(false);
      }, 950);
    }

    _bindBoardResizeObserver(boardEl) {
      if (this._activeBoardEl === boardEl) return;
      this._activeBoardEl = boardEl;
      if (this._boardResizeObserver) {
        try {
          this._boardResizeObserver.disconnect();
        } catch (_) {}
        this._boardResizeObserver = null;
      }
      if (boardEl && typeof ResizeObserver === "function") {
        this._boardResizeObserver = new ResizeObserver(() => {
          if (this._activeBoardEl) {
            this.overlay.syncBoardRect(this._activeBoardEl);
          }
        });
        try {
          this._boardResizeObserver.observe(boardEl);
        } catch (_) {}
      }
    }

    _installExtensionMessageBridge() {
      const runtime =
        typeof chrome !== "undefined" && chrome && chrome.runtime && chrome.runtime.onMessage
          ? chrome.runtime
          : typeof browser !== "undefined" && browser && browser.runtime && browser.runtime.onMessage
          ? browser.runtime
          : null;
      if (!runtime) return;

      try {
        runtime.onMessage.addListener((msg, _sender, sendResponse) => {
          if (!msg || typeof msg !== "object") return false;
          if (msg.type === "DUCKCHESS_PING") {
            const aqSnap = this.authQuota ? this.authQuota.getSnapshot(this._activeGateCode) : null;
            sendResponse({
              ok: true,
              site: this.site,
              elo: this.settings.elo,
              lang: this.settings.lang,
              engineTier: this.engine.getActiveTier(),
              authQuota: aqSnap
            });
            return true;
          }
          if (msg.type === "DUCKCHESS_SHOW_AND_SYNC") {
            if (this.settings.collapsed) {
              this.hud.setCollapsed(false);
            }
            this.forceSync();
            sendResponse({ ok: true });
            return true;
          }
          return false;
        });
      } catch (_) {}
    }

    _handleSettingsChange(nextSettings, patch) {
      const prev = this.settings;
      this.settings = NS.saveSettings(nextSettings);

      const speedChanged = prev.speedMode !== this.settings.speedMode;
      const needReanalyze =
        prev.elo !== this.settings.elo ||
        speedChanged ||
        prev.sideMode !== this.settings.sideMode ||
        prev.whiteOpeningKey !== this.settings.whiteOpeningKey ||
        prev.blackOpeningKey !== this.settings.blackOpeningKey ||
        prev.multiPv !== this.settings.multiPv ||
        prev.showPremove !== this.settings.showPremove;

      if (needReanalyze) {
        if (speedChanged) {
          this.engine.stop();
        }
        this._lastAnalyzedKey = "";
        this._scanNow(true);
      } else {
        this._renderCurrentState();
      }
    }

    _handleAuthQuotaChange(snap) {
      const prevGate = this._activeGateCode;
      if (!snap.authenticated) {
        this._activeGateCode = "AUTH_REQUIRED";
      } else if (snap.isVip) {
        this._activeGateCode = "ALLOWED";
      }
      if (
        prevGate !== "ALLOWED" &&
        !snap.errorText &&
        snap.authenticated &&
        (snap.isVip || snap.gamesLeftToday > 0)
      ) {
        this._activeGateCode = "ALLOWED";
        if (
          NS.EngineService &&
          typeof NS.EngineService.isIosOrMobile === "function" &&
          NS.EngineService.isIosOrMobile()
        ) {
          this._scheduleMobileEngineWarmup(this._getMobileWarmupDelayMs());
        }
        this.forceSync();
        return;
      }
      if (!this._lastSyncedState) {
        this.hud.update({
          suggestions: [],
          premove: null,
          evaluation: null,
          orientation: "white",
          isMyTurn: true,
          isAnalyzing: false,
          statusText: "Hãy mở bàn cờ để tự động phân tích…",
          authQuota: snap
        });
      } else {
        this._renderCurrentState();
      }
    }

    forceSync() {
      this._lastAnalyzedKey = "";
      this.engine.stop();
      this._scanNow(true);
    }

    _scheduleScan(delayMs) {
      if (this._debounceTimer !== null) {
        clearTimeout(this._debounceTimer);
      }
      this._debounceTimer = window.setTimeout(() => {
        this._debounceTimer = null;
        this._scanNow(false);
      }, Math.max(16, Number(delayMs) || 60));
    }

    _scanNow(force) {
      let snapshot = null;
      try {
        snapshot = this.adapter.readSnapshot(document);
      } catch (_) {
        snapshot = null;
      }

      if (!snapshot || !snapshot.boardEl) {
        this._bindBoardResizeObserver(null);
        this.overlay.clear();
        this.hud.update({
          suggestions: [],
          premove: null,
          evaluation: null,
          orientation: this._lastSyncedState ? this._lastSyncedState.orientation : "white",
          isMyTurn: true,
          isAnalyzing: false,
          statusText: "Hãy mở bàn cờ để tự động phân tích…",
          authQuota: this.authQuota ? this.authQuota.getSnapshot(this._activeGateCode) : null
        });
        return;
      }

      this._lastSnapshot = snapshot;
      this._bindBoardResizeObserver(snapshot.boardEl);
      if (
        NS.EngineService &&
        typeof NS.EngineService.isIosOrMobile === "function" &&
        NS.EngineService.isIosOrMobile()
      ) {
        this._scheduleMobileEngineWarmup(this._getMobileWarmupDelayMs());
      }

      // While user is dragging a piece, temporarily hide arrows so the board stays crystal clear
      if (snapshot.isDragging) {
        this.overlay.setArrowsSuppressed(true);
        this.overlay.syncBoardRect(snapshot.boardEl);
        return;
      }
      this.overlay.setArrowsSuppressed(false);

      const synced = this.synchronizer.sync(snapshot);
      if (!synced) {
        this.overlay.syncBoardRect(snapshot.boardEl);
        return;
      }

      this._lastSyncedState = synced;
      const openingKey =
        synced.turn === "w" ? this.settings.whiteOpeningKey : this.settings.blackOpeningKey;
      const stateKey = [
        synced.fen,
        synced.orientation,
        this.settings.elo,
        this.settings.speedMode || "normal",
        this.settings.sideMode,
        openingKey,
        this.settings.multiPv,
        this.settings.showPremove ? "1" : "0",
        this.authQuota && typeof this.authQuota.hasToken === "function" && this.authQuota.hasToken() ? "auth1" : "auth0"
      ].join("|");

      if (!force && stateKey === this._lastAnalyzedKey) {
        this.overlay.syncBoardRect(snapshot.boardEl);
        return;
      }

      this._lastAnalyzedKey = stateKey;
      this._runAnalysisForState(synced, snapshot.boardEl);
    }

    async _runAnalysisForState(synced, boardEl) {
      const seq = ++this._analysisSeq;
      const pos = NS.ChessPosition.fromFen(synced.fen);
      if (!pos) return;

      const boardRect = boardEl ? boardEl.getBoundingClientRect() : null;

      // Gate check: require Google / DuckChess login & enforce 5 free games/day (or 20k/month VIP)
      if (this.authQuota) {
        const access = await this.authQuota.checkAndConsumeForPosition(
          this.site,
          synced,
          this._lastSnapshot
        );
        if (seq !== this._analysisSeq) return;
        this._activeGateCode = access.code || "ALLOWED";
        if (!access.allowed) {
          this._isAnalyzing = false;
          this._lastAnalysis = null;
          this._lastPremove = null;
          this.overlay.clear();
          if (this._activeGateCode === "DAILY_LIMIT_REACHED" && this.settings.collapsed) {
            this.hud.setCollapsed(false);
          }
          this._renderCurrentState();
          return;
        }
      } else {
        this._activeGateCode = "ALLOWED";
      }

      // Check immediate game-over states (checkmate / stalemate)
      if (pos.isGameOver()) {
        this._isAnalyzing = false;
        this._lastAnalysis = null;
        this._lastPremove = null;
        const msg = pos.isCheckmate()
          ? (pos.whiteToMove ? "Chiếu hết · Đen thắng!" : "Chiếu hết · Trắng thắng!")
          : "Ván cờ hòa (Hết nước đi)";
        this.overlay.render({
          boardEl: boardEl,
          orientation: synced.orientation,
          suggestions: [],
          premove: null,
          evaluation: pos.isCheckmate()
            ? { type: NS.EvalType.MATE, value: pos.whiteToMove ? -1 : 1 }
            : { type: NS.EvalType.CP, value: 0 },
          settings: this.settings
        });
        this.hud.update({
          suggestions: [],
          premove: null,
          evaluation: null,
          gameState: synced,
          orientation: synced.orientation,
          isMyTurn: synced.isMyTurn,
          isAnalyzing: false,
          statusText: msg,
          boardRect: boardRect,
          authQuota: this.authQuota ? this.authQuota.getSnapshot(this._activeGateCode) : null
        });
        return;
      }

      const shouldAnalyzeActiveTurn =
        synced.isMyTurn || this.settings.sideMode === NS.SideMode.BOTH_TURNS || synced.isViewingHistory;

      if (!shouldAnalyzeActiveTurn) {
        // Opponent's turn in "Theo phe mình" mode: clear normal arrows so user never plays opponent's arrows!
        this._isAnalyzing = false;
        this._lastAnalysis = {
          suggestions: [],
          evaluation: this._lastAnalysis ? this._lastAnalysis.evaluation : null
        };
        this._lastPremove = null;
        this._renderCurrentState();

        if (this.settings.showPremove) {
          try {
            const premove = await this.engine.findPremoveSuggestion(pos, {
              elo: this.settings.elo,
              speedMode: this.settings.speedMode,
              whiteOpeningKey: this.settings.whiteOpeningKey,
              blackOpeningKey: this.settings.blackOpeningKey,
              movesUci: synced.movesUci
            });
            if (seq !== this._analysisSeq) return;
            this._lastPremove = premove;
            this._renderCurrentState();
          } catch (_) {}
        }
        return;
      }

      this._isAnalyzing = true;
      this._lastPremove = null;
      this.hud.update({
        suggestions: [],
        premove: null,
        evaluation: this._lastAnalysis ? this._lastAnalysis.evaluation : null,
        gameState: synced,
        orientation: synced.orientation,
        isMyTurn: synced.isMyTurn,
        isAnalyzing: true,
        statusText: "Đang tính nước tối ưu…",
        boardRect: boardRect,
        authQuota: this.authQuota ? this.authQuota.getSnapshot(this._activeGateCode) : null
      });

      try {
        const result = await this.engine.analyzePosition(pos, {
          elo: this.settings.elo,
          speedMode: this.settings.speedMode,
          multiPv: this.settings.multiPv,
          whiteOpeningKey: this.settings.whiteOpeningKey,
          blackOpeningKey: this.settings.blackOpeningKey,
          movesUci: synced.movesUci
        });
        if (seq !== this._analysisSeq) return;

        this._isAnalyzing = false;
        this._lastAnalysis = result;
        this._renderCurrentState();
      } catch (_) {
        if (seq !== this._analysisSeq) return;
        this._isAnalyzing = false;
        this._renderCurrentState();
      }
    }

    _renderCurrentState() {
      const synced = this._lastSyncedState;
      const boardEl = this._activeBoardEl;
      if (!synced) return;

      const aqSnap = this.authQuota ? this.authQuota.getSnapshot(this._activeGateCode) : null;
      const isGateBlocked = aqSnap && !aqSnap.authenticated
        ? true
        : this._activeGateCode !== "ALLOWED";

      const suggestions =
        !isGateBlocked && this._lastAnalysis && Array.isArray(this._lastAnalysis.suggestions)
          ? this._lastAnalysis.suggestions
          : [];
      const activePremove = isGateBlocked ? null : this._lastPremove;
      const evaluation =
        isGateBlocked
          ? null
          : (this._lastAnalysis && this._lastAnalysis.evaluation) ||
            (suggestions[0] && suggestions[0].evaluation) ||
            null;
      const boardRect = boardEl && boardEl.isConnected ? boardEl.getBoundingClientRect() : null;

      if (isGateBlocked) {
        this.overlay.clear();
      } else {
        this.overlay.render({
          boardEl: boardEl,
          orientation: synced.orientation,
          suggestions: suggestions,
          premove: activePremove,
          evaluation: evaluation,
          settings: this.settings
        });
      }

      let statusText = "";
      if (!isGateBlocked) {
        if (!synced.isMyTurn && this.settings.sideMode === NS.SideMode.MY_TURN && !synced.isViewingHistory) {
          statusText = activePremove
            ? (activePremove.reason || "Gợi ý Premove an toàn")
            : "Lượt đối thủ · Đang theo dõi";
        } else if (this._lastAnalysis && this._lastAnalysis.depth > 0) {
          const tierLabel = String(this._lastAnalysis.tier || "").indexOf("wasm") !== -1 ? "Stockfish 19 NNUE" : "Tactical";
          statusText = `${tierLabel} · Độ sâu d${this._lastAnalysis.depth}`;
        }
      }

      this.hud.update({
        suggestions: suggestions.length > 0 ? suggestions : (activePremove ? [activePremove] : []),
        premove: activePremove,
        evaluation: evaluation,
        gameState: synced,
        orientation: synced.orientation,
        isMyTurn: synced.isMyTurn,
        isAnalyzing: isGateBlocked ? false : this._isAnalyzing,
        statusText: statusText,
        engineTier: this.engine ? this.engine.getActiveTier() : "fallback",
        engineDiag: this.engine && typeof this.engine.getBootDiag === "function" ? this.engine.getBootDiag() : "",
        boardRect: boardRect,
        authQuota: aqSnap
      });
    }
  }

  function boot() {
    const detected = detectAdapter();
    if (!detected) return;
    const controller = new DuckChessController(detected.site, detected.adapter);
    window.__DUCKCHESS_UNIVERSAL_CONTROLLER__ = controller;
    controller.start();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})(typeof globalThis !== "undefined" ? globalThis : window);

