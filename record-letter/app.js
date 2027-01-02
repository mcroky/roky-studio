(()=>{
"use strict";
const media={"thumbs":{"blossom":"assets/thumbs/blossom.webp","coast":"assets/thumbs/coast.webp","grove":"assets/thumbs/grove.webp","headlights":"assets/thumbs/headlights.webp","snow":"assets/thumbs/snow.webp","window":"assets/thumbs/window.webp"},"photos":{"blossom":"assets/images/blossom.webp","coast":"assets/images/coast.webp","grove":"assets/images/grove.webp","headlights":"assets/images/headlights.webp","snow":"assets/images/snow.webp","window":"assets/images/window.webp"},"music":{"autumn":"assets/music/autumn.mp3","blush":"assets/music/blush.mp3","citrus":"assets/music/citrus.mp3","cloud":"assets/music/cloud.mp3","confetti":"assets/music/confetti.mp3","dawn":"assets/music/dawn.mp3","ferry":"assets/music/ferry.mp3","ginger":"assets/music/ginger.mp3","headlights":"assets/music/headlights.mp3","hush":"assets/music/hush.mp3","kites":"assets/music/kites.mp3","lamp":"assets/music/lamp.mp3","lime":"assets/music/lime.mp3","moonjar":"assets/music/moonjar.mp3","orbit":"assets/music/orbit.mp3","petals":"assets/music/petals.mp3","picnic":"assets/music/picnic.mp3","porch":"assets/music/porch.mp3","rocket":"assets/music/rocket.mp3","rose":"assets/music/rose.mp3","sail":"assets/music/sail.mp3","satin":"assets/music/satin.mp3","snow":"assets/music/snow.mp3","subway":"assets/music/subway.mp3","sundae":"assets/music/sundae.mp3","tide":"assets/music/tide.mp3","tokyo":"assets/music/tokyo.mp3","velvet":"assets/music/velvet.mp3","vow":"assets/music/vow.mp3","window":"assets/music/window.mp3"},"waves":{"tide":{"duration":50,"peaks":[69,75,64,58,88,35,66,61,72,93,79,73,43,70,62,45,66,47,57,97,74,66,48,94,46,70,57,56,78,80,66,54,53,70,38,63,38,68,91,87,81,49,85,63,61,64,59,68,96,74,64,46,84,23,59,49,65,89,84,70,53,83,79,54,75,49,61,99,72,62,42,77,39,59,71,66,82,85,77,68,85,98,62,86,66,77,100,81,71,54,75,59,55,65,54,69,100,91,80,66,100,56,87,69,75,92,79,64,55,73,64,50,61,46,66,91,80,73,61,100,57,84,74,78,82,78,70,66,70,77,44,66,48,63,94,87,79,63,96,75,78,84,66,71,100,75,67,53,89,27,58,58,84,83,82,86,64,93,81,69,90,69,69,100,83,71,58,81,39,62,67,60,75,94,76,70,81,95,54,82,55,63,74,49,40,22,30,24,12,11,4,4]},"window":{"duration":30,"peaks":[4,38,25,18,14,45,70,48,35,23,27,30,18,11,8,86,92,57,34,22,29,23,15,29,26,100,77,33,22,26,28,24,22,9,52,83,39,28,34,76,72,42,21,13,99,100,45,47,45,34,22,15,10,9,67,37,25,31,43,33,24,15,10,73,97,34,22,18,15,13,24,39,23,100,100,69,40,29,26,34,33,52,74,100,81,44,22,12,9,7,6,19,87,28,12,48,27,10,4,4,4,35,100,84,42,20,17,17,13,33,34,70,38,26,19,15,52,30,16,10,32,84,49,37,34,48,46,30,18,12,53,47,30,22,16,31,22,16,11,8,90,76,49,34,25,19,13,10,8,7,6,5,5,5,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4]},"headlights":{"duration":52,"peaks":[79,90,88,91,84,79,73,70,73,96,94,90,94,88,82,82,80,76,93,84,78,79,66,63,65,96,90,90,81,79,76,66,65,65,64,90,94,89,91,85,80,75,72,66,91,93,89,95,91,87,77,94,57,100,90,82,81,71,66,58,88,72,100,86,79,81,68,68,64,65,72,99,92,96,94,86,85,83,80,81,98,99,90,97,90,85,85,81,90,98,92,88,92,83,75,82,98,93,95,89,88,81,75,68,73,73,96,97,100,96,92,86,83,91,74,100,97,93,100,96,89,86,96,67,100,98,88,88,78,76,72,93,85,100,92,82,82,73,68,62,63,78,94,90,85,88,81,79,73,71,82,92,89,81,99,86,79,86,72,87,88,82,76,72,61,55,72,89,92,89,80,73,71,65,61,54,31,33,38,39,41,41,43,44,46,48,45,39,26,18,5,4]},"snow":{"duration":54,"peaks":[100,100,100,98,67,78,98,51,25,16,12,11,43,22,77,40,56,46,50,92,37,22,14,15,11,48,35,64,84,48,28,72,44,18,12,10,10,9,7,5,4,5,6,6,5,4,4,4,6,7,100,66,75,80,47,47,66,54,25,12,8,7,35,43,36,47,100,83,46,100,53,34,24,19,13,57,39,54,71,54,62,54,47,22,17,11,8,8,6,5,5,7,8,7,6,5,4,4,4,4,28,19,14,51,81,60,58,83,37,23,21,16,11,8,16,18,14,15,20,17,12,19,19,17,18,37,29,54,84,87,37,69,55,24,21,19,15,17,11,9,8,7,7,7,43,17,43,97,96,68,97,88,48,32,27,23,24,18,22,24,18,25,32,39,48,43,42,40,35,95,66,51,66,96,56,48,47,24,18,17,18,19,13,9,9,7,6,6,4,4,4,4]},"petals":{"duration":46,"peaks":[65,59,32,86,38,100,53,23,44,33,10,60,7,88,67,37,28,39,16,62,36,29,54,28,85,51,19,45,43,15,97,13,93,66,38,35,78,18,47,32,47,65,29,98,61,56,62,76,61,76,68,81,52,46,59,60,30,58,31,53,58,28,79,69,45,64,70,50,52,28,55,41,31,30,29,7,48,14,36,85,88,87,65,65,63,66,60,100,100,100,100,76,48,17,11,48,64,67,58,97,94,63,55,52,57,69,79,79,74,83,72,52,29,18,57,14,47,40,35,30,20,11,68,52,30,28,33,34,54,19,38,21,22,38,21,45,32,55,56,48,36,63,60,67,49,36,38,40,42,56,35,30,52,17,60,41,82,65,45,30,72,58,62,39,81,100,55,36,41,29,23,57,39,28,24,21,18,15,13,11,9,7,6,5,4,4,4,4,4,4,4,4]},"picnic":{"duration":49,"peaks":[27,55,39,22,40,42,32,25,18,24,49,34,28,22,27,52,30,32,38,37,49,38,30,32,25,28,30,26,55,50,37,37,27,32,27,27,31,21,31,56,37,22,28,36,58,36,27,30,43,53,34,21,24,50,41,31,36,28,37,38,33,24,22,30,34,31,40,37,38,39,32,25,21,24,18,13,6,87,45,61,90,63,83,62,86,68,69,100,72,100,71,66,85,64,97,75,91,82,74,88,72,93,60,52,100,89,89,63,97,79,73,94,62,94,69,64,100,75,99,68,93,68,59,95,64,93,68,69,89,65,100,63,87,50,53,100,58,93,66,64,96,73,96,66,87,78,67,94,68,100,60,64,88,63,87,69,100,65,70,97,71,80,76,64,97,68,93,61,92,69,59,74,57,59,58,48,39,29,21,15,12,9,8,6,4,4,4,4,4,4,4,4]},"moonjar":{"duration":46,"peaks":[4,24,60,52,34,73,60,29,37,26,26,16,11,9,7,36,49,58,54,75,62,73,70,66,75,71,64,47,51,44,68,46,84,46,31,49,100,100,100,95,100,100,84,84,76,74,73,46,5,4,4,4,4,4,4,13,55,24,53,62,54,45,57,57,44,34,34,32,25,74,47,76,35,30,68,54,35,24,13,6,5,4,4,4,4,4,4,4,4,4,4,4,4,63,30,39,35,28,24,18,10,8,6,36,35,19,46,33,47,36,22,40,27,20,19,56,40,13,6,4,49,85,50,45,59,22,70,76,73,69,61,46,50,35,34,44,40,41,28,34,16,34,29,18,35,15,12,10,12,35,15,11,6,4,4,4,4,36,46,70,48,64,68,100,52,45,70,91,99,100,29,59,73,83,64,56,45,49,38,33,12,4,4,4,4,4,4,4,4,4,4,4]},"porch":{"duration":46,"peaks":[100,84,57,43,49,35,55,55,52,50,50,29,59,49,55,25,72,100,82,81,91,62,39,36,29,27,28,22,67,38,37,21,13,54,35,26,100,89,88,51,87,100,74,74,67,42,41,43,93,67,41,67,54,30,64,57,40,56,49,41,75,31,18,38,74,83,60,87,75,46,45,47,39,32,23,43,39,26,31,34,23,25,29,41,91,78,63,61,100,86,45,89,60,40,44,55,100,100,40,59,56,39,52,30,40,54,39,91,91,100,60,74,38,40,61,92,63,80,75,59,32,59,25,23,19,21,18,30,74,37,44,56,24,42,36,57,46,20,52,32,30,28,34,75,74,64,64,54,42,44,39,38,49,45,48,89,87,86,66,60,40,55,62,90,56,55,55,86,47,83,47,35,36,27,21,28,46,35,30,71,55,25,24,28,31,15,8,8,6,7,4,4]},"lamp":{"duration":49,"peaks":[90,65,30,37,15,11,10,7,69,39,19,17,100,74,44,49,24,16,13,13,68,33,18,17,77,100,52,45,19,14,11,10,63,34,42,33,28,100,56,35,36,18,16,24,67,27,36,15,15,97,81,35,39,29,23,25,20,68,40,32,31,74,91,67,55,33,21,18,13,69,8,49,32,25,97,62,29,42,28,38,29,25,71,33,28,24,93,81,56,52,29,22,19,15,69,34,32,31,33,100,47,50,43,33,45,56,49,82,55,40,40,86,55,33,38,21,35,31,39,77,43,18,31,79,55,66,61,40,57,51,47,88,57,62,44,44,100,60,45,48,28,32,31,72,28,47,21,8,97,58,43,46,44,44,29,40,80,47,45,38,87,86,70,55,60,40,53,100,99,39,53,77,78,100,70,50,34,27,20,15,12,9,9,8,7,4,4,4,4,4,4,4]},"hush":{"duration":29,"peaks":[4,94,100,100,100,97,100,80,54,34,50,52,71,99,62,100,88,58,42,28,17,13,12,11,11,51,53,51,49,52,55,52,47,42,44,41,41,37,30,21,18,14,12,10,41,35,23,21,18,41,20,16,17,17,14,10,7,5,5,10,4,4,4,4,4,17,18,17,15,12,10,8,7,6,5,5,4,4,4,4,4,4,4,71,69,57,47,40,70,78,60,43,33,25,19,15,16,15,17,18,18,16,18,85,62,41,41,100,75,43,29,19,13,10,8,7,6,5,5,4,5,5,5,5,4,6,33,29,22,16,13,11,9,30,57,48,36,28,22,17,14,12,9,8,7,7,6,6,5,5,5,5,5,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4]},"sail":{"duration":42,"peaks":[18,22,17,12,9,13,12,4,18,17,4,24,23,53,29,17,20,12,4,4,16,10,4,26,21,20,19,10,20,23,13,40,24,12,20,27,17,21,21,10,13,17,8,4,26,12,4,65,98,55,26,7,11,64,72,33,29,11,4,73,75,63,29,10,20,68,72,31,64,74,33,49,49,36,23,17,18,25,18,37,27,16,14,88,84,34,24,11,5,49,49,21,13,10,7,80,69,47,55,48,42,29,34,36,93,87,49,88,61,27,41,29,17,24,34,28,25,7,4,100,74,40,59,55,35,96,95,59,100,79,38,90,63,27,26,18,11,43,56,30,75,61,33,55,38,21,22,12,15,100,56,28,24,8,20,79,63,31,11,22,27,100,49,39,100,58,37,100,74,31,10,28,43,65,57,46,57,50,47,100,62,24,7,4,4,4,4,4,4,4,4,4]},"cloud":{"duration":47,"peaks":[4,15,44,54,59,62,67,70,75,79,80,82,80,79,77,79,81,76,78,77,74,73,72,72,73,73,75,74,76,74,73,72,66,65,52,50,53,54,59,63,72,77,79,82,82,81,82,82,84,82,80,75,74,70,67,66,67,68,71,69,68,68,68,68,68,67,62,50,53,57,64,69,72,79,82,88,92,91,86,84,84,82,82,81,78,76,74,72,72,72,71,72,72,73,75,80,85,84,82,61,53,55,59,64,73,77,81,81,82,82,84,81,82,80,81,80,78,77,76,78,77,76,78,79,79,77,77,75,75,78,80,81,84,83,83,81,57,26,16,11,9,7,5,18,75,100,100,100,100,100,100,100,100,98,94,92,88,82,77,78,77,73,68,62,54,51,48,47,43,43,38,31,22,14,9,6,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4]},"rose":{"duration":46,"peaks":[66,77,77,60,54,27,58,29,34,18,38,21,88,48,43,17,45,22,56,50,53,28,47,23,37,35,57,30,48,25,31,36,44,35,43,36,70,58,43,42,42,41,30,36,31,29,32,51,97,85,64,41,27,48,29,31,27,29,32,66,76,49,42,34,29,27,28,32,24,31,25,74,100,100,100,91,68,50,45,67,44,40,31,60,77,74,56,55,37,62,38,71,31,34,27,49,32,53,46,39,21,78,44,49,26,40,27,93,100,97,78,66,56,100,100,100,81,72,54,88,68,66,45,53,30,66,35,53,30,69,40,37,28,46,31,33,18,64,29,34,9,48,9,70,80,73,54,51,23,38,18,29,15,33,12,94,48,49,30,39,22,52,50,58,46,56,25,57,34,58,27,40,22,44,30,56,26,41,16,49,30,32,16,25,14,16,10,9,4,4,4,4]},"velvet":{"duration":49,"peaks":[56,85,84,89,89,60,14,75,88,86,54,76,95,88,78,74,64,42,59,58,60,46,68,100,92,94,96,92,58,60,82,80,72,48,92,88,88,85,79,70,23,64,62,70,10,73,95,96,92,91,82,30,66,85,76,28,58,100,97,83,78,68,53,55,67,70,64,49,96,95,98,94,90,59,27,80,85,91,37,85,96,95,91,81,80,36,56,56,68,14,60,90,94,92,90,85,89,93,80,80,69,40,95,87,88,90,87,84,60,73,76,71,10,86,100,97,90,85,86,33,65,86,81,57,65,92,92,89,86,68,73,59,72,36,57,35,93,95,93,91,90,94,100,76,76,79,50,91,97,96,91,90,85,53,76,83,85,43,57,92,95,100,96,98,100,100,92,100,87,69,61,57,48,37,32,28,24,20,17,14,10,9,7,5,4,4,4,4,4,4,4,4]},"blush":{"duration":30,"peaks":[5,72,56,49,81,32,78,37,51,64,57,60,71,71,40,76,54,45,55,44,58,47,55,20,31,42,40,30,21,100,76,79,35,81,59,59,50,25,63,31,76,37,56,68,67,72,59,72,58,70,55,41,48,47,52,16,62,18,100,92,58,92,98,100,61,64,48,100,77,95,93,74,73,19,30,52,62,65,51,100,71,52,49,81,44,52,54,20,39,16,38,25,40,56,28,37,13,59,17,58,62,44,46,27,43,26,51,24,56,26,19,39,21,47,26,100,75,62,74,39,66,56,80,86,87,63,39,81,64,86,58,75,60,92,44,41,71,28,36,22,67,37,25,67,75,82,35,56,39,63,52,35,61,35,59,32,69,63,95,64,55,68,75,100,63,98,73,51,61,73,74,59,93,82,85,61,53,52,41,37,33,18,6,4,4,4,4,4,4,4,4,4]},"ferry":{"duration":35,"peaks":[10,52,38,32,53,56,46,81,49,38,36,31,23,44,60,58,34,53,21,27,66,95,92,53,51,49,44,35,47,57,47,27,40,39,15,41,89,92,77,70,89,55,48,37,54,100,81,67,72,35,24,78,100,100,61,38,57,80,67,59,70,56,51,68,42,32,48,100,91,78,63,59,77,56,42,56,63,68,78,60,53,61,82,78,45,41,32,48,31,50,70,79,65,56,72,43,44,63,100,86,60,52,60,55,58,72,66,66,73,84,63,52,69,99,85,69,54,55,54,52,52,69,48,29,46,63,54,64,99,79,58,47,36,44,38,30,55,100,58,29,46,9,49,75,79,89,60,46,28,26,51,60,85,79,55,62,35,48,70,96,80,55,44,47,43,40,40,36,31,25,22,17,9,6,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4]},"satin":{"duration":30,"peaks":[4,4,53,77,51,41,35,30,30,38,42,37,53,81,71,81,87,89,64,59,80,74,53,57,47,79,89,80,71,64,53,64,79,63,49,39,46,100,65,43,32,26,63,100,100,100,100,79,83,83,68,58,50,46,63,41,60,59,60,49,39,32,32,32,29,72,53,40,38,50,46,47,38,37,36,36,56,38,26,23,23,20,49,66,52,35,25,21,70,92,83,82,66,84,76,65,58,48,36,71,66,69,72,75,70,82,68,72,64,49,85,100,99,92,85,68,94,70,59,54,44,47,60,51,38,59,38,55,50,47,41,37,42,61,81,72,55,45,51,51,33,36,35,42,64,70,53,39,31,28,95,81,64,52,44,64,56,40,38,39,53,59,53,41,35,34,31,27,28,22,19,18,15,10,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4]},"vow":{"duration":49,"peaks":[18,23,28,35,31,21,35,31,24,28,33,29,31,26,53,53,48,42,59,50,40,61,50,33,38,61,45,32,59,50,37,37,65,48,35,57,51,39,32,50,40,42,36,28,21,26,31,24,19,25,18,16,23,29,22,18,36,33,24,25,31,26,27,35,32,31,40,45,31,27,41,49,39,44,42,50,57,59,46,53,55,47,44,55,46,33,32,26,26,30,43,43,39,42,40,24,42,51,59,59,54,62,68,92,78,61,65,66,56,69,76,68,78,85,71,99,100,80,96,71,76,78,91,100,100,100,100,100,81,73,84,78,64,63,63,58,57,59,63,58,70,79,76,70,94,73,73,60,61,66,64,62,54,65,55,27,19,10,6,4,4,14,27,34,44,51,54,54,52,53,53,47,50,49,48,48,45,41,34,24,11,7,5,4,4,4,4,4,4,4,4,4]},"confetti":{"duration":29,"peaks":[18,29,33,99,18,35,96,18,21,18,92,14,33,94,30,25,32,100,22,27,100,11,18,82,52,31,14,91,29,31,100,30,17,16,90,14,20,95,23,37,51,89,38,41,100,46,38,95,31,27,20,96,20,24,94,34,34,34,100,20,34,95,14,31,47,80,24,28,93,27,24,91,36,30,23,94,10,42,90,25,33,11,98,28,32,100,23,18,58,74,13,16,97,15,45,94,33,28,37,99,38,31,96,14,30,28,94,22,20,98,31,35,83,57,25,29,100,11,35,89,28,18,22,94,25,31,95,23,28,15,100,19,21,95,16,31,76,54,26,34,100,18,27,89,22,16,13,99,19,46,82,30,29,39,48,38,39,47,16,45,57,67,30,37,100,21,5,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4]},"lime":{"duration":37,"peaks":[4,25,41,38,44,69,69,51,94,52,60,96,48,64,100,42,52,98,40,55,99,44,53,95,42,59,89,47,74,75,57,89,57,56,91,47,57,97,48,50,99,42,56,98,34,35,100,47,63,93,43,68,81,50,87,65,51,87,50,59,90,52,47,100,44,56,99,43,50,99,40,50,99,43,65,86,50,81,72,55,83,57,52,89,52,54,99,43,36,97,38,40,100,46,60,100,34,58,91,43,68,79,46,76,67,55,90,58,51,95,48,56,98,42,43,100,47,65,100,38,52,95,45,64,84,42,67,75,50,81,64,45,93,50,62,99,42,50,100,38,42,100,37,46,97,46,53,92,47,61,82,53,79,77,45,81,55,51,95,42,47,96,38,45,98,36,44,94,41,52,94,46,59,87,38,67,76,98,41,8,5,4,4,4,4,4,4,4,4,4,4,4]},"kites":{"duration":30,"peaks":[4,10,26,17,17,24,19,20,20,27,24,19,22,99,38,26,55,30,55,65,26,61,71,33,100,100,47,42,84,31,76,51,24,92,81,38,24,28,39,97,80,23,92,30,33,94,71,30,46,94,60,42,84,33,70,52,25,91,70,32,23,31,49,100,83,27,88,34,42,91,70,30,49,96,67,50,68,53,67,51,56,97,70,50,49,85,61,48,70,44,64,48,45,96,81,64,47,96,61,48,88,45,73,63,36,95,76,41,35,38,41,96,80,32,96,46,43,95,73,49,50,97,60,52,89,37,73,59,30,91,80,41,34,35,47,100,82,34,93,47,43,90,77,54,52,100,67,60,80,59,73,74,48,100,52,42,31,96,52,50,61,38,95,45,40,34,100,61,47,43,38,37,33,30,26,23,21,17,14,12,9,8,6,4,4,4,4,4,4,4,4,4]},"sundae":{"duration":30,"peaks":[4,13,35,17,30,15,36,34,30,100,72,40,37,28,48,23,17,27,8,24,13,42,30,30,45,34,57,35,36,100,42,50,58,41,37,23,41,23,67,37,16,100,51,55,71,38,99,74,100,87,25,57,26,22,27,21,16,8,46,14,33,40,6,42,14,73,59,37,19,10,34,18,19,26,48,34,17,24,21,8,100,66,48,47,45,73,47,85,69,30,26,15,55,25,49,38,36,40,35,42,22,50,50,35,84,76,59,100,34,48,33,36,36,21,42,32,56,70,31,100,57,65,74,51,88,46,98,77,35,41,26,43,28,35,21,30,82,52,42,27,31,56,27,19,17,42,35,37,30,18,31,26,45,28,12,48,24,77,60,38,27,26,19,14,17,16,13,13,8,4,4,4,4,6,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4]},"rocket":{"duration":45,"peaks":[36,51,54,83,80,49,77,58,64,32,65,80,88,74,69,75,94,68,81,91,56,79,56,64,75,82,82,90,78,76,92,90,37,82,82,45,63,47,55,34,54,74,77,59,68,66,90,69,76,79,62,77,64,50,56,80,82,88,87,85,100,97,54,73,70,55,70,53,53,41,56,89,88,74,57,82,100,64,74,71,59,95,57,60,83,62,96,91,78,76,77,87,78,71,72,55,63,57,49,52,39,74,79,52,63,61,83,75,79,76,79,54,56,73,78,76,94,89,42,26,33,50,56,81,79,59,76,62,44,78,44,86,94,82,84,87,94,100,100,88,60,54,68,74,80,49,100,100,84,61,68,77,79,87,81,68,77,81,43,77,27,92,93,81,88,74,90,89,91,71,78,60,64,78,90,85,100,81,73,69,66,64,61,61,36,4,4,4,4,4,4,4]},"citrus":{"duration":30,"peaks":[4,4,100,75,44,46,34,42,31,26,46,65,58,61,57,55,94,61,50,100,59,90,58,41,41,46,65,53,50,55,48,26,12,70,59,95,61,57,84,60,70,80,78,78,67,52,57,53,49,37,33,32,37,41,49,34,29,100,62,41,52,41,55,42,37,52,49,81,66,62,53,72,58,55,90,65,63,35,22,88,57,59,59,67,62,46,27,19,43,54,89,68,62,100,65,63,80,68,87,62,49,56,42,55,38,36,30,29,52,57,45,46,88,53,38,48,31,48,41,37,65,55,77,67,76,60,71,63,65,100,74,75,53,42,74,60,80,69,65,73,51,33,29,50,71,83,65,73,100,66,59,78,62,80,59,44,61,48,62,35,28,27,24,47,44,39,77,100,96,55,39,33,29,24,22,18,16,12,9,7,6,5,4,4,4,4,4,4,4,4,4,4]},"subway":{"duration":48,"peaks":[49,47,98,42,83,47,46,97,40,80,23,26,92,29,83,29,63,65,57,87,27,87,39,33,86,40,88,34,33,92,51,93,45,87,88,58,91,55,85,29,30,88,36,79,34,42,79,38,79,43,78,63,41,88,40,92,45,45,100,47,87,43,61,85,53,100,47,81,38,29,85,26,79,25,30,87,30,86,55,74,91,63,96,53,94,70,63,95,58,98,46,48,96,53,100,51,75,69,61,100,60,100,63,65,100,70,93,50,53,100,53,91,58,84,70,51,66,57,40,33,46,43,47,56,41,41,46,49,45,40,34,40,48,48,46,56,64,55,41,32,45,54,53,55,56,51,52,46,47,50,38,31,33,46,46,86,75,46,41,38,42,42,39,35,37,44,44,36,37,44,34,41,39,35,27,21,18,16,10,7,5,4,4,4,4,4,4,4,4,4,4,4]},"autumn":{"duration":44,"peaks":[4,4,23,66,37,50,19,30,45,38,26,22,27,16,15,21,16,20,40,34,31,19,30,56,44,33,41,20,20,22,21,24,43,49,35,61,67,95,100,87,24,16,14,12,18,17,13,17,68,55,53,41,42,15,20,18,17,34,24,13,6,4,4,4,15,44,69,55,75,68,45,22,20,21,21,10,14,17,17,44,97,64,100,54,33,50,45,36,43,16,25,30,23,21,51,78,77,27,48,35,100,100,100,51,32,15,12,13,24,28,14,29,74,39,61,56,36,18,11,7,13,13,11,10,8,6,4,4,4,4,4,4,4,8,19,24,53,20,29,48,46,17,20,16,13,19,26,19,20,31,59,79,47,39,66,48,48,89,100,33,24,71,86,63,27,13,6,4,4,13,14,15,24,23,19,15,11,8,5,4,4,4,4,4,4,4,4,4,4,4,4,4]},"tokyo":{"duration":52,"peaks":[52,56,64,61,61,54,44,41,37,31,34,71,68,80,82,78,76,68,62,47,29,27,70,67,68,66,51,47,43,45,55,61,64,65,60,60,58,56,58,58,53,35,24,19,51,48,47,41,39,30,21,21,21,21,22,50,58,52,42,40,39,34,33,28,24,30,46,63,67,66,62,62,53,56,39,39,38,36,31,32,23,26,24,26,32,38,33,76,67,68,83,71,81,74,69,60,60,65,75,79,89,94,94,94,83,85,91,65,66,59,82,100,93,90,85,82,61,60,56,98,96,100,86,68,67,62,65,68,100,62,78,68,84,93,63,89,64,100,50,93,53,77,56,72,100,61,91,49,84,55,84,54,86,78,68,100,84,88,64,100,71,95,66,85,86,74,96,65,44,25,23,27,27,28,28,27,24,21,17,13,9,6,4,4,4,4,4,4,4,4,4,4]},"ginger":{"duration":34,"peaks":[4,41,60,30,12,39,35,16,7,15,16,24,60,80,41,17,70,59,24,22,36,22,27,67,70,37,18,37,27,10,26,39,26,17,48,51,26,11,6,4,4,4,4,4,4,81,63,28,15,19,12,5,14,21,21,17,58,45,16,11,31,23,9,23,26,40,41,61,46,23,11,17,11,6,17,21,17,15,77,51,17,9,4,4,4,4,4,4,4,100,100,81,75,98,72,44,74,72,47,30,81,70,39,52,75,45,20,67,59,25,12,82,66,43,63,100,100,84,100,96,70,62,94,61,44,34,25,20,16,52,46,31,38,100,63,52,83,99,60,39,55,49,30,49,100,69,29,67,71,48,16,82,67,38,42,95,83,76,68,62,42,25,70,49,37,40,50,34,27,19,12,10,9,24,17,14,18,25,13,7,4,4,4,4,4,4,4,4,4,4,4,4]},"dawn":{"duration":25,"peaks":[4,4,31,56,74,80,69,60,61,61,59,57,47,47,32,25,12,28,52,52,72,71,65,72,60,66,74,62,81,99,84,79,83,73,67,63,58,55,78,80,81,81,70,69,66,74,69,65,58,59,61,50,55,100,100,100,83,81,87,95,90,56,57,78,78,78,88,90,90,95,97,86,63,72,64,77,80,61,57,66,67,71,65,55,53,64,54,58,50,57,53,50,59,66,62,68,68,69,77,76,85,85,76,64,62,72,81,89,96,99,100,100,100,90,79,75,66,57,54,54,54,53,47,45,44,56,50,52,49,48,51,55,57,53,47,53,44,39,37,34,27,36,34,34,33,30,34,37,36,36,44,48,46,42,42,36,27,24,26,27,27,24,22,20,20,18,17,15,12,9,9,10,10,11,11,8,6,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4]},"orbit":{"duration":30,"peaks":[68,87,81,79,40,43,35,33,25,24,13,9,24,32,26,47,42,47,56,52,66,91,99,98,81,57,54,54,44,49,27,17,16,35,22,6,70,58,50,42,36,64,91,100,86,72,48,39,38,33,28,22,13,12,40,18,52,54,57,64,50,54,82,100,100,97,52,34,22,20,19,17,10,10,8,40,10,17,4,4,37,10,24,85,90,83,81,43,44,34,32,26,25,13,13,23,34,25,47,44,48,55,50,66,90,100,99,80,56,59,54,43,44,23,18,15,34,23,5,70,60,52,46,37,62,89,100,92,69,48,39,41,33,27,20,12,12,38,19,52,60,57,63,51,54,80,100,99,94,50,32,22,19,18,16,35,21,8,40,11,45,100,100,100,90,48,81,93,91,86,83,79,65,19,6,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4]}},"album":[["moonjar","Porcelain Moon","Korean Fusion",5,0],["porch","Stay a Little","Fingerstyle",3,0],["lamp","Desk Lamp","Lo-fi Hip Hop",4,0],["hush","Soft Landing","Felt Piano",5,0],["sail","Paper Boat","Kalimba",0,0],["cloud","Weightless","Ambient",2,0],["rose","Rosy Cheeks","Waltz",1,1],["velvet","Peach Velvet","Neo Soul",3,1],["blush","Almost April","Chamber Pop",1,1],["ferry","Blue Postcard","Bolero",0,1],["satin","First Dance","Slow Jazz",4,1],["vow","Our Promise","Strings",1,1],["confetti","Confetti","Disco Funk",1,2],["lime","Lime Soda","Tropical House",0,2],["kites","Higher Still","Indie Rock",2,2],["sundae","Lucky Scoop","Swing",3,2],["rocket","Star Arcade","Chiptune",4,2],["citrus","Hello Sunshine","Ukulele Pop",2,2],["subway","Last Train","Synthwave",4,3],["autumn","Amber Letter","Cello Solo",3,3],["tokyo","After the Rain","Post Rock",4,3],["ginger","Little Lantern","Music Box",5,3],["dawn","Beyond the Hill","Film Score",2,3],["orbit","Slow Orbit","Downtempo",0,3]],"fullFonts":[["Pretendard","assets/fonts/PretendardVariable.woff2","100 900"],["SerifKR","assets/fonts/NotoSerifKR.woff2","100 900"],["Pen","assets/fonts/Pen.woff2","400"]],"glyphs":"가각간갈감강같개갱거건걷걸검것겉게겠겨격견결겹겼경계고곡골곳공과관교구국굵권그극근글금기긴길깊까깐깨꺼께껴꼴꽂꽃꾸꾹꿀꿈꿔뀌뀔뀝끄끊끌끝나난날남났낮내낼너널넘넣네넬넷녀녁년념노녹농놓누눈눌뉴느는늘능늦늬니닌닐다단닫달담답당대더덕던덟데도돌동돼됐되된될됨됩두둔둘뒤뒷드득든듣들듬등디딕딧따때떠떤떼또똥뛰뜻라락란람랐랑래랙랜량러런럼럽렇레려력렬렷로록론료루뤄류르른를름리릭린릴림립링마막만많말맙맞매맨머먹먼멀멈메며면명모목몬몰못무문물미믹민밀밍바반받밝밤방배백뱅버번범법벗벚베벨벽변별보복본볼봉봐봤부분불붙브블비빈빛빠빼뽑사삭산살상새색생서석섞선설섯성세션셜소속손송쇄수순숨숲쉬스습시식신실싶썼쓰쓴쓸씨씩아악안않알았앞애앨앰앱야양어억언얹업없었에엔여역연열엽영옆예오올옮와완외요용우운울움웃워원웠위유율으은을음응의이인일읽잃임입잇있잎자작잔잖잘잠잡장재저적전절점접정제져졌조족종좋좌주준줄중줘즈즉즐즘지직진질짐집짚짜짧째쪽찍차착참찼창찾채책처천첫체쳐초최추축춘출춤충춰췄취치친카칸커컷켓켜켰코콜크큰클키킥타탐태택탭터턴테토톤통투튜트튼티파패퍼펜편펼포폰표풀프플피필핑하한할함합항해했행향허헤현형호혼홍화확환활황회효후휴흐흑흘흰히힌"};
"use strict";
var Mp4Muxer = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
  var __accessCheck = (obj, member, msg) => {
    if (!member.has(obj))
      throw TypeError("Cannot " + msg);
  };
  var __privateGet = (obj, member, getter) => {
    __accessCheck(obj, member, "read from private field");
    return getter ? getter.call(obj) : member.get(obj);
  };
  var __privateAdd = (obj, member, value) => {
    if (member.has(obj))
      throw TypeError("Cannot add the same private member more than once");
    member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
  };
  var __privateSet = (obj, member, value, setter) => {
    __accessCheck(obj, member, "write to private field");
    setter ? setter.call(obj, value) : member.set(obj, value);
    return value;
  };
  var __privateWrapper = (obj, member, setter, getter) => ({
    set _(value) {
      __privateSet(obj, member, value, setter);
    },
    get _() {
      return __privateGet(obj, member, getter);
    }
  });
  var __privateMethod = (obj, member, method) => {
    __accessCheck(obj, member, "access private method");
    return method;
  };

  // src/index.ts
  var src_exports = {};
  __export(src_exports, {
    ArrayBufferTarget: () => ArrayBufferTarget,
    FileSystemWritableFileStreamTarget: () => FileSystemWritableFileStreamTarget,
    Muxer: () => Muxer,
    StreamTarget: () => StreamTarget
  });

  // src/misc.ts
  var bytes = new Uint8Array(8);
  var view = new DataView(bytes.buffer);
  var u8 = (value) => {
    return [(value % 256 + 256) % 256];
  };
  var u16 = (value) => {
    view.setUint16(0, value, false);
    return [bytes[0], bytes[1]];
  };
  var i16 = (value) => {
    view.setInt16(0, value, false);
    return [bytes[0], bytes[1]];
  };
  var u24 = (value) => {
    view.setUint32(0, value, false);
    return [bytes[1], bytes[2], bytes[3]];
  };
  var u32 = (value) => {
    view.setUint32(0, value, false);
    return [bytes[0], bytes[1], bytes[2], bytes[3]];
  };
  var i32 = (value) => {
    view.setInt32(0, value, false);
    return [bytes[0], bytes[1], bytes[2], bytes[3]];
  };
  var u64 = (value) => {
    view.setUint32(0, Math.floor(value / 2 ** 32), false);
    view.setUint32(4, value, false);
    return [bytes[0], bytes[1], bytes[2], bytes[3], bytes[4], bytes[5], bytes[6], bytes[7]];
  };
  var fixed_8_8 = (value) => {
    view.setInt16(0, 2 ** 8 * value, false);
    return [bytes[0], bytes[1]];
  };
  var fixed_16_16 = (value) => {
    view.setInt32(0, 2 ** 16 * value, false);
    return [bytes[0], bytes[1], bytes[2], bytes[3]];
  };
  var fixed_2_30 = (value) => {
    view.setInt32(0, 2 ** 30 * value, false);
    return [bytes[0], bytes[1], bytes[2], bytes[3]];
  };
  var ascii = (text, nullTerminated = false) => {
    let bytes2 = Array(text.length).fill(null).map((_, i) => text.charCodeAt(i));
    if (nullTerminated)
      bytes2.push(0);
    return bytes2;
  };
  var last = (arr) => {
    return arr && arr[arr.length - 1];
  };
  var lastPresentedSample = (samples) => {
    let result = void 0;
    for (let sample of samples) {
      if (!result || sample.presentationTimestamp > result.presentationTimestamp) {
        result = sample;
      }
    }
    return result;
  };
  var intoTimescale = (timeInSeconds, timescale, round = true) => {
    let value = timeInSeconds * timescale;
    return round ? Math.round(value) : value;
  };
  var rotationMatrix = (rotationInDegrees) => {
    let theta = rotationInDegrees * (Math.PI / 180);
    let cosTheta = Math.cos(theta);
    let sinTheta = Math.sin(theta);
    return [
      cosTheta,
      sinTheta,
      0,
      -sinTheta,
      cosTheta,
      0,
      0,
      0,
      1
    ];
  };
  var IDENTITY_MATRIX = rotationMatrix(0);
  var matrixToBytes = (matrix) => {
    return [
      fixed_16_16(matrix[0]),
      fixed_16_16(matrix[1]),
      fixed_2_30(matrix[2]),
      fixed_16_16(matrix[3]),
      fixed_16_16(matrix[4]),
      fixed_2_30(matrix[5]),
      fixed_16_16(matrix[6]),
      fixed_16_16(matrix[7]),
      fixed_2_30(matrix[8])
    ];
  };
  var deepClone = (x) => {
    if (!x)
      return x;
    if (typeof x !== "object")
      return x;
    if (Array.isArray(x))
      return x.map(deepClone);
    return Object.fromEntries(Object.entries(x).map(([key, value]) => [key, deepClone(value)]));
  };
  var isU32 = (value) => {
    return value >= 0 && value < 2 ** 32;
  };

  // src/box.ts
  var box = (type, contents, children) => ({
    type,
    contents: contents && new Uint8Array(contents.flat(10)),
    children
  });
  var fullBox = (type, version, flags, contents, children) => box(
    type,
    [u8(version), u24(flags), contents ?? []],
    children
  );
  var ftyp = (details) => {
    let minorVersion = 512;
    if (details.fragmented)
      return box("ftyp", [
        ascii("iso5"),
        // Major brand
        u32(minorVersion),
        // Minor version
        // Compatible brands
        ascii("iso5"),
        ascii("iso6"),
        ascii("mp41")
      ]);
    return box("ftyp", [
      ascii("isom"),
      // Major brand
      u32(minorVersion),
      // Minor version
      // Compatible brands
      ascii("isom"),
      details.holdsAvc ? ascii("avc1") : [],
      ascii("mp41")
    ]);
  };
  var mdat = (reserveLargeSize) => ({ type: "mdat", largeSize: reserveLargeSize });
  var free = (size) => ({ type: "free", size });
  var moov = (tracks, creationTime, fragmented = false) => box("moov", null, [
    mvhd(creationTime, tracks),
    ...tracks.map((x) => trak(x, creationTime)),
    fragmented ? mvex(tracks) : null
  ]);
  var mvhd = (creationTime, tracks) => {
    let duration = intoTimescale(Math.max(
      0,
      ...tracks.filter((x) => x.samples.length > 0).map((x) => {
        const lastSample = lastPresentedSample(x.samples);
        return lastSample.presentationTimestamp + lastSample.duration;
      })
    ), GLOBAL_TIMESCALE);
    let nextTrackId = Math.max(...tracks.map((x) => x.id)) + 1;
    let needsU64 = !isU32(creationTime) || !isU32(duration);
    let u32OrU64 = needsU64 ? u64 : u32;
    return fullBox("mvhd", +needsU64, 0, [
      u32OrU64(creationTime),
      // Creation time
      u32OrU64(creationTime),
      // Modification time
      u32(GLOBAL_TIMESCALE),
      // Timescale
      u32OrU64(duration),
      // Duration
      fixed_16_16(1),
      // Preferred rate
      fixed_8_8(1),
      // Preferred volume
      Array(10).fill(0),
      // Reserved
      matrixToBytes(IDENTITY_MATRIX),
      // Matrix
      Array(24).fill(0),
      // Pre-defined
      u32(nextTrackId)
      // Next track ID
    ]);
  };
  var trak = (track, creationTime) => box("trak", null, [
    tkhd(track, creationTime),
    mdia(track, creationTime)
  ]);
  var tkhd = (track, creationTime) => {
    let lastSample = lastPresentedSample(track.samples);
    let durationInGlobalTimescale = intoTimescale(
      lastSample ? lastSample.presentationTimestamp + lastSample.duration : 0,
      GLOBAL_TIMESCALE
    );
    let needsU64 = !isU32(creationTime) || !isU32(durationInGlobalTimescale);
    let u32OrU64 = needsU64 ? u64 : u32;
    let matrix;
    if (track.info.type === "video") {
      matrix = typeof track.info.rotation === "number" ? rotationMatrix(track.info.rotation) : track.info.rotation;
    } else {
      matrix = IDENTITY_MATRIX;
    }
    return fullBox("tkhd", +needsU64, 3, [
      u32OrU64(creationTime),
      // Creation time
      u32OrU64(creationTime),
      // Modification time
      u32(track.id),
      // Track ID
      u32(0),
      // Reserved
      u32OrU64(durationInGlobalTimescale),
      // Duration
      Array(8).fill(0),
      // Reserved
      u16(0),
      // Layer
      u16(0),
      // Alternate group
      fixed_8_8(track.info.type === "audio" ? 1 : 0),
      // Volume
      u16(0),
      // Reserved
      matrixToBytes(matrix),
      // Matrix
      fixed_16_16(track.info.type === "video" ? track.info.width : 0),
      // Track width
      fixed_16_16(track.info.type === "video" ? track.info.height : 0)
      // Track height
    ]);
  };
  var mdia = (track, creationTime) => box("mdia", null, [
    mdhd(track, creationTime),
    hdlr(track.info.type === "video" ? "vide" : "soun"),
    minf(track)
  ]);
  var mdhd = (track, creationTime) => {
    let lastSample = lastPresentedSample(track.samples);
    let localDuration = intoTimescale(
      lastSample ? lastSample.presentationTimestamp + lastSample.duration : 0,
      track.timescale
    );
    let needsU64 = !isU32(creationTime) || !isU32(localDuration);
    let u32OrU64 = needsU64 ? u64 : u32;
    return fullBox("mdhd", +needsU64, 0, [
      u32OrU64(creationTime),
      // Creation time
      u32OrU64(creationTime),
      // Modification time
      u32(track.timescale),
      // Timescale
      u32OrU64(localDuration),
      // Duration
      u16(21956),
      // Language ("und", undetermined)
      u16(0)
      // Quality
    ]);
  };
  var hdlr = (componentSubtype) => fullBox("hdlr", 0, 0, [
    ascii("mhlr"),
    // Component type
    ascii(componentSubtype),
    // Component subtype
    u32(0),
    // Component manufacturer
    u32(0),
    // Component flags
    u32(0),
    // Component flags mask
    ascii("mp4-muxer-hdlr", true)
    // Component name
  ]);
  var minf = (track) => box("minf", null, [
    track.info.type === "video" ? vmhd() : smhd(),
    dinf(),
    stbl(track)
  ]);
  var vmhd = () => fullBox("vmhd", 0, 1, [
    u16(0),
    // Graphics mode
    u16(0),
    // Opcolor R
    u16(0),
    // Opcolor G
    u16(0)
    // Opcolor B
  ]);
  var smhd = () => fullBox("smhd", 0, 0, [
    u16(0),
    // Balance
    u16(0)
    // Reserved
  ]);
  var dinf = () => box("dinf", null, [
    dref()
  ]);
  var dref = () => fullBox("dref", 0, 0, [
    u32(1)
    // Entry count
  ], [
    url()
  ]);
  var url = () => fullBox("url ", 0, 1);
  var stbl = (track) => {
    const needsCtts = track.compositionTimeOffsetTable.length > 1 || track.compositionTimeOffsetTable.some((x) => x.sampleCompositionTimeOffset !== 0);
    return box("stbl", null, [
      stsd(track),
      stts(track),
      stss(track),
      stsc(track),
      stsz(track),
      stco(track),
      needsCtts ? ctts(track) : null
    ]);
  };
  var stsd = (track) => fullBox("stsd", 0, 0, [
    u32(1)
    // Entry count
  ], [
    track.info.type === "video" ? videoSampleDescription(
      VIDEO_CODEC_TO_BOX_NAME[track.info.codec],
      track
    ) : soundSampleDescription(
      AUDIO_CODEC_TO_BOX_NAME[track.info.codec],
      track
    )
  ]);
  var videoSampleDescription = (compressionType, track) => box(compressionType, [
    Array(6).fill(0),
    // Reserved
    u16(1),
    // Data reference index
    u16(0),
    // Pre-defined
    u16(0),
    // Reserved
    Array(12).fill(0),
    // Pre-defined
    u16(track.info.width),
    // Width
    u16(track.info.height),
    // Height
    u32(4718592),
    // Horizontal resolution
    u32(4718592),
    // Vertical resolution
    u32(0),
    // Reserved
    u16(1),
    // Frame count
    Array(32).fill(0),
    // Compressor name
    u16(24),
    // Depth
    i16(65535)
    // Pre-defined
  ], [
    VIDEO_CODEC_TO_CONFIGURATION_BOX[track.info.codec](track),
    track.info.decoderConfig.colorSpace ? colr(track) : null
  ]);
  var COLOR_PRIMARIES_MAP = {
    "bt709": 1,
    // ITU-R BT.709
    "bt470bg": 5,
    // ITU-R BT.470BG
    "smpte170m": 6
    // ITU-R BT.601 525 - SMPTE 170M
  };
  var TRANSFER_CHARACTERISTICS_MAP = {
    "bt709": 1,
    // ITU-R BT.709
    "smpte170m": 6,
    // SMPTE 170M
    "iec61966-2-1": 13
    // IEC 61966-2-1
  };
  var MATRIX_COEFFICIENTS_MAP = {
    "rgb": 0,
    // Identity
    "bt709": 1,
    // ITU-R BT.709
    "bt470bg": 5,
    // ITU-R BT.470BG
    "smpte170m": 6
    // SMPTE 170M
  };
  var colr = (track) => box("colr", [
    ascii("nclx"),
    // Colour type
    u16(COLOR_PRIMARIES_MAP[track.info.decoderConfig.colorSpace.primaries]),
    // Colour primaries
    u16(TRANSFER_CHARACTERISTICS_MAP[track.info.decoderConfig.colorSpace.transfer]),
    // Transfer characteristics
    u16(MATRIX_COEFFICIENTS_MAP[track.info.decoderConfig.colorSpace.matrix]),
    // Matrix coefficients
    u8((track.info.decoderConfig.colorSpace.fullRange ? 1 : 0) << 7)
    // Full range flag
  ]);
  var avcC = (track) => track.info.decoderConfig && box("avcC", [
    // For AVC, description is an AVCDecoderConfigurationRecord, so nothing else to do here
    ...new Uint8Array(track.info.decoderConfig.description)
  ]);
  var hvcC = (track) => track.info.decoderConfig && box("hvcC", [
    // For HEVC, description is a HEVCDecoderConfigurationRecord, so nothing else to do here
    ...new Uint8Array(track.info.decoderConfig.description)
  ]);
  var vpcC = (track) => {
    if (!track.info.decoderConfig) {
      return null;
    }
    let decoderConfig = track.info.decoderConfig;
    if (!decoderConfig.colorSpace) {
      throw new Error(`'colorSpace' is required in the decoder config for VP9.`);
    }
    let parts = decoderConfig.codec.split(".");
    let profile = Number(parts[1]);
    let level = Number(parts[2]);
    let bitDepth = Number(parts[3]);
    let chromaSubsampling = 0;
    let thirdByte = (bitDepth << 4) + (chromaSubsampling << 1) + Number(decoderConfig.colorSpace.fullRange);
    let colourPrimaries = 2;
    let transferCharacteristics = 2;
    let matrixCoefficients = 2;
    return fullBox("vpcC", 1, 0, [
      u8(profile),
      // Profile
      u8(level),
      // Level
      u8(thirdByte),
      // Bit depth, chroma subsampling, full range
      u8(colourPrimaries),
      // Colour primaries
      u8(transferCharacteristics),
      // Transfer characteristics
      u8(matrixCoefficients),
      // Matrix coefficients
      u16(0)
      // Codec initialization data size
    ]);
  };
  var av1C = () => {
    let marker = 1;
    let version = 1;
    let firstByte = (marker << 7) + version;
    return box("av1C", [
      firstByte,
      0,
      0,
      0
    ]);
  };
  var soundSampleDescription = (compressionType, track) => box(compressionType, [
    Array(6).fill(0),
    // Reserved
    u16(1),
    // Data reference index
    u16(0),
    // Version
    u16(0),
    // Revision level
    u32(0),
    // Vendor
    u16(track.info.numberOfChannels),
    // Number of channels
    u16(16),
    // Sample size (bits)
    u16(0),
    // Compression ID
    u16(0),
    // Packet size
    fixed_16_16(track.info.sampleRate)
    // Sample rate
  ], [
    AUDIO_CODEC_TO_CONFIGURATION_BOX[track.info.codec](track)
  ]);
  var esds = (track) => {
    let description = new Uint8Array(track.info.decoderConfig.description);
    return fullBox("esds", 0, 0, [
      // https://stackoverflow.com/a/54803118
      u32(58753152),
      // TAG(3) = Object Descriptor ([2])
      u8(32 + description.byteLength),
      // length of this OD (which includes the next 2 tags)
      u16(1),
      // ES_ID = 1
      u8(0),
      // flags etc = 0
      u32(75530368),
      // TAG(4) = ES Descriptor ([2]) embedded in above OD
      u8(18 + description.byteLength),
      // length of this ESD
      u8(64),
      // MPEG-4 Audio
      u8(21),
      // stream type(6bits)=5 audio, flags(2bits)=1
      u24(0),
      // 24bit buffer size
      u32(130071),
      // max bitrate
      u32(130071),
      // avg bitrate
      u32(92307584),
      // TAG(5) = ASC ([2],[3]) embedded in above OD
      u8(description.byteLength),
      // length
      ...description,
      u32(109084800),
      // TAG(6)
      u8(1),
      // length
      u8(2)
      // data
    ]);
  };
  var dOps = (track) => {
    let preskip = 3840;
    let gain = 0;
    const description = track.info.decoderConfig?.description;
    if (description) {
      if (description.byteLength < 18) {
        throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");
      }
      const view2 = ArrayBuffer.isView(description) ? new DataView(description.buffer, description.byteOffset, description.byteLength) : new DataView(description);
      preskip = view2.getUint16(10, true);
      gain = view2.getInt16(14, true);
    }
    return box("dOps", [
      u8(0),
      // Version
      u8(track.info.numberOfChannels),
      // OutputChannelCount
      u16(preskip),
      u32(track.info.sampleRate),
      // InputSampleRate
      fixed_8_8(gain),
      // OutputGain
      u8(0)
      // ChannelMappingFamily
    ]);
  };
  var stts = (track) => {
    return fullBox("stts", 0, 0, [
      u32(track.timeToSampleTable.length),
      // Number of entries
      track.timeToSampleTable.map((x) => [
        // Time-to-sample table
        u32(x.sampleCount),
        // Sample count
        u32(x.sampleDelta)
        // Sample duration
      ])
    ]);
  };
  var stss = (track) => {
    if (track.samples.every((x) => x.type === "key"))
      return null;
    let keySamples = [...track.samples.entries()].filter(([, sample]) => sample.type === "key");
    return fullBox("stss", 0, 0, [
      u32(keySamples.length),
      // Number of entries
      keySamples.map(([index]) => u32(index + 1))
      // Sync sample table
    ]);
  };
  var stsc = (track) => {
    return fullBox("stsc", 0, 0, [
      u32(track.compactlyCodedChunkTable.length),
      // Number of entries
      track.compactlyCodedChunkTable.map((x) => [
        // Sample-to-chunk table
        u32(x.firstChunk),
        // First chunk
        u32(x.samplesPerChunk),
        // Samples per chunk
        u32(1)
        // Sample description index
      ])
    ]);
  };
  var stsz = (track) => fullBox("stsz", 0, 0, [
    u32(0),
    // Sample size (0 means non-constant size)
    u32(track.samples.length),
    // Number of entries
    track.samples.map((x) => u32(x.size))
    // Sample size table
  ]);
  var stco = (track) => {
    if (track.finalizedChunks.length > 0 && last(track.finalizedChunks).offset >= 2 ** 32) {
      return fullBox("co64", 0, 0, [
        u32(track.finalizedChunks.length),
        // Number of entries
        track.finalizedChunks.map((x) => u64(x.offset))
        // Chunk offset table
      ]);
    }
    return fullBox("stco", 0, 0, [
      u32(track.finalizedChunks.length),
      // Number of entries
      track.finalizedChunks.map((x) => u32(x.offset))
      // Chunk offset table
    ]);
  };
  var ctts = (track) => {
    return fullBox("ctts", 0, 0, [
      u32(track.compositionTimeOffsetTable.length),
      // Number of entries
      track.compositionTimeOffsetTable.map((x) => [
        // Time-to-sample table
        u32(x.sampleCount),
        // Sample count
        u32(x.sampleCompositionTimeOffset)
        // Sample offset
      ])
    ]);
  };
  var mvex = (tracks) => {
    return box("mvex", null, tracks.map(trex));
  };
  var trex = (track) => {
    return fullBox("trex", 0, 0, [
      u32(track.id),
      // Track ID
      u32(1),
      // Default sample description index
      u32(0),
      // Default sample duration
      u32(0),
      // Default sample size
      u32(0)
      // Default sample flags
    ]);
  };
  var moof = (sequenceNumber, tracks) => {
    return box("moof", null, [
      mfhd(sequenceNumber),
      ...tracks.map(traf)
    ]);
  };
  var mfhd = (sequenceNumber) => {
    return fullBox("mfhd", 0, 0, [
      u32(sequenceNumber)
      // Sequence number
    ]);
  };
  var fragmentSampleFlags = (sample) => {
    let byte1 = 0;
    let byte2 = 0;
    let byte3 = 0;
    let byte4 = 0;
    let sampleIsDifferenceSample = sample.type === "delta";
    byte2 |= +sampleIsDifferenceSample;
    if (sampleIsDifferenceSample) {
      byte1 |= 1;
    } else {
      byte1 |= 2;
    }
    return byte1 << 24 | byte2 << 16 | byte3 << 8 | byte4;
  };
  var traf = (track) => {
    return box("traf", null, [
      tfhd(track),
      tfdt(track),
      trun(track)
    ]);
  };
  var tfhd = (track) => {
    let tfFlags = 0;
    tfFlags |= 8;
    tfFlags |= 16;
    tfFlags |= 32;
    tfFlags |= 131072;
    let referenceSample = track.currentChunk.samples[1] ?? track.currentChunk.samples[0];
    let referenceSampleInfo = {
      duration: referenceSample.timescaleUnitsToNextSample,
      size: referenceSample.size,
      flags: fragmentSampleFlags(referenceSample)
    };
    return fullBox("tfhd", 0, tfFlags, [
      u32(track.id),
      // Track ID
      u32(referenceSampleInfo.duration),
      // Default sample duration
      u32(referenceSampleInfo.size),
      // Default sample size
      u32(referenceSampleInfo.flags)
      // Default sample flags
    ]);
  };
  var tfdt = (track) => {
    return fullBox("tfdt", 1, 0, [
      u64(intoTimescale(track.currentChunk.startTimestamp, track.timescale))
      // Base Media Decode Time
    ]);
  };
  var trun = (track) => {
    let allSampleDurations = track.currentChunk.samples.map((x) => x.timescaleUnitsToNextSample);
    let allSampleSizes = track.currentChunk.samples.map((x) => x.size);
    let allSampleFlags = track.currentChunk.samples.map(fragmentSampleFlags);
    let allSampleCompositionTimeOffsets = track.currentChunk.samples.map((x) => intoTimescale(x.presentationTimestamp - x.decodeTimestamp, track.timescale));
    let uniqueSampleDurations = new Set(allSampleDurations);
    let uniqueSampleSizes = new Set(allSampleSizes);
    let uniqueSampleFlags = new Set(allSampleFlags);
    let uniqueSampleCompositionTimeOffsets = new Set(allSampleCompositionTimeOffsets);
    let firstSampleFlagsPresent = uniqueSampleFlags.size === 2 && allSampleFlags[0] !== allSampleFlags[1];
    let sampleDurationPresent = uniqueSampleDurations.size > 1;
    let sampleSizePresent = uniqueSampleSizes.size > 1;
    let sampleFlagsPresent = !firstSampleFlagsPresent && uniqueSampleFlags.size > 1;
    let sampleCompositionTimeOffsetsPresent = uniqueSampleCompositionTimeOffsets.size > 1 || [...uniqueSampleCompositionTimeOffsets].some((x) => x !== 0);
    let flags = 0;
    flags |= 1;
    flags |= 4 * +firstSampleFlagsPresent;
    flags |= 256 * +sampleDurationPresent;
    flags |= 512 * +sampleSizePresent;
    flags |= 1024 * +sampleFlagsPresent;
    flags |= 2048 * +sampleCompositionTimeOffsetsPresent;
    return fullBox("trun", 1, flags, [
      u32(track.currentChunk.samples.length),
      // Sample count
      u32(track.currentChunk.offset - track.currentChunk.moofOffset || 0),
      // Data offset
      firstSampleFlagsPresent ? u32(allSampleFlags[0]) : [],
      track.currentChunk.samples.map((_, i) => [
        sampleDurationPresent ? u32(allSampleDurations[i]) : [],
        // Sample duration
        sampleSizePresent ? u32(allSampleSizes[i]) : [],
        // Sample size
        sampleFlagsPresent ? u32(allSampleFlags[i]) : [],
        // Sample flags
        // Sample composition time offsets
        sampleCompositionTimeOffsetsPresent ? i32(allSampleCompositionTimeOffsets[i]) : []
      ])
    ]);
  };
  var mfra = (tracks) => {
    return box("mfra", null, [
      ...tracks.map(tfra),
      mfro()
    ]);
  };
  var tfra = (track, trackIndex) => {
    let version = 1;
    return fullBox("tfra", version, 0, [
      u32(track.id),
      // Track ID
      u32(63),
      // This specifies that traf number, trun number and sample number are 32-bit ints
      u32(track.finalizedChunks.length),
      // Number of entries
      track.finalizedChunks.map((chunk) => [
        u64(intoTimescale(chunk.startTimestamp, track.timescale)),
        // Time
        u64(chunk.moofOffset),
        // moof offset
        u32(trackIndex + 1),
        // traf number
        u32(1),
        // trun number
        u32(1)
        // Sample number
      ])
    ]);
  };
  var mfro = () => {
    return fullBox("mfro", 0, 0, [
      // This value needs to be overwritten manually from the outside, where the actual size of the enclosing mfra box
      // is known
      u32(0)
      // Size
    ]);
  };
  var VIDEO_CODEC_TO_BOX_NAME = {
    "avc": "avc1",
    "hevc": "hvc1",
    "vp9": "vp09",
    "av1": "av01"
  };
  var VIDEO_CODEC_TO_CONFIGURATION_BOX = {
    "avc": avcC,
    "hevc": hvcC,
    "vp9": vpcC,
    "av1": av1C
  };
  var AUDIO_CODEC_TO_BOX_NAME = {
    "aac": "mp4a",
    "opus": "Opus"
  };
  var AUDIO_CODEC_TO_CONFIGURATION_BOX = {
    "aac": esds,
    "opus": dOps
  };

  // src/target.ts
  var isTarget = Symbol("isTarget");
  var Target = class {
  };
  isTarget;
  var ArrayBufferTarget = class extends Target {
    constructor() {
      super(...arguments);
      this.buffer = null;
    }
  };
  var StreamTarget = class extends Target {
    constructor(options) {
      super();
      this.options = options;
      if (typeof options !== "object") {
        throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");
      }
      if (options.onData) {
        if (typeof options.onData !== "function") {
          throw new TypeError("options.onData, when provided, must be a function.");
        }
        if (options.onData.length < 2) {
          throw new TypeError(
            "options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs."
          );
        }
      }
      if (options.chunked !== void 0 && typeof options.chunked !== "boolean") {
        throw new TypeError("options.chunked, when provided, must be a boolean.");
      }
      if (options.chunkSize !== void 0 && (!Number.isInteger(options.chunkSize) || options.chunkSize < 1024)) {
        throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.");
      }
    }
  };
  var FileSystemWritableFileStreamTarget = class extends Target {
    constructor(stream, options) {
      super();
      this.stream = stream;
      this.options = options;
      if (!(stream instanceof FileSystemWritableFileStream)) {
        throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");
      }
      if (options !== void 0 && typeof options !== "object") {
        throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");
      }
      if (options) {
        if (options.chunkSize !== void 0 && (!Number.isInteger(options.chunkSize) || options.chunkSize <= 0)) {
          throw new TypeError("options.chunkSize, when provided, must be a positive integer");
        }
      }
    }
  };

  // src/writer.ts
  var _helper, _helperView;
  var Writer = class {
    constructor() {
      this.pos = 0;
      __privateAdd(this, _helper, new Uint8Array(8));
      __privateAdd(this, _helperView, new DataView(__privateGet(this, _helper).buffer));
      /**
       * Stores the position from the start of the file to where boxes elements have been written. This is used to
       * rewrite/edit elements that were already added before, and to measure sizes of things.
       */
      this.offsets = /* @__PURE__ */ new WeakMap();
    }
    /** Sets the current position for future writes to a new one. */
    seek(newPos) {
      this.pos = newPos;
    }
    writeU32(value) {
      __privateGet(this, _helperView).setUint32(0, value, false);
      this.write(__privateGet(this, _helper).subarray(0, 4));
    }
    writeU64(value) {
      __privateGet(this, _helperView).setUint32(0, Math.floor(value / 2 ** 32), false);
      __privateGet(this, _helperView).setUint32(4, value, false);
      this.write(__privateGet(this, _helper).subarray(0, 8));
    }
    writeAscii(text) {
      for (let i = 0; i < text.length; i++) {
        __privateGet(this, _helperView).setUint8(i % 8, text.charCodeAt(i));
        if (i % 8 === 7)
          this.write(__privateGet(this, _helper));
      }
      if (text.length % 8 !== 0) {
        this.write(__privateGet(this, _helper).subarray(0, text.length % 8));
      }
    }
    writeBox(box2) {
      this.offsets.set(box2, this.pos);
      if (box2.contents && !box2.children) {
        this.writeBoxHeader(box2, box2.size ?? box2.contents.byteLength + 8);
        this.write(box2.contents);
      } else {
        let startPos = this.pos;
        this.writeBoxHeader(box2, 0);
        if (box2.contents)
          this.write(box2.contents);
        if (box2.children) {
          for (let child of box2.children)
            if (child)
              this.writeBox(child);
        }
        let endPos = this.pos;
        let size = box2.size ?? endPos - startPos;
        this.seek(startPos);
        this.writeBoxHeader(box2, size);
        this.seek(endPos);
      }
    }
    writeBoxHeader(box2, size) {
      this.writeU32(box2.largeSize ? 1 : size);
      this.writeAscii(box2.type);
      if (box2.largeSize)
        this.writeU64(size);
    }
    measureBoxHeader(box2) {
      return 8 + (box2.largeSize ? 8 : 0);
    }
    patchBox(box2) {
      let endPos = this.pos;
      this.seek(this.offsets.get(box2));
      this.writeBox(box2);
      this.seek(endPos);
    }
    measureBox(box2) {
      if (box2.contents && !box2.children) {
        let headerSize = this.measureBoxHeader(box2);
        return headerSize + box2.contents.byteLength;
      } else {
        let result = this.measureBoxHeader(box2);
        if (box2.contents)
          result += box2.contents.byteLength;
        if (box2.children) {
          for (let child of box2.children)
            if (child)
              result += this.measureBox(child);
        }
        return result;
      }
    }
  };
  _helper = new WeakMap();
  _helperView = new WeakMap();
  var _target, _buffer, _bytes, _maxPos, _ensureSize, ensureSize_fn;
  var ArrayBufferTargetWriter = class extends Writer {
    constructor(target) {
      super();
      __privateAdd(this, _ensureSize);
      __privateAdd(this, _target, void 0);
      __privateAdd(this, _buffer, new ArrayBuffer(2 ** 16));
      __privateAdd(this, _bytes, new Uint8Array(__privateGet(this, _buffer)));
      __privateAdd(this, _maxPos, 0);
      __privateSet(this, _target, target);
    }
    write(data) {
      __privateMethod(this, _ensureSize, ensureSize_fn).call(this, this.pos + data.byteLength);
      __privateGet(this, _bytes).set(data, this.pos);
      this.pos += data.byteLength;
      __privateSet(this, _maxPos, Math.max(__privateGet(this, _maxPos), this.pos));
    }
    finalize() {
      __privateMethod(this, _ensureSize, ensureSize_fn).call(this, this.pos);
      __privateGet(this, _target).buffer = __privateGet(this, _buffer).slice(0, Math.max(__privateGet(this, _maxPos), this.pos));
    }
  };
  _target = new WeakMap();
  _buffer = new WeakMap();
  _bytes = new WeakMap();
  _maxPos = new WeakMap();
  _ensureSize = new WeakSet();
  ensureSize_fn = function(size) {
    let newLength = __privateGet(this, _buffer).byteLength;
    while (newLength < size)
      newLength *= 2;
    if (newLength === __privateGet(this, _buffer).byteLength)
      return;
    let newBuffer = new ArrayBuffer(newLength);
    let newBytes = new Uint8Array(newBuffer);
    newBytes.set(__privateGet(this, _bytes), 0);
    __privateSet(this, _buffer, newBuffer);
    __privateSet(this, _bytes, newBytes);
  };
  var DEFAULT_CHUNK_SIZE = 2 ** 24;
  var MAX_CHUNKS_AT_ONCE = 2;
  var _target2, _sections, _chunked, _chunkSize, _chunks, _writeDataIntoChunks, writeDataIntoChunks_fn, _insertSectionIntoChunk, insertSectionIntoChunk_fn, _createChunk, createChunk_fn, _flushChunks, flushChunks_fn;
  var StreamTargetWriter = class extends Writer {
    constructor(target) {
      super();
      __privateAdd(this, _writeDataIntoChunks);
      __privateAdd(this, _insertSectionIntoChunk);
      __privateAdd(this, _createChunk);
      __privateAdd(this, _flushChunks);
      __privateAdd(this, _target2, void 0);
      __privateAdd(this, _sections, []);
      __privateAdd(this, _chunked, void 0);
      __privateAdd(this, _chunkSize, void 0);
      /**
       * The data is divided up into fixed-size chunks, whose contents are first filled in RAM and then flushed out.
       * A chunk is flushed if all of its contents have been written.
       */
      __privateAdd(this, _chunks, []);
      __privateSet(this, _target2, target);
      __privateSet(this, _chunked, target.options?.chunked ?? false);
      __privateSet(this, _chunkSize, target.options?.chunkSize ?? DEFAULT_CHUNK_SIZE);
    }
    write(data) {
      __privateGet(this, _sections).push({
        data: data.slice(),
        start: this.pos
      });
      this.pos += data.byteLength;
    }
    flush() {
      if (__privateGet(this, _sections).length === 0)
        return;
      let chunks = [];
      let sorted = [...__privateGet(this, _sections)].sort((a, b) => a.start - b.start);
      chunks.push({
        start: sorted[0].start,
        size: sorted[0].data.byteLength
      });
      for (let i = 1; i < sorted.length; i++) {
        let lastChunk = chunks[chunks.length - 1];
        let section = sorted[i];
        if (section.start <= lastChunk.start + lastChunk.size) {
          lastChunk.size = Math.max(lastChunk.size, section.start + section.data.byteLength - lastChunk.start);
        } else {
          chunks.push({
            start: section.start,
            size: section.data.byteLength
          });
        }
      }
      for (let chunk of chunks) {
        chunk.data = new Uint8Array(chunk.size);
        for (let section of __privateGet(this, _sections)) {
          if (chunk.start <= section.start && section.start < chunk.start + chunk.size) {
            chunk.data.set(section.data, section.start - chunk.start);
          }
        }
        if (__privateGet(this, _chunked)) {
          __privateMethod(this, _writeDataIntoChunks, writeDataIntoChunks_fn).call(this, chunk.data, chunk.start);
          __privateMethod(this, _flushChunks, flushChunks_fn).call(this);
        } else {
          __privateGet(this, _target2).options.onData?.(chunk.data, chunk.start);
        }
      }
      __privateGet(this, _sections).length = 0;
    }
    finalize() {
      if (__privateGet(this, _chunked)) {
        __privateMethod(this, _flushChunks, flushChunks_fn).call(this, true);
      }
    }
  };
  _target2 = new WeakMap();
  _sections = new WeakMap();
  _chunked = new WeakMap();
  _chunkSize = new WeakMap();
  _chunks = new WeakMap();
  _writeDataIntoChunks = new WeakSet();
  writeDataIntoChunks_fn = function(data, position) {
    let chunkIndex = __privateGet(this, _chunks).findIndex((x) => x.start <= position && position < x.start + __privateGet(this, _chunkSize));
    if (chunkIndex === -1)
      chunkIndex = __privateMethod(this, _createChunk, createChunk_fn).call(this, position);
    let chunk = __privateGet(this, _chunks)[chunkIndex];
    let relativePosition = position - chunk.start;
    let toWrite = data.subarray(0, Math.min(__privateGet(this, _chunkSize) - relativePosition, data.byteLength));
    chunk.data.set(toWrite, relativePosition);
    let section = {
      start: relativePosition,
      end: relativePosition + toWrite.byteLength
    };
    __privateMethod(this, _insertSectionIntoChunk, insertSectionIntoChunk_fn).call(this, chunk, section);
    if (chunk.written[0].start === 0 && chunk.written[0].end === __privateGet(this, _chunkSize)) {
      chunk.shouldFlush = true;
    }
    if (__privateGet(this, _chunks).length > MAX_CHUNKS_AT_ONCE) {
      for (let i = 0; i < __privateGet(this, _chunks).length - 1; i++) {
        __privateGet(this, _chunks)[i].shouldFlush = true;
      }
      __privateMethod(this, _flushChunks, flushChunks_fn).call(this);
    }
    if (toWrite.byteLength < data.byteLength) {
      __privateMethod(this, _writeDataIntoChunks, writeDataIntoChunks_fn).call(this, data.subarray(toWrite.byteLength), position + toWrite.byteLength);
    }
  };
  _insertSectionIntoChunk = new WeakSet();
  insertSectionIntoChunk_fn = function(chunk, section) {
    let low = 0;
    let high = chunk.written.length - 1;
    let index = -1;
    while (low <= high) {
      let mid = Math.floor(low + (high - low + 1) / 2);
      if (chunk.written[mid].start <= section.start) {
        low = mid + 1;
        index = mid;
      } else {
        high = mid - 1;
      }
    }
    chunk.written.splice(index + 1, 0, section);
    if (index === -1 || chunk.written[index].end < section.start)
      index++;
    while (index < chunk.written.length - 1 && chunk.written[index].end >= chunk.written[index + 1].start) {
      chunk.written[index].end = Math.max(chunk.written[index].end, chunk.written[index + 1].end);
      chunk.written.splice(index + 1, 1);
    }
  };
  _createChunk = new WeakSet();
  createChunk_fn = function(includesPosition) {
    let start = Math.floor(includesPosition / __privateGet(this, _chunkSize)) * __privateGet(this, _chunkSize);
    let chunk = {
      start,
      data: new Uint8Array(__privateGet(this, _chunkSize)),
      written: [],
      shouldFlush: false
    };
    __privateGet(this, _chunks).push(chunk);
    __privateGet(this, _chunks).sort((a, b) => a.start - b.start);
    return __privateGet(this, _chunks).indexOf(chunk);
  };
  _flushChunks = new WeakSet();
  flushChunks_fn = function(force = false) {
    for (let i = 0; i < __privateGet(this, _chunks).length; i++) {
      let chunk = __privateGet(this, _chunks)[i];
      if (!chunk.shouldFlush && !force)
        continue;
      for (let section of chunk.written) {
        __privateGet(this, _target2).options.onData?.(
          chunk.data.subarray(section.start, section.end),
          chunk.start + section.start
        );
      }
      __privateGet(this, _chunks).splice(i--, 1);
    }
  };
  var FileSystemWritableFileStreamTargetWriter = class extends StreamTargetWriter {
    constructor(target) {
      super(new StreamTarget({
        onData: (data, position) => target.stream.write({
          type: "write",
          data,
          position
        }),
        chunked: true,
        chunkSize: target.options?.chunkSize
      }));
    }
  };

  // src/muxer.ts
  var GLOBAL_TIMESCALE = 1e3;
  var SUPPORTED_VIDEO_CODECS = ["avc", "hevc", "vp9", "av1"];
  var SUPPORTED_AUDIO_CODECS = ["aac", "opus"];
  var TIMESTAMP_OFFSET = 2082844800;
  var FIRST_TIMESTAMP_BEHAVIORS = ["strict", "offset", "cross-track-offset"];
  var _options, _writer, _ftypSize, _mdat, _videoTrack, _audioTrack, _creationTime, _finalizedChunks, _nextFragmentNumber, _videoSampleQueue, _audioSampleQueue, _finalized, _validateOptions, validateOptions_fn, _writeHeader, writeHeader_fn, _computeMoovSizeUpperBound, computeMoovSizeUpperBound_fn, _prepareTracks, prepareTracks_fn, _generateMpeg4AudioSpecificConfig, generateMpeg4AudioSpecificConfig_fn, _createSampleForTrack, createSampleForTrack_fn, _addSampleToTrack, addSampleToTrack_fn, _validateTimestamp, validateTimestamp_fn, _finalizeCurrentChunk, finalizeCurrentChunk_fn, _finalizeFragment, finalizeFragment_fn, _maybeFlushStreamingTargetWriter, maybeFlushStreamingTargetWriter_fn, _ensureNotFinalized, ensureNotFinalized_fn;
  var Muxer = class {
    constructor(options) {
      __privateAdd(this, _validateOptions);
      __privateAdd(this, _writeHeader);
      __privateAdd(this, _computeMoovSizeUpperBound);
      __privateAdd(this, _prepareTracks);
      // https://wiki.multimedia.cx/index.php/MPEG-4_Audio
      __privateAdd(this, _generateMpeg4AudioSpecificConfig);
      __privateAdd(this, _createSampleForTrack);
      __privateAdd(this, _addSampleToTrack);
      __privateAdd(this, _validateTimestamp);
      __privateAdd(this, _finalizeCurrentChunk);
      __privateAdd(this, _finalizeFragment);
      __privateAdd(this, _maybeFlushStreamingTargetWriter);
      __privateAdd(this, _ensureNotFinalized);
      __privateAdd(this, _options, void 0);
      __privateAdd(this, _writer, void 0);
      __privateAdd(this, _ftypSize, void 0);
      __privateAdd(this, _mdat, void 0);
      __privateAdd(this, _videoTrack, null);
      __privateAdd(this, _audioTrack, null);
      __privateAdd(this, _creationTime, Math.floor(Date.now() / 1e3) + TIMESTAMP_OFFSET);
      __privateAdd(this, _finalizedChunks, []);
      // Fields for fragmented MP4:
      __privateAdd(this, _nextFragmentNumber, 1);
      __privateAdd(this, _videoSampleQueue, []);
      __privateAdd(this, _audioSampleQueue, []);
      __privateAdd(this, _finalized, false);
      __privateMethod(this, _validateOptions, validateOptions_fn).call(this, options);
      options.video = deepClone(options.video);
      options.audio = deepClone(options.audio);
      options.fastStart = deepClone(options.fastStart);
      this.target = options.target;
      __privateSet(this, _options, {
        firstTimestampBehavior: "strict",
        ...options
      });
      if (options.target instanceof ArrayBufferTarget) {
        __privateSet(this, _writer, new ArrayBufferTargetWriter(options.target));
      } else if (options.target instanceof StreamTarget) {
        __privateSet(this, _writer, new StreamTargetWriter(options.target));
      } else if (options.target instanceof FileSystemWritableFileStreamTarget) {
        __privateSet(this, _writer, new FileSystemWritableFileStreamTargetWriter(options.target));
      } else {
        throw new Error(`Invalid target: ${options.target}`);
      }
      __privateMethod(this, _prepareTracks, prepareTracks_fn).call(this);
      __privateMethod(this, _writeHeader, writeHeader_fn).call(this);
    }
    addVideoChunk(sample, meta, timestamp, compositionTimeOffset) {
      if (!(sample instanceof EncodedVideoChunk)) {
        throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");
      }
      if (meta && typeof meta !== "object") {
        throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");
      }
      if (timestamp !== void 0 && (!Number.isFinite(timestamp) || timestamp < 0)) {
        throw new TypeError(
          "addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number."
        );
      }
      if (compositionTimeOffset !== void 0 && !Number.isFinite(compositionTimeOffset)) {
        throw new TypeError(
          "addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number."
        );
      }
      let data = new Uint8Array(sample.byteLength);
      sample.copyTo(data);
      this.addVideoChunkRaw(
        data,
        sample.type,
        timestamp ?? sample.timestamp,
        sample.duration,
        meta,
        compositionTimeOffset
      );
    }
    addVideoChunkRaw(data, type, timestamp, duration, meta, compositionTimeOffset) {
      if (!(data instanceof Uint8Array)) {
        throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");
      }
      if (type !== "key" && type !== "delta") {
        throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");
      }
      if (!Number.isFinite(timestamp) || timestamp < 0) {
        throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");
      }
      if (!Number.isFinite(duration) || duration < 0) {
        throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");
      }
      if (meta && typeof meta !== "object") {
        throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");
      }
      if (compositionTimeOffset !== void 0 && !Number.isFinite(compositionTimeOffset)) {
        throw new TypeError(
          "addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number."
        );
      }
      __privateMethod(this, _ensureNotFinalized, ensureNotFinalized_fn).call(this);
      if (!__privateGet(this, _options).video)
        throw new Error("No video track declared.");
      if (typeof __privateGet(this, _options).fastStart === "object" && __privateGet(this, _videoTrack).samples.length === __privateGet(this, _options).fastStart.expectedVideoChunks) {
        throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${__privateGet(this, _options).fastStart.expectedVideoChunks}).`);
      }
      let videoSample = __privateMethod(this, _createSampleForTrack, createSampleForTrack_fn).call(this, __privateGet(this, _videoTrack), data, type, timestamp, duration, meta, compositionTimeOffset);
      if (__privateGet(this, _options).fastStart === "fragmented" && __privateGet(this, _audioTrack)) {
        while (__privateGet(this, _audioSampleQueue).length > 0 && __privateGet(this, _audioSampleQueue)[0].decodeTimestamp <= videoSample.decodeTimestamp) {
          let audioSample = __privateGet(this, _audioSampleQueue).shift();
          __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _audioTrack), audioSample);
        }
        if (videoSample.decodeTimestamp <= __privateGet(this, _audioTrack).lastDecodeTimestamp) {
          __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _videoTrack), videoSample);
        } else {
          __privateGet(this, _videoSampleQueue).push(videoSample);
        }
      } else {
        __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _videoTrack), videoSample);
      }
    }
    addAudioChunk(sample, meta, timestamp) {
      if (!(sample instanceof EncodedAudioChunk)) {
        throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");
      }
      if (meta && typeof meta !== "object") {
        throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");
      }
      if (timestamp !== void 0 && (!Number.isFinite(timestamp) || timestamp < 0)) {
        throw new TypeError(
          "addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number."
        );
      }
      let data = new Uint8Array(sample.byteLength);
      sample.copyTo(data);
      this.addAudioChunkRaw(data, sample.type, timestamp ?? sample.timestamp, sample.duration, meta);
    }
    addAudioChunkRaw(data, type, timestamp, duration, meta) {
      if (!(data instanceof Uint8Array)) {
        throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");
      }
      if (type !== "key" && type !== "delta") {
        throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");
      }
      if (!Number.isFinite(timestamp) || timestamp < 0) {
        throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");
      }
      if (!Number.isFinite(duration) || duration < 0) {
        throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");
      }
      if (meta && typeof meta !== "object") {
        throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");
      }
      __privateMethod(this, _ensureNotFinalized, ensureNotFinalized_fn).call(this);
      if (!__privateGet(this, _options).audio)
        throw new Error("No audio track declared.");
      if (typeof __privateGet(this, _options).fastStart === "object" && __privateGet(this, _audioTrack).samples.length === __privateGet(this, _options).fastStart.expectedAudioChunks) {
        throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${__privateGet(this, _options).fastStart.expectedAudioChunks}).`);
      }
      let audioSample = __privateMethod(this, _createSampleForTrack, createSampleForTrack_fn).call(this, __privateGet(this, _audioTrack), data, type, timestamp, duration, meta);
      if (__privateGet(this, _options).fastStart === "fragmented" && __privateGet(this, _videoTrack)) {
        while (__privateGet(this, _videoSampleQueue).length > 0 && __privateGet(this, _videoSampleQueue)[0].decodeTimestamp <= audioSample.decodeTimestamp) {
          let videoSample = __privateGet(this, _videoSampleQueue).shift();
          __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _videoTrack), videoSample);
        }
        if (audioSample.decodeTimestamp <= __privateGet(this, _videoTrack).lastDecodeTimestamp) {
          __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _audioTrack), audioSample);
        } else {
          __privateGet(this, _audioSampleQueue).push(audioSample);
        }
      } else {
        __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _audioTrack), audioSample);
      }
    }
    /** Finalizes the file, making it ready for use. Must be called after all video and audio chunks have been added. */
    finalize() {
      if (__privateGet(this, _finalized)) {
        throw new Error("Cannot finalize a muxer more than once.");
      }
      if (__privateGet(this, _options).fastStart === "fragmented") {
        for (let videoSample of __privateGet(this, _videoSampleQueue))
          __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _videoTrack), videoSample);
        for (let audioSample of __privateGet(this, _audioSampleQueue))
          __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _audioTrack), audioSample);
        __privateMethod(this, _finalizeFragment, finalizeFragment_fn).call(this, false);
      } else {
        if (__privateGet(this, _videoTrack))
          __privateMethod(this, _finalizeCurrentChunk, finalizeCurrentChunk_fn).call(this, __privateGet(this, _videoTrack));
        if (__privateGet(this, _audioTrack))
          __privateMethod(this, _finalizeCurrentChunk, finalizeCurrentChunk_fn).call(this, __privateGet(this, _audioTrack));
      }
      let tracks = [__privateGet(this, _videoTrack), __privateGet(this, _audioTrack)].filter(Boolean);
      if (__privateGet(this, _options).fastStart === "in-memory") {
        let mdatSize;
        for (let i = 0; i < 2; i++) {
          let movieBox2 = moov(tracks, __privateGet(this, _creationTime));
          let movieBoxSize = __privateGet(this, _writer).measureBox(movieBox2);
          mdatSize = __privateGet(this, _writer).measureBox(__privateGet(this, _mdat));
          let currentChunkPos = __privateGet(this, _writer).pos + movieBoxSize + mdatSize;
          for (let chunk of __privateGet(this, _finalizedChunks)) {
            chunk.offset = currentChunkPos;
            for (let { data } of chunk.samples) {
              currentChunkPos += data.byteLength;
              mdatSize += data.byteLength;
            }
          }
          if (currentChunkPos < 2 ** 32)
            break;
          if (mdatSize >= 2 ** 32)
            __privateGet(this, _mdat).largeSize = true;
        }
        let movieBox = moov(tracks, __privateGet(this, _creationTime));
        __privateGet(this, _writer).writeBox(movieBox);
        __privateGet(this, _mdat).size = mdatSize;
        __privateGet(this, _writer).writeBox(__privateGet(this, _mdat));
        for (let chunk of __privateGet(this, _finalizedChunks)) {
          for (let sample of chunk.samples) {
            __privateGet(this, _writer).write(sample.data);
            sample.data = null;
          }
        }
      } else if (__privateGet(this, _options).fastStart === "fragmented") {
        let startPos = __privateGet(this, _writer).pos;
        let mfraBox = mfra(tracks);
        __privateGet(this, _writer).writeBox(mfraBox);
        let mfraBoxSize = __privateGet(this, _writer).pos - startPos;
        __privateGet(this, _writer).seek(__privateGet(this, _writer).pos - 4);
        __privateGet(this, _writer).writeU32(mfraBoxSize);
      } else {
        let mdatPos = __privateGet(this, _writer).offsets.get(__privateGet(this, _mdat));
        let mdatSize = __privateGet(this, _writer).pos - mdatPos;
        __privateGet(this, _mdat).size = mdatSize;
        __privateGet(this, _mdat).largeSize = mdatSize >= 2 ** 32;
        __privateGet(this, _writer).patchBox(__privateGet(this, _mdat));
        let movieBox = moov(tracks, __privateGet(this, _creationTime));
        if (typeof __privateGet(this, _options).fastStart === "object") {
          __privateGet(this, _writer).seek(__privateGet(this, _ftypSize));
          __privateGet(this, _writer).writeBox(movieBox);
          let remainingBytes = mdatPos - __privateGet(this, _writer).pos;
          __privateGet(this, _writer).writeBox(free(remainingBytes));
        } else {
          __privateGet(this, _writer).writeBox(movieBox);
        }
      }
      __privateMethod(this, _maybeFlushStreamingTargetWriter, maybeFlushStreamingTargetWriter_fn).call(this);
      __privateGet(this, _writer).finalize();
      __privateSet(this, _finalized, true);
    }
  };
  _options = new WeakMap();
  _writer = new WeakMap();
  _ftypSize = new WeakMap();
  _mdat = new WeakMap();
  _videoTrack = new WeakMap();
  _audioTrack = new WeakMap();
  _creationTime = new WeakMap();
  _finalizedChunks = new WeakMap();
  _nextFragmentNumber = new WeakMap();
  _videoSampleQueue = new WeakMap();
  _audioSampleQueue = new WeakMap();
  _finalized = new WeakMap();
  _validateOptions = new WeakSet();
  validateOptions_fn = function(options) {
    if (typeof options !== "object") {
      throw new TypeError("The muxer requires an options object to be passed to its constructor.");
    }
    if (!(options.target instanceof Target)) {
      throw new TypeError("The target must be provided and an instance of Target.");
    }
    if (options.video) {
      if (!SUPPORTED_VIDEO_CODECS.includes(options.video.codec)) {
        throw new TypeError(`Unsupported video codec: ${options.video.codec}`);
      }
      if (!Number.isInteger(options.video.width) || options.video.width <= 0) {
        throw new TypeError(`Invalid video width: ${options.video.width}. Must be a positive integer.`);
      }
      if (!Number.isInteger(options.video.height) || options.video.height <= 0) {
        throw new TypeError(`Invalid video height: ${options.video.height}. Must be a positive integer.`);
      }
      const videoRotation = options.video.rotation;
      if (typeof videoRotation === "number" && ![0, 90, 180, 270].includes(videoRotation)) {
        throw new TypeError(`Invalid video rotation: ${videoRotation}. Has to be 0, 90, 180 or 270.`);
      } else if (Array.isArray(videoRotation) && (videoRotation.length !== 9 || videoRotation.some((value) => typeof value !== "number"))) {
        throw new TypeError(`Invalid video transformation matrix: ${videoRotation.join()}`);
      }
      if (options.video.frameRate !== void 0 && (!Number.isInteger(options.video.frameRate) || options.video.frameRate <= 0)) {
        throw new TypeError(
          `Invalid video frame rate: ${options.video.frameRate}. Must be a positive integer.`
        );
      }
    }
    if (options.audio) {
      if (!SUPPORTED_AUDIO_CODECS.includes(options.audio.codec)) {
        throw new TypeError(`Unsupported audio codec: ${options.audio.codec}`);
      }
      if (!Number.isInteger(options.audio.numberOfChannels) || options.audio.numberOfChannels <= 0) {
        throw new TypeError(
          `Invalid number of audio channels: ${options.audio.numberOfChannels}. Must be a positive integer.`
        );
      }
      if (!Number.isInteger(options.audio.sampleRate) || options.audio.sampleRate <= 0) {
        throw new TypeError(
          `Invalid audio sample rate: ${options.audio.sampleRate}. Must be a positive integer.`
        );
      }
    }
    if (options.firstTimestampBehavior && !FIRST_TIMESTAMP_BEHAVIORS.includes(options.firstTimestampBehavior)) {
      throw new TypeError(`Invalid first timestamp behavior: ${options.firstTimestampBehavior}`);
    }
    if (typeof options.fastStart === "object") {
      if (options.video) {
        if (options.fastStart.expectedVideoChunks === void 0) {
          throw new TypeError(`'fastStart' is an object but is missing property 'expectedVideoChunks'.`);
        } else if (!Number.isInteger(options.fastStart.expectedVideoChunks) || options.fastStart.expectedVideoChunks < 0) {
          throw new TypeError(`'expectedVideoChunks' must be a non-negative integer.`);
        }
      }
      if (options.audio) {
        if (options.fastStart.expectedAudioChunks === void 0) {
          throw new TypeError(`'fastStart' is an object but is missing property 'expectedAudioChunks'.`);
        } else if (!Number.isInteger(options.fastStart.expectedAudioChunks) || options.fastStart.expectedAudioChunks < 0) {
          throw new TypeError(`'expectedAudioChunks' must be a non-negative integer.`);
        }
      }
    } else if (![false, "in-memory", "fragmented"].includes(options.fastStart)) {
      throw new TypeError(`'fastStart' option must be false, 'in-memory', 'fragmented' or an object.`);
    }
    if (options.minFragmentDuration !== void 0 && (!Number.isFinite(options.minFragmentDuration) || options.minFragmentDuration < 0)) {
      throw new TypeError(`'minFragmentDuration' must be a non-negative number.`);
    }
  };
  _writeHeader = new WeakSet();
  writeHeader_fn = function() {
    __privateGet(this, _writer).writeBox(ftyp({
      holdsAvc: __privateGet(this, _options).video?.codec === "avc",
      fragmented: __privateGet(this, _options).fastStart === "fragmented"
    }));
    __privateSet(this, _ftypSize, __privateGet(this, _writer).pos);
    if (__privateGet(this, _options).fastStart === "in-memory") {
      __privateSet(this, _mdat, mdat(false));
    } else if (__privateGet(this, _options).fastStart === "fragmented") {
    } else {
      if (typeof __privateGet(this, _options).fastStart === "object") {
        let moovSizeUpperBound = __privateMethod(this, _computeMoovSizeUpperBound, computeMoovSizeUpperBound_fn).call(this);
        __privateGet(this, _writer).seek(__privateGet(this, _writer).pos + moovSizeUpperBound);
      }
      __privateSet(this, _mdat, mdat(true));
      __privateGet(this, _writer).writeBox(__privateGet(this, _mdat));
    }
    __privateMethod(this, _maybeFlushStreamingTargetWriter, maybeFlushStreamingTargetWriter_fn).call(this);
  };
  _computeMoovSizeUpperBound = new WeakSet();
  computeMoovSizeUpperBound_fn = function() {
    if (typeof __privateGet(this, _options).fastStart !== "object")
      return;
    let upperBound = 0;
    let sampleCounts = [
      __privateGet(this, _options).fastStart.expectedVideoChunks,
      __privateGet(this, _options).fastStart.expectedAudioChunks
    ];
    for (let n of sampleCounts) {
      if (!n)
        continue;
      upperBound += (4 + 4) * Math.ceil(2 / 3 * n);
      upperBound += 4 * n;
      upperBound += (4 + 4 + 4) * Math.ceil(2 / 3 * n);
      upperBound += 4 * n;
      upperBound += 8 * n;
    }
    upperBound += 4096;
    return upperBound;
  };
  _prepareTracks = new WeakSet();
  prepareTracks_fn = function() {
    if (__privateGet(this, _options).video) {
      __privateSet(this, _videoTrack, {
        id: 1,
        info: {
          type: "video",
          codec: __privateGet(this, _options).video.codec,
          width: __privateGet(this, _options).video.width,
          height: __privateGet(this, _options).video.height,
          rotation: __privateGet(this, _options).video.rotation ?? 0,
          decoderConfig: null
        },
        // The fallback contains many common frame rates as factors
        timescale: __privateGet(this, _options).video.frameRate ?? 57600,
        samples: [],
        finalizedChunks: [],
        currentChunk: null,
        firstDecodeTimestamp: void 0,
        lastDecodeTimestamp: -1,
        timeToSampleTable: [],
        compositionTimeOffsetTable: [],
        lastTimescaleUnits: null,
        lastSample: null,
        compactlyCodedChunkTable: []
      });
    }
    if (__privateGet(this, _options).audio) {
      __privateSet(this, _audioTrack, {
        id: __privateGet(this, _options).video ? 2 : 1,
        info: {
          type: "audio",
          codec: __privateGet(this, _options).audio.codec,
          numberOfChannels: __privateGet(this, _options).audio.numberOfChannels,
          sampleRate: __privateGet(this, _options).audio.sampleRate,
          decoderConfig: null
        },
        timescale: __privateGet(this, _options).audio.sampleRate,
        samples: [],
        finalizedChunks: [],
        currentChunk: null,
        firstDecodeTimestamp: void 0,
        lastDecodeTimestamp: -1,
        timeToSampleTable: [],
        compositionTimeOffsetTable: [],
        lastTimescaleUnits: null,
        lastSample: null,
        compactlyCodedChunkTable: []
      });
      if (__privateGet(this, _options).audio.codec === "aac") {
        let guessedCodecPrivate = __privateMethod(this, _generateMpeg4AudioSpecificConfig, generateMpeg4AudioSpecificConfig_fn).call(
          this,
          2,
          // Object type for AAC-LC, since it's the most common
          __privateGet(this, _options).audio.sampleRate,
          __privateGet(this, _options).audio.numberOfChannels
        );
        __privateGet(this, _audioTrack).info.decoderConfig = {
          codec: __privateGet(this, _options).audio.codec,
          description: guessedCodecPrivate,
          numberOfChannels: __privateGet(this, _options).audio.numberOfChannels,
          sampleRate: __privateGet(this, _options).audio.sampleRate
        };
      }
    }
  };
  _generateMpeg4AudioSpecificConfig = new WeakSet();
  generateMpeg4AudioSpecificConfig_fn = function(objectType, sampleRate, numberOfChannels) {
    let frequencyIndices = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350];
    let frequencyIndex = frequencyIndices.indexOf(sampleRate);
    let channelConfig = numberOfChannels;
    let configBits = "";
    configBits += objectType.toString(2).padStart(5, "0");
    configBits += frequencyIndex.toString(2).padStart(4, "0");
    if (frequencyIndex === 15)
      configBits += sampleRate.toString(2).padStart(24, "0");
    configBits += channelConfig.toString(2).padStart(4, "0");
    let paddingLength = Math.ceil(configBits.length / 8) * 8;
    configBits = configBits.padEnd(paddingLength, "0");
    let configBytes = new Uint8Array(configBits.length / 8);
    for (let i = 0; i < configBits.length; i += 8) {
      configBytes[i / 8] = parseInt(configBits.slice(i, i + 8), 2);
    }
    return configBytes;
  };
  _createSampleForTrack = new WeakSet();
  createSampleForTrack_fn = function(track, data, type, timestamp, duration, meta, compositionTimeOffset) {
    let presentationTimestampInSeconds = timestamp / 1e6;
    let decodeTimestampInSeconds = (timestamp - (compositionTimeOffset ?? 0)) / 1e6;
    let durationInSeconds = duration / 1e6;
    let adjusted = __privateMethod(this, _validateTimestamp, validateTimestamp_fn).call(this, presentationTimestampInSeconds, decodeTimestampInSeconds, track);
    presentationTimestampInSeconds = adjusted.presentationTimestamp;
    decodeTimestampInSeconds = adjusted.decodeTimestamp;
    if (meta?.decoderConfig) {
      if (track.info.decoderConfig === null) {
        track.info.decoderConfig = meta.decoderConfig;
      } else {
        Object.assign(track.info.decoderConfig, meta.decoderConfig);
      }
    }
    let sample = {
      presentationTimestamp: presentationTimestampInSeconds,
      decodeTimestamp: decodeTimestampInSeconds,
      duration: durationInSeconds,
      data,
      size: data.byteLength,
      type,
      // Will be refined once the next sample comes in
      timescaleUnitsToNextSample: intoTimescale(durationInSeconds, track.timescale)
    };
    return sample;
  };
  _addSampleToTrack = new WeakSet();
  addSampleToTrack_fn = function(track, sample) {
    if (__privateGet(this, _options).fastStart !== "fragmented") {
      track.samples.push(sample);
    }
    const sampleCompositionTimeOffset = intoTimescale(sample.presentationTimestamp - sample.decodeTimestamp, track.timescale);
    if (track.lastTimescaleUnits !== null) {
      let timescaleUnits = intoTimescale(sample.decodeTimestamp, track.timescale, false);
      let delta = Math.round(timescaleUnits - track.lastTimescaleUnits);
      track.lastTimescaleUnits += delta;
      track.lastSample.timescaleUnitsToNextSample = delta;
      if (__privateGet(this, _options).fastStart !== "fragmented") {
        let lastTableEntry = last(track.timeToSampleTable);
        if (lastTableEntry.sampleCount === 1) {
          lastTableEntry.sampleDelta = delta;
          lastTableEntry.sampleCount++;
        } else if (lastTableEntry.sampleDelta === delta) {
          lastTableEntry.sampleCount++;
        } else {
          lastTableEntry.sampleCount--;
          track.timeToSampleTable.push({
            sampleCount: 2,
            sampleDelta: delta
          });
        }
        const lastCompositionTimeOffsetTableEntry = last(track.compositionTimeOffsetTable);
        if (lastCompositionTimeOffsetTableEntry.sampleCompositionTimeOffset === sampleCompositionTimeOffset) {
          lastCompositionTimeOffsetTableEntry.sampleCount++;
        } else {
          track.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset
          });
        }
      }
    } else {
      track.lastTimescaleUnits = 0;
      if (__privateGet(this, _options).fastStart !== "fragmented") {
        track.timeToSampleTable.push({
          sampleCount: 1,
          sampleDelta: intoTimescale(sample.duration, track.timescale)
        });
        track.compositionTimeOffsetTable.push({
          sampleCount: 1,
          sampleCompositionTimeOffset
        });
      }
    }
    track.lastSample = sample;
    let beginNewChunk = false;
    if (!track.currentChunk) {
      beginNewChunk = true;
    } else {
      let currentChunkDuration = sample.presentationTimestamp - track.currentChunk.startTimestamp;
      if (__privateGet(this, _options).fastStart === "fragmented") {
        let mostImportantTrack = __privateGet(this, _videoTrack) ?? __privateGet(this, _audioTrack);
        const chunkDuration = __privateGet(this, _options).minFragmentDuration ?? 1;
        if (track === mostImportantTrack && sample.type === "key" && currentChunkDuration >= chunkDuration) {
          beginNewChunk = true;
          __privateMethod(this, _finalizeFragment, finalizeFragment_fn).call(this);
        }
      } else {
        beginNewChunk = currentChunkDuration >= 0.5;
      }
    }
    if (beginNewChunk) {
      if (track.currentChunk) {
        __privateMethod(this, _finalizeCurrentChunk, finalizeCurrentChunk_fn).call(this, track);
      }
      track.currentChunk = {
        startTimestamp: sample.presentationTimestamp,
        samples: []
      };
    }
    track.currentChunk.samples.push(sample);
  };
  _validateTimestamp = new WeakSet();
  validateTimestamp_fn = function(presentationTimestamp, decodeTimestamp, track) {
    const strictTimestampBehavior = __privateGet(this, _options).firstTimestampBehavior === "strict";
    const noLastDecodeTimestamp = track.lastDecodeTimestamp === -1;
    const timestampNonZero = decodeTimestamp !== 0;
    if (strictTimestampBehavior && noLastDecodeTimestamp && timestampNonZero) {
      throw new Error(
        `The first chunk for your media track must have a timestamp of 0 (received DTS=${decodeTimestamp}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`
      );
    } else if (__privateGet(this, _options).firstTimestampBehavior === "offset" || __privateGet(this, _options).firstTimestampBehavior === "cross-track-offset") {
      if (track.firstDecodeTimestamp === void 0) {
        track.firstDecodeTimestamp = decodeTimestamp;
      }
      let baseDecodeTimestamp;
      if (__privateGet(this, _options).firstTimestampBehavior === "offset") {
        baseDecodeTimestamp = track.firstDecodeTimestamp;
      } else {
        baseDecodeTimestamp = Math.min(
          __privateGet(this, _videoTrack)?.firstDecodeTimestamp ?? Infinity,
          __privateGet(this, _audioTrack)?.firstDecodeTimestamp ?? Infinity
        );
      }
      decodeTimestamp -= baseDecodeTimestamp;
      presentationTimestamp -= baseDecodeTimestamp;
    }
    if (decodeTimestamp < track.lastDecodeTimestamp) {
      throw new Error(
        `Timestamps must be monotonically increasing (DTS went from ${track.lastDecodeTimestamp * 1e6} to ${decodeTimestamp * 1e6}).`
      );
    }
    track.lastDecodeTimestamp = decodeTimestamp;
    return { presentationTimestamp, decodeTimestamp };
  };
  _finalizeCurrentChunk = new WeakSet();
  finalizeCurrentChunk_fn = function(track) {
    if (__privateGet(this, _options).fastStart === "fragmented") {
      throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");
    }
    if (!track.currentChunk)
      return;
    track.finalizedChunks.push(track.currentChunk);
    __privateGet(this, _finalizedChunks).push(track.currentChunk);
    if (track.compactlyCodedChunkTable.length === 0 || last(track.compactlyCodedChunkTable).samplesPerChunk !== track.currentChunk.samples.length) {
      track.compactlyCodedChunkTable.push({
        firstChunk: track.finalizedChunks.length,
        // 1-indexed
        samplesPerChunk: track.currentChunk.samples.length
      });
    }
    if (__privateGet(this, _options).fastStart === "in-memory") {
      track.currentChunk.offset = 0;
      return;
    }
    track.currentChunk.offset = __privateGet(this, _writer).pos;
    for (let sample of track.currentChunk.samples) {
      __privateGet(this, _writer).write(sample.data);
      sample.data = null;
    }
    __privateMethod(this, _maybeFlushStreamingTargetWriter, maybeFlushStreamingTargetWriter_fn).call(this);
  };
  _finalizeFragment = new WeakSet();
  finalizeFragment_fn = function(flushStreamingWriter = true) {
    if (__privateGet(this, _options).fastStart !== "fragmented") {
      throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");
    }
    let tracks = [__privateGet(this, _videoTrack), __privateGet(this, _audioTrack)].filter((track) => track && track.currentChunk);
    if (tracks.length === 0)
      return;
    let fragmentNumber = __privateWrapper(this, _nextFragmentNumber)._++;
    if (fragmentNumber === 1) {
      let movieBox = moov(tracks, __privateGet(this, _creationTime), true);
      __privateGet(this, _writer).writeBox(movieBox);
    }
    let moofOffset = __privateGet(this, _writer).pos;
    let moofBox = moof(fragmentNumber, tracks);
    __privateGet(this, _writer).writeBox(moofBox);
    {
      let mdatBox = mdat(false);
      let totalTrackSampleSize = 0;
      for (let track of tracks) {
        for (let sample of track.currentChunk.samples) {
          totalTrackSampleSize += sample.size;
        }
      }
      let mdatSize = __privateGet(this, _writer).measureBox(mdatBox) + totalTrackSampleSize;
      if (mdatSize >= 2 ** 32) {
        mdatBox.largeSize = true;
        mdatSize = __privateGet(this, _writer).measureBox(mdatBox) + totalTrackSampleSize;
      }
      mdatBox.size = mdatSize;
      __privateGet(this, _writer).writeBox(mdatBox);
    }
    for (let track of tracks) {
      track.currentChunk.offset = __privateGet(this, _writer).pos;
      track.currentChunk.moofOffset = moofOffset;
      for (let sample of track.currentChunk.samples) {
        __privateGet(this, _writer).write(sample.data);
        sample.data = null;
      }
    }
    let endPos = __privateGet(this, _writer).pos;
    __privateGet(this, _writer).seek(__privateGet(this, _writer).offsets.get(moofBox));
    let newMoofBox = moof(fragmentNumber, tracks);
    __privateGet(this, _writer).writeBox(newMoofBox);
    __privateGet(this, _writer).seek(endPos);
    for (let track of tracks) {
      track.finalizedChunks.push(track.currentChunk);
      __privateGet(this, _finalizedChunks).push(track.currentChunk);
      track.currentChunk = null;
    }
    if (flushStreamingWriter) {
      __privateMethod(this, _maybeFlushStreamingTargetWriter, maybeFlushStreamingTargetWriter_fn).call(this);
    }
  };
  _maybeFlushStreamingTargetWriter = new WeakSet();
  maybeFlushStreamingTargetWriter_fn = function() {
    if (__privateGet(this, _writer) instanceof StreamTargetWriter) {
      __privateGet(this, _writer).flush();
    }
  };
  _ensureNotFinalized = new WeakSet();
  ensureNotFinalized_fn = function() {
    if (__privateGet(this, _finalized)) {
      throw new Error("Cannot add new video or audio chunks after the file has been finalized.");
    }
  };
  return __toCommonJS(src_exports);
})();
if (typeof module === "object" && typeof module.exports === "object") Object.assign(module.exports, Mp4Muxer)
;
//---------------------------------------------------------------------
//
// QR Code Generator for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//  http://www.opensource.org/licenses/mit-license.php
//
// The word 'QR Code' is registered trademark of
// DENSO WAVE INCORPORATED
//  http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------

var qrcode = function() {

  //---------------------------------------------------------------------
  // qrcode
  //---------------------------------------------------------------------

  /**
   * qrcode
   * @param typeNumber 1 to 40
   * @param errorCorrectionLevel 'L','M','Q','H'
   */
  var qrcode = function(typeNumber, errorCorrectionLevel) {

    var PAD0 = 0xEC;
    var PAD1 = 0x11;

    var _typeNumber = typeNumber;
    var _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
    var _modules = null;
    var _moduleCount = 0;
    var _dataCache = null;
    var _dataList = [];

    var _this = {};

    var makeImpl = function(test, maskPattern) {

      _moduleCount = _typeNumber * 4 + 17;
      _modules = function(moduleCount) {
        var modules = new Array(moduleCount);
        for (var row = 0; row < moduleCount; row += 1) {
          modules[row] = new Array(moduleCount);
          for (var col = 0; col < moduleCount; col += 1) {
            modules[row][col] = null;
          }
        }
        return modules;
      }(_moduleCount);

      setupPositionProbePattern(0, 0);
      setupPositionProbePattern(_moduleCount - 7, 0);
      setupPositionProbePattern(0, _moduleCount - 7);
      setupPositionAdjustPattern();
      setupTimingPattern();
      setupTypeInfo(test, maskPattern);

      if (_typeNumber >= 7) {
        setupTypeNumber(test);
      }

      if (_dataCache == null) {
        _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
      }

      mapData(_dataCache, maskPattern);
    };

    var setupPositionProbePattern = function(row, col) {

      for (var r = -1; r <= 7; r += 1) {

        if (row + r <= -1 || _moduleCount <= row + r) continue;

        for (var c = -1; c <= 7; c += 1) {

          if (col + c <= -1 || _moduleCount <= col + c) continue;

          if ( (0 <= r && r <= 6 && (c == 0 || c == 6) )
              || (0 <= c && c <= 6 && (r == 0 || r == 6) )
              || (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
            _modules[row + r][col + c] = true;
          } else {
            _modules[row + r][col + c] = false;
          }
        }
      }
    };

    var getBestMaskPattern = function() {

      var minLostPoint = 0;
      var pattern = 0;

      for (var i = 0; i < 8; i += 1) {

        makeImpl(true, i);

        var lostPoint = QRUtil.getLostPoint(_this);

        if (i == 0 || minLostPoint > lostPoint) {
          minLostPoint = lostPoint;
          pattern = i;
        }
      }

      return pattern;
    };

    var setupTimingPattern = function() {

      for (var r = 8; r < _moduleCount - 8; r += 1) {
        if (_modules[r][6] != null) {
          continue;
        }
        _modules[r][6] = (r % 2 == 0);
      }

      for (var c = 8; c < _moduleCount - 8; c += 1) {
        if (_modules[6][c] != null) {
          continue;
        }
        _modules[6][c] = (c % 2 == 0);
      }
    };

    var setupPositionAdjustPattern = function() {

      var pos = QRUtil.getPatternPosition(_typeNumber);

      for (var i = 0; i < pos.length; i += 1) {

        for (var j = 0; j < pos.length; j += 1) {

          var row = pos[i];
          var col = pos[j];

          if (_modules[row][col] != null) {
            continue;
          }

          for (var r = -2; r <= 2; r += 1) {

            for (var c = -2; c <= 2; c += 1) {

              if (r == -2 || r == 2 || c == -2 || c == 2
                  || (r == 0 && c == 0) ) {
                _modules[row + r][col + c] = true;
              } else {
                _modules[row + r][col + c] = false;
              }
            }
          }
        }
      }
    };

    var setupTypeNumber = function(test) {

      var bits = QRUtil.getBCHTypeNumber(_typeNumber);

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
      }

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
      }
    };

    var setupTypeInfo = function(test, maskPattern) {

      var data = (_errorCorrectionLevel << 3) | maskPattern;
      var bits = QRUtil.getBCHTypeInfo(data);

      // vertical
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 6) {
          _modules[i][8] = mod;
        } else if (i < 8) {
          _modules[i + 1][8] = mod;
        } else {
          _modules[_moduleCount - 15 + i][8] = mod;
        }
      }

      // horizontal
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 8) {
          _modules[8][_moduleCount - i - 1] = mod;
        } else if (i < 9) {
          _modules[8][15 - i - 1 + 1] = mod;
        } else {
          _modules[8][15 - i - 1] = mod;
        }
      }

      // fixed module
      _modules[_moduleCount - 8][8] = (!test);
    };

    var mapData = function(data, maskPattern) {

      var inc = -1;
      var row = _moduleCount - 1;
      var bitIndex = 7;
      var byteIndex = 0;
      var maskFunc = QRUtil.getMaskFunction(maskPattern);

      for (var col = _moduleCount - 1; col > 0; col -= 2) {

        if (col == 6) col -= 1;

        while (true) {

          for (var c = 0; c < 2; c += 1) {

            if (_modules[row][col - c] == null) {

              var dark = false;

              if (byteIndex < data.length) {
                dark = ( ( (data[byteIndex] >>> bitIndex) & 1) == 1);
              }

              var mask = maskFunc(row, col - c);

              if (mask) {
                dark = !dark;
              }

              _modules[row][col - c] = dark;
              bitIndex -= 1;

              if (bitIndex == -1) {
                byteIndex += 1;
                bitIndex = 7;
              }
            }
          }

          row += inc;

          if (row < 0 || _moduleCount <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    };

    var createBytes = function(buffer, rsBlocks) {

      var offset = 0;

      var maxDcCount = 0;
      var maxEcCount = 0;

      var dcdata = new Array(rsBlocks.length);
      var ecdata = new Array(rsBlocks.length);

      for (var r = 0; r < rsBlocks.length; r += 1) {

        var dcCount = rsBlocks[r].dataCount;
        var ecCount = rsBlocks[r].totalCount - dcCount;

        maxDcCount = Math.max(maxDcCount, dcCount);
        maxEcCount = Math.max(maxEcCount, ecCount);

        dcdata[r] = new Array(dcCount);

        for (var i = 0; i < dcdata[r].length; i += 1) {
          dcdata[r][i] = 0xff & buffer.getBuffer()[i + offset];
        }
        offset += dcCount;

        var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
        var rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);

        var modPoly = rawPoly.mod(rsPoly);
        ecdata[r] = new Array(rsPoly.getLength() - 1);
        for (var i = 0; i < ecdata[r].length; i += 1) {
          var modIndex = i + modPoly.getLength() - ecdata[r].length;
          ecdata[r][i] = (modIndex >= 0)? modPoly.getAt(modIndex) : 0;
        }
      }

      var totalCodeCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalCodeCount += rsBlocks[i].totalCount;
      }

      var data = new Array(totalCodeCount);
      var index = 0;

      for (var i = 0; i < maxDcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < dcdata[r].length) {
            data[index] = dcdata[r][i];
            index += 1;
          }
        }
      }

      for (var i = 0; i < maxEcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < ecdata[r].length) {
            data[index] = ecdata[r][i];
            index += 1;
          }
        }
      }

      return data;
    };

    var createData = function(typeNumber, errorCorrectionLevel, dataList) {

      var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectionLevel);

      var buffer = qrBitBuffer();

      for (var i = 0; i < dataList.length; i += 1) {
        var data = dataList[i];
        buffer.put(data.getMode(), 4);
        buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
        data.write(buffer);
      }

      // calc num max data.
      var totalDataCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalDataCount += rsBlocks[i].dataCount;
      }

      if (buffer.getLengthInBits() > totalDataCount * 8) {
        throw 'code length overflow. ('
          + buffer.getLengthInBits()
          + '>'
          + totalDataCount * 8
          + ')';
      }

      // end code
      if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
        buffer.put(0, 4);
      }

      // padding
      while (buffer.getLengthInBits() % 8 != 0) {
        buffer.putBit(false);
      }

      // padding
      while (true) {

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD0, 8);

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD1, 8);
      }

      return createBytes(buffer, rsBlocks);
    };

    _this.addData = function(data, mode) {

      mode = mode || 'Byte';

      var newData = null;

      switch(mode) {
      case 'Numeric' :
        newData = qrNumber(data);
        break;
      case 'Alphanumeric' :
        newData = qrAlphaNum(data);
        break;
      case 'Byte' :
        newData = qr8BitByte(data);
        break;
      case 'Kanji' :
        newData = qrKanji(data);
        break;
      default :
        throw 'mode:' + mode;
      }

      _dataList.push(newData);
      _dataCache = null;
    };

    _this.isDark = function(row, col) {
      if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
        throw row + ',' + col;
      }
      return _modules[row][col];
    };

    _this.getModuleCount = function() {
      return _moduleCount;
    };

    _this.make = function() {
      if (_typeNumber < 1) {
        var typeNumber = 1;

        for (; typeNumber < 40; typeNumber++) {
          var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, _errorCorrectionLevel);
          var buffer = qrBitBuffer();

          for (var i = 0; i < _dataList.length; i++) {
            var data = _dataList[i];
            buffer.put(data.getMode(), 4);
            buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
            data.write(buffer);
          }

          var totalDataCount = 0;
          for (var i = 0; i < rsBlocks.length; i++) {
            totalDataCount += rsBlocks[i].dataCount;
          }

          if (buffer.getLengthInBits() <= totalDataCount * 8) {
            break;
          }
        }

        _typeNumber = typeNumber;
      }

      makeImpl(false, getBestMaskPattern() );
    };

    _this.createTableTag = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var qrHtml = '';

      qrHtml += '<table style="';
      qrHtml += ' border-width: 0px; border-style: none;';
      qrHtml += ' border-collapse: collapse;';
      qrHtml += ' padding: 0px; margin: ' + margin + 'px;';
      qrHtml += '">';
      qrHtml += '<tbody>';

      for (var r = 0; r < _this.getModuleCount(); r += 1) {

        qrHtml += '<tr>';

        for (var c = 0; c < _this.getModuleCount(); c += 1) {
          qrHtml += '<td style="';
          qrHtml += ' border-width: 0px; border-style: none;';
          qrHtml += ' border-collapse: collapse;';
          qrHtml += ' padding: 0px; margin: 0px;';
          qrHtml += ' width: ' + cellSize + 'px;';
          qrHtml += ' height: ' + cellSize + 'px;';
          qrHtml += ' background-color: ';
          qrHtml += _this.isDark(r, c)? '#000000' : '#ffffff';
          qrHtml += ';';
          qrHtml += '"/>';
        }

        qrHtml += '</tr>';
      }

      qrHtml += '</tbody>';
      qrHtml += '</table>';

      return qrHtml;
    };

    _this.createSvgTag = function(cellSize, margin, alt, title) {

      var opts = {};
      if (typeof arguments[0] == 'object') {
        // Called by options.
        opts = arguments[0];
        // overwrite cellSize and margin.
        cellSize = opts.cellSize;
        margin = opts.margin;
        alt = opts.alt;
        title = opts.title;
      }

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      // Compose alt property surrogate
      alt = (typeof alt === 'string') ? {text: alt} : alt || {};
      alt.text = alt.text || null;
      alt.id = (alt.text) ? alt.id || 'qrcode-description' : null;

      // Compose title property surrogate
      title = (typeof title === 'string') ? {text: title} : title || {};
      title.text = title.text || null;
      title.id = (title.text) ? title.id || 'qrcode-title' : null;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var c, mc, r, mr, qrSvg='', rect;

      rect = 'l' + cellSize + ',0 0,' + cellSize +
        ' -' + cellSize + ',0 0,-' + cellSize + 'z ';

      qrSvg += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
      qrSvg += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : '';
      qrSvg += ' viewBox="0 0 ' + size + ' ' + size + '" ';
      qrSvg += ' preserveAspectRatio="xMinYMin meet"';
      qrSvg += (title.text || alt.text) ? ' role="img" aria-labelledby="' +
          escapeXml([title.id, alt.id].join(' ').trim() ) + '"' : '';
      qrSvg += '>';
      qrSvg += (title.text) ? '<title id="' + escapeXml(title.id) + '">' +
          escapeXml(title.text) + '</title>' : '';
      qrSvg += (alt.text) ? '<description id="' + escapeXml(alt.id) + '">' +
          escapeXml(alt.text) + '</description>' : '';
      qrSvg += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
      qrSvg += '<path d="';

      for (r = 0; r < _this.getModuleCount(); r += 1) {
        mr = r * cellSize + margin;
        for (c = 0; c < _this.getModuleCount(); c += 1) {
          if (_this.isDark(r, c) ) {
            mc = c*cellSize+margin;
            qrSvg += 'M' + mc + ',' + mr + rect;
          }
        }
      }

      qrSvg += '" stroke="transparent" fill="black"/>';
      qrSvg += '</svg>';

      return qrSvg;
    };

    _this.createDataURL = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      return createDataURL(size, size, function(x, y) {
        if (min <= x && x < max && min <= y && y < max) {
          var c = Math.floor( (x - min) / cellSize);
          var r = Math.floor( (y - min) / cellSize);
          return _this.isDark(r, c)? 0 : 1;
        } else {
          return 1;
        }
      } );
    };

    _this.createImgTag = function(cellSize, margin, alt) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;

      var img = '';
      img += '<img';
      img += '\u0020src="';
      img += _this.createDataURL(cellSize, margin);
      img += '"';
      img += '\u0020width="';
      img += size;
      img += '"';
      img += '\u0020height="';
      img += size;
      img += '"';
      if (alt) {
        img += '\u0020alt="';
        img += escapeXml(alt);
        img += '"';
      }
      img += '/>';

      return img;
    };

    var escapeXml = function(s) {
      var escaped = '';
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charAt(i);
        switch(c) {
        case '<': escaped += '&lt;'; break;
        case '>': escaped += '&gt;'; break;
        case '&': escaped += '&amp;'; break;
        case '"': escaped += '&quot;'; break;
        default : escaped += c; break;
        }
      }
      return escaped;
    };

    var _createHalfASCII = function(margin) {
      var cellSize = 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r1, r2, p;

      var blocks = {
        '██': '█',
        '█ ': '▀',
        ' █': '▄',
        '  ': ' '
      };

      var blocksLastLineNoMargin = {
        '██': '▀',
        '█ ': '▀',
        ' █': ' ',
        '  ': ' '
      };

      var ascii = '';
      for (y = 0; y < size; y += 2) {
        r1 = Math.floor((y - min) / cellSize);
        r2 = Math.floor((y + 1 - min) / cellSize);
        for (x = 0; x < size; x += 1) {
          p = '█';

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
            p = ' ';
          }

          if (min <= x && x < max && min <= y+1 && y+1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
            p += ' ';
          }
          else {
            p += '█';
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          ascii += (margin < 1 && y+1 >= max) ? blocksLastLineNoMargin[p] : blocks[p];
        }

        ascii += '\n';
      }

      if (size % 2 && margin > 0) {
        return ascii.substring(0, ascii.length - size - 1) + Array(size+1).join('▀');
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.createASCII = function(cellSize, margin) {
      cellSize = cellSize || 1;

      if (cellSize < 2) {
        return _createHalfASCII(margin);
      }

      cellSize -= 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r, p;

      var white = Array(cellSize+1).join('██');
      var black = Array(cellSize+1).join('  ');

      var ascii = '';
      var line = '';
      for (y = 0; y < size; y += 1) {
        r = Math.floor( (y - min) / cellSize);
        line = '';
        for (x = 0; x < size; x += 1) {
          p = 1;

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
            p = 0;
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          line += p ? white : black;
        }

        for (r = 0; r < cellSize; r += 1) {
          ascii += line + '\n';
        }
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.renderTo2dContext = function(context, cellSize) {
      cellSize = cellSize || 2;
      var length = _this.getModuleCount();
      for (var row = 0; row < length; row++) {
        for (var col = 0; col < length; col++) {
          context.fillStyle = _this.isDark(row, col) ? 'black' : 'white';
          context.fillRect(row * cellSize, col * cellSize, cellSize, cellSize);
        }
      }
    }

    return _this;
  };

  //---------------------------------------------------------------------
  // qrcode.stringToBytes
  //---------------------------------------------------------------------

  qrcode.stringToBytesFuncs = {
    'default' : function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        bytes.push(c & 0xff);
      }
      return bytes;
    }
  };

  qrcode.stringToBytes = qrcode.stringToBytesFuncs['default'];

  //---------------------------------------------------------------------
  // qrcode.createStringToBytes
  //---------------------------------------------------------------------

  /**
   * @param unicodeData base64 string of byte array.
   * [16bit Unicode],[16bit Bytes], ...
   * @param numChars
   */
  qrcode.createStringToBytes = function(unicodeData, numChars) {

    // create conversion map.

    var unicodeMap = function() {

      var bin = base64DecodeInputStream(unicodeData);
      var read = function() {
        var b = bin.read();
        if (b == -1) throw 'eof';
        return b;
      };

      var count = 0;
      var unicodeMap = {};
      while (true) {
        var b0 = bin.read();
        if (b0 == -1) break;
        var b1 = read();
        var b2 = read();
        var b3 = read();
        var k = String.fromCharCode( (b0 << 8) | b1);
        var v = (b2 << 8) | b3;
        unicodeMap[k] = v;
        count += 1;
      }
      if (count != numChars) {
        throw count + ' != ' + numChars;
      }

      return unicodeMap;
    }();

    var unknownChar = '?'.charCodeAt(0);

    return function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        if (c < 128) {
          bytes.push(c);
        } else {
          var b = unicodeMap[s.charAt(i)];
          if (typeof b == 'number') {
            if ( (b & 0xff) == b) {
              // 1byte
              bytes.push(b);
            } else {
              // 2bytes
              bytes.push(b >>> 8);
              bytes.push(b & 0xff);
            }
          } else {
            bytes.push(unknownChar);
          }
        }
      }
      return bytes;
    };
  };

  //---------------------------------------------------------------------
  // QRMode
  //---------------------------------------------------------------------

  var QRMode = {
    MODE_NUMBER :    1 << 0,
    MODE_ALPHA_NUM : 1 << 1,
    MODE_8BIT_BYTE : 1 << 2,
    MODE_KANJI :     1 << 3
  };

  //---------------------------------------------------------------------
  // QRErrorCorrectionLevel
  //---------------------------------------------------------------------

  var QRErrorCorrectionLevel = {
    L : 1,
    M : 0,
    Q : 3,
    H : 2
  };

  //---------------------------------------------------------------------
  // QRMaskPattern
  //---------------------------------------------------------------------

  var QRMaskPattern = {
    PATTERN000 : 0,
    PATTERN001 : 1,
    PATTERN010 : 2,
    PATTERN011 : 3,
    PATTERN100 : 4,
    PATTERN101 : 5,
    PATTERN110 : 6,
    PATTERN111 : 7
  };

  //---------------------------------------------------------------------
  // QRUtil
  //---------------------------------------------------------------------

  var QRUtil = function() {

    var PATTERN_POSITION_TABLE = [
      [],
      [6, 18],
      [6, 22],
      [6, 26],
      [6, 30],
      [6, 34],
      [6, 22, 38],
      [6, 24, 42],
      [6, 26, 46],
      [6, 28, 50],
      [6, 30, 54],
      [6, 32, 58],
      [6, 34, 62],
      [6, 26, 46, 66],
      [6, 26, 48, 70],
      [6, 26, 50, 74],
      [6, 30, 54, 78],
      [6, 30, 56, 82],
      [6, 30, 58, 86],
      [6, 34, 62, 90],
      [6, 28, 50, 72, 94],
      [6, 26, 50, 74, 98],
      [6, 30, 54, 78, 102],
      [6, 28, 54, 80, 106],
      [6, 32, 58, 84, 110],
      [6, 30, 58, 86, 114],
      [6, 34, 62, 90, 118],
      [6, 26, 50, 74, 98, 122],
      [6, 30, 54, 78, 102, 126],
      [6, 26, 52, 78, 104, 130],
      [6, 30, 56, 82, 108, 134],
      [6, 34, 60, 86, 112, 138],
      [6, 30, 58, 86, 114, 142],
      [6, 34, 62, 90, 118, 146],
      [6, 30, 54, 78, 102, 126, 150],
      [6, 24, 50, 76, 102, 128, 154],
      [6, 28, 54, 80, 106, 132, 158],
      [6, 32, 58, 84, 110, 136, 162],
      [6, 26, 54, 82, 110, 138, 166],
      [6, 30, 58, 86, 114, 142, 170]
    ];
    var G15 = (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0);
    var G18 = (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0);
    var G15_MASK = (1 << 14) | (1 << 12) | (1 << 10) | (1 << 4) | (1 << 1);

    var _this = {};

    var getBCHDigit = function(data) {
      var digit = 0;
      while (data != 0) {
        digit += 1;
        data >>>= 1;
      }
      return digit;
    };

    _this.getBCHTypeInfo = function(data) {
      var d = data << 10;
      while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
        d ^= (G15 << (getBCHDigit(d) - getBCHDigit(G15) ) );
      }
      return ( (data << 10) | d) ^ G15_MASK;
    };

    _this.getBCHTypeNumber = function(data) {
      var d = data << 12;
      while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
        d ^= (G18 << (getBCHDigit(d) - getBCHDigit(G18) ) );
      }
      return (data << 12) | d;
    };

    _this.getPatternPosition = function(typeNumber) {
      return PATTERN_POSITION_TABLE[typeNumber - 1];
    };

    _this.getMaskFunction = function(maskPattern) {

      switch (maskPattern) {

      case QRMaskPattern.PATTERN000 :
        return function(i, j) { return (i + j) % 2 == 0; };
      case QRMaskPattern.PATTERN001 :
        return function(i, j) { return i % 2 == 0; };
      case QRMaskPattern.PATTERN010 :
        return function(i, j) { return j % 3 == 0; };
      case QRMaskPattern.PATTERN011 :
        return function(i, j) { return (i + j) % 3 == 0; };
      case QRMaskPattern.PATTERN100 :
        return function(i, j) { return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 == 0; };
      case QRMaskPattern.PATTERN101 :
        return function(i, j) { return (i * j) % 2 + (i * j) % 3 == 0; };
      case QRMaskPattern.PATTERN110 :
        return function(i, j) { return ( (i * j) % 2 + (i * j) % 3) % 2 == 0; };
      case QRMaskPattern.PATTERN111 :
        return function(i, j) { return ( (i * j) % 3 + (i + j) % 2) % 2 == 0; };

      default :
        throw 'bad maskPattern:' + maskPattern;
      }
    };

    _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
      var a = qrPolynomial([1], 0);
      for (var i = 0; i < errorCorrectLength; i += 1) {
        a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0) );
      }
      return a;
    };

    _this.getLengthInBits = function(mode, type) {

      if (1 <= type && type < 10) {

        // 1 - 9

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 10;
        case QRMode.MODE_ALPHA_NUM : return 9;
        case QRMode.MODE_8BIT_BYTE : return 8;
        case QRMode.MODE_KANJI     : return 8;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 27) {

        // 10 - 26

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 12;
        case QRMode.MODE_ALPHA_NUM : return 11;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 10;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 41) {

        // 27 - 40

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 14;
        case QRMode.MODE_ALPHA_NUM : return 13;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 12;
        default :
          throw 'mode:' + mode;
        }

      } else {
        throw 'type:' + type;
      }
    };

    _this.getLostPoint = function(qrcode) {

      var moduleCount = qrcode.getModuleCount();

      var lostPoint = 0;

      // LEVEL1

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount; col += 1) {

          var sameCount = 0;
          var dark = qrcode.isDark(row, col);

          for (var r = -1; r <= 1; r += 1) {

            if (row + r < 0 || moduleCount <= row + r) {
              continue;
            }

            for (var c = -1; c <= 1; c += 1) {

              if (col + c < 0 || moduleCount <= col + c) {
                continue;
              }

              if (r == 0 && c == 0) {
                continue;
              }

              if (dark == qrcode.isDark(row + r, col + c) ) {
                sameCount += 1;
              }
            }
          }

          if (sameCount > 5) {
            lostPoint += (3 + sameCount - 5);
          }
        }
      };

      // LEVEL2

      for (var row = 0; row < moduleCount - 1; row += 1) {
        for (var col = 0; col < moduleCount - 1; col += 1) {
          var count = 0;
          if (qrcode.isDark(row, col) ) count += 1;
          if (qrcode.isDark(row + 1, col) ) count += 1;
          if (qrcode.isDark(row, col + 1) ) count += 1;
          if (qrcode.isDark(row + 1, col + 1) ) count += 1;
          if (count == 0 || count == 4) {
            lostPoint += 3;
          }
        }
      }

      // LEVEL3

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount - 6; col += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row, col + 1)
              &&  qrcode.isDark(row, col + 2)
              &&  qrcode.isDark(row, col + 3)
              &&  qrcode.isDark(row, col + 4)
              && !qrcode.isDark(row, col + 5)
              &&  qrcode.isDark(row, col + 6) ) {
            lostPoint += 40;
          }
        }
      }

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount - 6; row += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row + 1, col)
              &&  qrcode.isDark(row + 2, col)
              &&  qrcode.isDark(row + 3, col)
              &&  qrcode.isDark(row + 4, col)
              && !qrcode.isDark(row + 5, col)
              &&  qrcode.isDark(row + 6, col) ) {
            lostPoint += 40;
          }
        }
      }

      // LEVEL4

      var darkCount = 0;

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount; row += 1) {
          if (qrcode.isDark(row, col) ) {
            darkCount += 1;
          }
        }
      }

      var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
      lostPoint += ratio * 10;

      return lostPoint;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // QRMath
  //---------------------------------------------------------------------

  var QRMath = function() {

    var EXP_TABLE = new Array(256);
    var LOG_TABLE = new Array(256);

    // initialize tables
    for (var i = 0; i < 8; i += 1) {
      EXP_TABLE[i] = 1 << i;
    }
    for (var i = 8; i < 256; i += 1) {
      EXP_TABLE[i] = EXP_TABLE[i - 4]
        ^ EXP_TABLE[i - 5]
        ^ EXP_TABLE[i - 6]
        ^ EXP_TABLE[i - 8];
    }
    for (var i = 0; i < 255; i += 1) {
      LOG_TABLE[EXP_TABLE[i] ] = i;
    }

    var _this = {};

    _this.glog = function(n) {

      if (n < 1) {
        throw 'glog(' + n + ')';
      }

      return LOG_TABLE[n];
    };

    _this.gexp = function(n) {

      while (n < 0) {
        n += 255;
      }

      while (n >= 256) {
        n -= 255;
      }

      return EXP_TABLE[n];
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrPolynomial
  //---------------------------------------------------------------------

  function qrPolynomial(num, shift) {

    if (typeof num.length == 'undefined') {
      throw num.length + '/' + shift;
    }

    var _num = function() {
      var offset = 0;
      while (offset < num.length && num[offset] == 0) {
        offset += 1;
      }
      var _num = new Array(num.length - offset + shift);
      for (var i = 0; i < num.length - offset; i += 1) {
        _num[i] = num[i + offset];
      }
      return _num;
    }();

    var _this = {};

    _this.getAt = function(index) {
      return _num[index];
    };

    _this.getLength = function() {
      return _num.length;
    };

    _this.multiply = function(e) {

      var num = new Array(_this.getLength() + e.getLength() - 1);

      for (var i = 0; i < _this.getLength(); i += 1) {
        for (var j = 0; j < e.getLength(); j += 1) {
          num[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i) ) + QRMath.glog(e.getAt(j) ) );
        }
      }

      return qrPolynomial(num, 0);
    };

    _this.mod = function(e) {

      if (_this.getLength() - e.getLength() < 0) {
        return _this;
      }

      var ratio = QRMath.glog(_this.getAt(0) ) - QRMath.glog(e.getAt(0) );

      var num = new Array(_this.getLength() );
      for (var i = 0; i < _this.getLength(); i += 1) {
        num[i] = _this.getAt(i);
      }

      for (var i = 0; i < e.getLength(); i += 1) {
        num[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i) ) + ratio);
      }

      // recursive call
      return qrPolynomial(num, 0).mod(e);
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // QRRSBlock
  //---------------------------------------------------------------------

  var QRRSBlock = function() {

    var RS_BLOCK_TABLE = [

      // L
      // M
      // Q
      // H

      // 1
      [1, 26, 19],
      [1, 26, 16],
      [1, 26, 13],
      [1, 26, 9],

      // 2
      [1, 44, 34],
      [1, 44, 28],
      [1, 44, 22],
      [1, 44, 16],

      // 3
      [1, 70, 55],
      [1, 70, 44],
      [2, 35, 17],
      [2, 35, 13],

      // 4
      [1, 100, 80],
      [2, 50, 32],
      [2, 50, 24],
      [4, 25, 9],

      // 5
      [1, 134, 108],
      [2, 67, 43],
      [2, 33, 15, 2, 34, 16],
      [2, 33, 11, 2, 34, 12],

      // 6
      [2, 86, 68],
      [4, 43, 27],
      [4, 43, 19],
      [4, 43, 15],

      // 7
      [2, 98, 78],
      [4, 49, 31],
      [2, 32, 14, 4, 33, 15],
      [4, 39, 13, 1, 40, 14],

      // 8
      [2, 121, 97],
      [2, 60, 38, 2, 61, 39],
      [4, 40, 18, 2, 41, 19],
      [4, 40, 14, 2, 41, 15],

      // 9
      [2, 146, 116],
      [3, 58, 36, 2, 59, 37],
      [4, 36, 16, 4, 37, 17],
      [4, 36, 12, 4, 37, 13],

      // 10
      [2, 86, 68, 2, 87, 69],
      [4, 69, 43, 1, 70, 44],
      [6, 43, 19, 2, 44, 20],
      [6, 43, 15, 2, 44, 16],

      // 11
      [4, 101, 81],
      [1, 80, 50, 4, 81, 51],
      [4, 50, 22, 4, 51, 23],
      [3, 36, 12, 8, 37, 13],

      // 12
      [2, 116, 92, 2, 117, 93],
      [6, 58, 36, 2, 59, 37],
      [4, 46, 20, 6, 47, 21],
      [7, 42, 14, 4, 43, 15],

      // 13
      [4, 133, 107],
      [8, 59, 37, 1, 60, 38],
      [8, 44, 20, 4, 45, 21],
      [12, 33, 11, 4, 34, 12],

      // 14
      [3, 145, 115, 1, 146, 116],
      [4, 64, 40, 5, 65, 41],
      [11, 36, 16, 5, 37, 17],
      [11, 36, 12, 5, 37, 13],

      // 15
      [5, 109, 87, 1, 110, 88],
      [5, 65, 41, 5, 66, 42],
      [5, 54, 24, 7, 55, 25],
      [11, 36, 12, 7, 37, 13],

      // 16
      [5, 122, 98, 1, 123, 99],
      [7, 73, 45, 3, 74, 46],
      [15, 43, 19, 2, 44, 20],
      [3, 45, 15, 13, 46, 16],

      // 17
      [1, 135, 107, 5, 136, 108],
      [10, 74, 46, 1, 75, 47],
      [1, 50, 22, 15, 51, 23],
      [2, 42, 14, 17, 43, 15],

      // 18
      [5, 150, 120, 1, 151, 121],
      [9, 69, 43, 4, 70, 44],
      [17, 50, 22, 1, 51, 23],
      [2, 42, 14, 19, 43, 15],

      // 19
      [3, 141, 113, 4, 142, 114],
      [3, 70, 44, 11, 71, 45],
      [17, 47, 21, 4, 48, 22],
      [9, 39, 13, 16, 40, 14],

      // 20
      [3, 135, 107, 5, 136, 108],
      [3, 67, 41, 13, 68, 42],
      [15, 54, 24, 5, 55, 25],
      [15, 43, 15, 10, 44, 16],

      // 21
      [4, 144, 116, 4, 145, 117],
      [17, 68, 42],
      [17, 50, 22, 6, 51, 23],
      [19, 46, 16, 6, 47, 17],

      // 22
      [2, 139, 111, 7, 140, 112],
      [17, 74, 46],
      [7, 54, 24, 16, 55, 25],
      [34, 37, 13],

      // 23
      [4, 151, 121, 5, 152, 122],
      [4, 75, 47, 14, 76, 48],
      [11, 54, 24, 14, 55, 25],
      [16, 45, 15, 14, 46, 16],

      // 24
      [6, 147, 117, 4, 148, 118],
      [6, 73, 45, 14, 74, 46],
      [11, 54, 24, 16, 55, 25],
      [30, 46, 16, 2, 47, 17],

      // 25
      [8, 132, 106, 4, 133, 107],
      [8, 75, 47, 13, 76, 48],
      [7, 54, 24, 22, 55, 25],
      [22, 45, 15, 13, 46, 16],

      // 26
      [10, 142, 114, 2, 143, 115],
      [19, 74, 46, 4, 75, 47],
      [28, 50, 22, 6, 51, 23],
      [33, 46, 16, 4, 47, 17],

      // 27
      [8, 152, 122, 4, 153, 123],
      [22, 73, 45, 3, 74, 46],
      [8, 53, 23, 26, 54, 24],
      [12, 45, 15, 28, 46, 16],

      // 28
      [3, 147, 117, 10, 148, 118],
      [3, 73, 45, 23, 74, 46],
      [4, 54, 24, 31, 55, 25],
      [11, 45, 15, 31, 46, 16],

      // 29
      [7, 146, 116, 7, 147, 117],
      [21, 73, 45, 7, 74, 46],
      [1, 53, 23, 37, 54, 24],
      [19, 45, 15, 26, 46, 16],

      // 30
      [5, 145, 115, 10, 146, 116],
      [19, 75, 47, 10, 76, 48],
      [15, 54, 24, 25, 55, 25],
      [23, 45, 15, 25, 46, 16],

      // 31
      [13, 145, 115, 3, 146, 116],
      [2, 74, 46, 29, 75, 47],
      [42, 54, 24, 1, 55, 25],
      [23, 45, 15, 28, 46, 16],

      // 32
      [17, 145, 115],
      [10, 74, 46, 23, 75, 47],
      [10, 54, 24, 35, 55, 25],
      [19, 45, 15, 35, 46, 16],

      // 33
      [17, 145, 115, 1, 146, 116],
      [14, 74, 46, 21, 75, 47],
      [29, 54, 24, 19, 55, 25],
      [11, 45, 15, 46, 46, 16],

      // 34
      [13, 145, 115, 6, 146, 116],
      [14, 74, 46, 23, 75, 47],
      [44, 54, 24, 7, 55, 25],
      [59, 46, 16, 1, 47, 17],

      // 35
      [12, 151, 121, 7, 152, 122],
      [12, 75, 47, 26, 76, 48],
      [39, 54, 24, 14, 55, 25],
      [22, 45, 15, 41, 46, 16],

      // 36
      [6, 151, 121, 14, 152, 122],
      [6, 75, 47, 34, 76, 48],
      [46, 54, 24, 10, 55, 25],
      [2, 45, 15, 64, 46, 16],

      // 37
      [17, 152, 122, 4, 153, 123],
      [29, 74, 46, 14, 75, 47],
      [49, 54, 24, 10, 55, 25],
      [24, 45, 15, 46, 46, 16],

      // 38
      [4, 152, 122, 18, 153, 123],
      [13, 74, 46, 32, 75, 47],
      [48, 54, 24, 14, 55, 25],
      [42, 45, 15, 32, 46, 16],

      // 39
      [20, 147, 117, 4, 148, 118],
      [40, 75, 47, 7, 76, 48],
      [43, 54, 24, 22, 55, 25],
      [10, 45, 15, 67, 46, 16],

      // 40
      [19, 148, 118, 6, 149, 119],
      [18, 75, 47, 31, 76, 48],
      [34, 54, 24, 34, 55, 25],
      [20, 45, 15, 61, 46, 16]
    ];

    var qrRSBlock = function(totalCount, dataCount) {
      var _this = {};
      _this.totalCount = totalCount;
      _this.dataCount = dataCount;
      return _this;
    };

    var _this = {};

    var getRsBlockTable = function(typeNumber, errorCorrectionLevel) {

      switch(errorCorrectionLevel) {
      case QRErrorCorrectionLevel.L :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
      case QRErrorCorrectionLevel.M :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
      case QRErrorCorrectionLevel.Q :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
      case QRErrorCorrectionLevel.H :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
      default :
        return undefined;
      }
    };

    _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {

      var rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);

      if (typeof rsBlock == 'undefined') {
        throw 'bad rs block @ typeNumber:' + typeNumber +
            '/errorCorrectionLevel:' + errorCorrectionLevel;
      }

      var length = rsBlock.length / 3;

      var list = [];

      for (var i = 0; i < length; i += 1) {

        var count = rsBlock[i * 3 + 0];
        var totalCount = rsBlock[i * 3 + 1];
        var dataCount = rsBlock[i * 3 + 2];

        for (var j = 0; j < count; j += 1) {
          list.push(qrRSBlock(totalCount, dataCount) );
        }
      }

      return list;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrBitBuffer
  //---------------------------------------------------------------------

  var qrBitBuffer = function() {

    var _buffer = [];
    var _length = 0;

    var _this = {};

    _this.getBuffer = function() {
      return _buffer;
    };

    _this.getAt = function(index) {
      var bufIndex = Math.floor(index / 8);
      return ( (_buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
    };

    _this.put = function(num, length) {
      for (var i = 0; i < length; i += 1) {
        _this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
      }
    };

    _this.getLengthInBits = function() {
      return _length;
    };

    _this.putBit = function(bit) {

      var bufIndex = Math.floor(_length / 8);
      if (_buffer.length <= bufIndex) {
        _buffer.push(0);
      }

      if (bit) {
        _buffer[bufIndex] |= (0x80 >>> (_length % 8) );
      }

      _length += 1;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrNumber
  //---------------------------------------------------------------------

  var qrNumber = function(data) {

    var _mode = QRMode.MODE_NUMBER;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var data = _data;

      var i = 0;

      while (i + 2 < data.length) {
        buffer.put(strToNum(data.substring(i, i + 3) ), 10);
        i += 3;
      }

      if (i < data.length) {
        if (data.length - i == 1) {
          buffer.put(strToNum(data.substring(i, i + 1) ), 4);
        } else if (data.length - i == 2) {
          buffer.put(strToNum(data.substring(i, i + 2) ), 7);
        }
      }
    };

    var strToNum = function(s) {
      var num = 0;
      for (var i = 0; i < s.length; i += 1) {
        num = num * 10 + chatToNum(s.charAt(i) );
      }
      return num;
    };

    var chatToNum = function(c) {
      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      }
      throw 'illegal char :' + c;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrAlphaNum
  //---------------------------------------------------------------------

  var qrAlphaNum = function(data) {

    var _mode = QRMode.MODE_ALPHA_NUM;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var s = _data;

      var i = 0;

      while (i + 1 < s.length) {
        buffer.put(
          getCode(s.charAt(i) ) * 45 +
          getCode(s.charAt(i + 1) ), 11);
        i += 2;
      }

      if (i < s.length) {
        buffer.put(getCode(s.charAt(i) ), 6);
      }
    };

    var getCode = function(c) {

      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      } else if ('A' <= c && c <= 'Z') {
        return c.charCodeAt(0) - 'A'.charCodeAt(0) + 10;
      } else {
        switch (c) {
        case ' ' : return 36;
        case '$' : return 37;
        case '%' : return 38;
        case '*' : return 39;
        case '+' : return 40;
        case '-' : return 41;
        case '.' : return 42;
        case '/' : return 43;
        case ':' : return 44;
        default :
          throw 'illegal char :' + c;
        }
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qr8BitByte
  //---------------------------------------------------------------------

  var qr8BitByte = function(data) {

    var _mode = QRMode.MODE_8BIT_BYTE;
    var _data = data;
    var _bytes = qrcode.stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _bytes.length;
    };

    _this.write = function(buffer) {
      for (var i = 0; i < _bytes.length; i += 1) {
        buffer.put(_bytes[i], 8);
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrKanji
  //---------------------------------------------------------------------

  var qrKanji = function(data) {

    var _mode = QRMode.MODE_KANJI;
    var _data = data;

    var stringToBytes = qrcode.stringToBytesFuncs['SJIS'];
    if (!stringToBytes) {
      throw 'sjis not supported.';
    }
    !function(c, code) {
      // self test for sjis support.
      var test = stringToBytes(c);
      if (test.length != 2 || ( (test[0] << 8) | test[1]) != code) {
        throw 'sjis not supported.';
      }
    }('\u53cb', 0x9746);

    var _bytes = stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return ~~(_bytes.length / 2);
    };

    _this.write = function(buffer) {

      var data = _bytes;

      var i = 0;

      while (i + 1 < data.length) {

        var c = ( (0xff & data[i]) << 8) | (0xff & data[i + 1]);

        if (0x8140 <= c && c <= 0x9FFC) {
          c -= 0x8140;
        } else if (0xE040 <= c && c <= 0xEBBF) {
          c -= 0xC140;
        } else {
          throw 'illegal char at ' + (i + 1) + '/' + c;
        }

        c = ( (c >>> 8) & 0xff) * 0xC0 + (c & 0xff);

        buffer.put(c, 13);

        i += 2;
      }

      if (i < data.length) {
        throw 'illegal char at ' + (i + 1);
      }
    };

    return _this;
  };

  //=====================================================================
  // GIF Support etc.
  //

  //---------------------------------------------------------------------
  // byteArrayOutputStream
  //---------------------------------------------------------------------

  var byteArrayOutputStream = function() {

    var _bytes = [];

    var _this = {};

    _this.writeByte = function(b) {
      _bytes.push(b & 0xff);
    };

    _this.writeShort = function(i) {
      _this.writeByte(i);
      _this.writeByte(i >>> 8);
    };

    _this.writeBytes = function(b, off, len) {
      off = off || 0;
      len = len || b.length;
      for (var i = 0; i < len; i += 1) {
        _this.writeByte(b[i + off]);
      }
    };

    _this.writeString = function(s) {
      for (var i = 0; i < s.length; i += 1) {
        _this.writeByte(s.charCodeAt(i) );
      }
    };

    _this.toByteArray = function() {
      return _bytes;
    };

    _this.toString = function() {
      var s = '';
      s += '[';
      for (var i = 0; i < _bytes.length; i += 1) {
        if (i > 0) {
          s += ',';
        }
        s += _bytes[i];
      }
      s += ']';
      return s;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64EncodeOutputStream
  //---------------------------------------------------------------------

  var base64EncodeOutputStream = function() {

    var _buffer = 0;
    var _buflen = 0;
    var _length = 0;
    var _base64 = '';

    var _this = {};

    var writeEncoded = function(b) {
      _base64 += String.fromCharCode(encode(b & 0x3f) );
    };

    var encode = function(n) {
      if (n < 0) {
        // error.
      } else if (n < 26) {
        return 0x41 + n;
      } else if (n < 52) {
        return 0x61 + (n - 26);
      } else if (n < 62) {
        return 0x30 + (n - 52);
      } else if (n == 62) {
        return 0x2b;
      } else if (n == 63) {
        return 0x2f;
      }
      throw 'n:' + n;
    };

    _this.writeByte = function(n) {

      _buffer = (_buffer << 8) | (n & 0xff);
      _buflen += 8;
      _length += 1;

      while (_buflen >= 6) {
        writeEncoded(_buffer >>> (_buflen - 6) );
        _buflen -= 6;
      }
    };

    _this.flush = function() {

      if (_buflen > 0) {
        writeEncoded(_buffer << (6 - _buflen) );
        _buffer = 0;
        _buflen = 0;
      }

      if (_length % 3 != 0) {
        // padding
        var padlen = 3 - _length % 3;
        for (var i = 0; i < padlen; i += 1) {
          _base64 += '=';
        }
      }
    };

    _this.toString = function() {
      return _base64;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64DecodeInputStream
  //---------------------------------------------------------------------

  var base64DecodeInputStream = function(str) {

    var _str = str;
    var _pos = 0;
    var _buffer = 0;
    var _buflen = 0;

    var _this = {};

    _this.read = function() {

      while (_buflen < 8) {

        if (_pos >= _str.length) {
          if (_buflen == 0) {
            return -1;
          }
          throw 'unexpected end of file./' + _buflen;
        }

        var c = _str.charAt(_pos);
        _pos += 1;

        if (c == '=') {
          _buflen = 0;
          return -1;
        } else if (c.match(/^\s$/) ) {
          // ignore if whitespace.
          continue;
        }

        _buffer = (_buffer << 6) | decode(c.charCodeAt(0) );
        _buflen += 6;
      }

      var n = (_buffer >>> (_buflen - 8) ) & 0xff;
      _buflen -= 8;
      return n;
    };

    var decode = function(c) {
      if (0x41 <= c && c <= 0x5a) {
        return c - 0x41;
      } else if (0x61 <= c && c <= 0x7a) {
        return c - 0x61 + 26;
      } else if (0x30 <= c && c <= 0x39) {
        return c - 0x30 + 52;
      } else if (c == 0x2b) {
        return 62;
      } else if (c == 0x2f) {
        return 63;
      } else {
        throw 'c:' + c;
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // gifImage (B/W)
  //---------------------------------------------------------------------

  var gifImage = function(width, height) {

    var _width = width;
    var _height = height;
    var _data = new Array(width * height);

    var _this = {};

    _this.setPixel = function(x, y, pixel) {
      _data[y * _width + x] = pixel;
    };

    _this.write = function(out) {

      //---------------------------------
      // GIF Signature

      out.writeString('GIF87a');

      //---------------------------------
      // Screen Descriptor

      out.writeShort(_width);
      out.writeShort(_height);

      out.writeByte(0x80); // 2bit
      out.writeByte(0);
      out.writeByte(0);

      //---------------------------------
      // Global Color Map

      // black
      out.writeByte(0x00);
      out.writeByte(0x00);
      out.writeByte(0x00);

      // white
      out.writeByte(0xff);
      out.writeByte(0xff);
      out.writeByte(0xff);

      //---------------------------------
      // Image Descriptor

      out.writeString(',');
      out.writeShort(0);
      out.writeShort(0);
      out.writeShort(_width);
      out.writeShort(_height);
      out.writeByte(0);

      //---------------------------------
      // Local Color Map

      //---------------------------------
      // Raster Data

      var lzwMinCodeSize = 2;
      var raster = getLZWRaster(lzwMinCodeSize);

      out.writeByte(lzwMinCodeSize);

      var offset = 0;

      while (raster.length - offset > 255) {
        out.writeByte(255);
        out.writeBytes(raster, offset, 255);
        offset += 255;
      }

      out.writeByte(raster.length - offset);
      out.writeBytes(raster, offset, raster.length - offset);
      out.writeByte(0x00);

      //---------------------------------
      // GIF Terminator
      out.writeString(';');
    };

    var bitOutputStream = function(out) {

      var _out = out;
      var _bitLength = 0;
      var _bitBuffer = 0;

      var _this = {};

      _this.write = function(data, length) {

        if ( (data >>> length) != 0) {
          throw 'length over';
        }

        while (_bitLength + length >= 8) {
          _out.writeByte(0xff & ( (data << _bitLength) | _bitBuffer) );
          length -= (8 - _bitLength);
          data >>>= (8 - _bitLength);
          _bitBuffer = 0;
          _bitLength = 0;
        }

        _bitBuffer = (data << _bitLength) | _bitBuffer;
        _bitLength = _bitLength + length;
      };

      _this.flush = function() {
        if (_bitLength > 0) {
          _out.writeByte(_bitBuffer);
        }
      };

      return _this;
    };

    var getLZWRaster = function(lzwMinCodeSize) {

      var clearCode = 1 << lzwMinCodeSize;
      var endCode = (1 << lzwMinCodeSize) + 1;
      var bitLength = lzwMinCodeSize + 1;

      // Setup LZWTable
      var table = lzwTable();

      for (var i = 0; i < clearCode; i += 1) {
        table.add(String.fromCharCode(i) );
      }
      table.add(String.fromCharCode(clearCode) );
      table.add(String.fromCharCode(endCode) );

      var byteOut = byteArrayOutputStream();
      var bitOut = bitOutputStream(byteOut);

      // clear code
      bitOut.write(clearCode, bitLength);

      var dataIndex = 0;

      var s = String.fromCharCode(_data[dataIndex]);
      dataIndex += 1;

      while (dataIndex < _data.length) {

        var c = String.fromCharCode(_data[dataIndex]);
        dataIndex += 1;

        if (table.contains(s + c) ) {

          s = s + c;

        } else {

          bitOut.write(table.indexOf(s), bitLength);

          if (table.size() < 0xfff) {

            if (table.size() == (1 << bitLength) ) {
              bitLength += 1;
            }

            table.add(s + c);
          }

          s = c;
        }
      }

      bitOut.write(table.indexOf(s), bitLength);

      // end code
      bitOut.write(endCode, bitLength);

      bitOut.flush();

      return byteOut.toByteArray();
    };

    var lzwTable = function() {

      var _map = {};
      var _size = 0;

      var _this = {};

      _this.add = function(key) {
        if (_this.contains(key) ) {
          throw 'dup key:' + key;
        }
        _map[key] = _size;
        _size += 1;
      };

      _this.size = function() {
        return _size;
      };

      _this.indexOf = function(key) {
        return _map[key];
      };

      _this.contains = function(key) {
        return typeof _map[key] != 'undefined';
      };

      return _this;
    };

    return _this;
  };

  var createDataURL = function(width, height, getPixel) {
    var gif = gifImage(width, height);
    for (var y = 0; y < height; y += 1) {
      for (var x = 0; x < width; x += 1) {
        gif.setPixel(x, y, getPixel(x, y) );
      }
    }

    var b = byteArrayOutputStream();
    gif.write(b);

    var base64 = base64EncodeOutputStream();
    var bytes = b.toByteArray();
    for (var i = 0; i < bytes.length; i += 1) {
      base64.writeByte(bytes[i]);
    }
    base64.flush();

    return 'data:image/gif;base64,' + base64;
  };

  //---------------------------------------------------------------------
  // returns qrcode function.

  return qrcode;
}();

// multibyte support
!function() {

  qrcode.stringToBytesFuncs['UTF-8'] = function(s) {
    // http://stackoverflow.com/questions/18729405/how-to-convert-utf8-string-to-byte-array
    function toUTF8Array(str) {
      var utf8 = [];
      for (var i=0; i < str.length; i++) {
        var charcode = str.charCodeAt(i);
        if (charcode < 0x80) utf8.push(charcode);
        else if (charcode < 0x800) {
          utf8.push(0xc0 | (charcode >> 6),
              0x80 | (charcode & 0x3f));
        }
        else if (charcode < 0xd800 || charcode >= 0xe000) {
          utf8.push(0xe0 | (charcode >> 12),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
        // surrogate pair
        else {
          i++;
          // UTF-16 encodes 0x10000-0x10FFFF by
          // subtracting 0x10000 and splitting the
          // 20 bits of 0x0-0xFFFFF into two halves
          charcode = 0x10000 + (((charcode & 0x3ff)<<10)
            | (str.charCodeAt(i) & 0x3ff));
          utf8.push(0xf0 | (charcode >>18),
              0x80 | ((charcode>>12) & 0x3f),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
      }
      return utf8;
    }
    return toUTF8Array(s);
  };

}();

(function (factory) {
  if (typeof define === 'function' && define.amd) {
      define([], factory);
  } else if (typeof exports === 'object') {
      module.exports = factory();
  }
}(function () {
    return qrcode;
}));
;
const bloomSample={"format":"record-letter","version":1,"data":{"photo":"blossom","title":"Blooming Days","caption":"네 어깨에 내려앉은 꽃잎","font":"serif","ink":"#3a211f","disc":2,"paper":0,"song":"mix","collage":null,"cues":[0,1700,3400,6000,8000],"envelope":{"color":1,"seal":1,"note":"바람이 불던 그날을 기억해?"},"press":[3,1,""],"tape":{"parts":[["petals",6],["picnic",12],["tide",5]],"seconds":8,"fade":2},"weather":[4,2,1],"reel":{"style":1,"frames":[["blossom","꽃잎이 어깨에 내려앉던 오후",50,50],["grove","우리는 일부러 한 정거장 더 걸었지.",50,50],["coast","다음에는 바다까지 같이 가자.",50,50]]},"tone":[4,56],"layout":"journal","position":"top","lettering":{"x":0,"y":-58,"scale":0.68,"tilt":0,"shade":0},"date":"2027-01-01","showDate":true,"decor":true,"from":"민재","to":"유나","message":"네 어깨에 분홍 꽃잎이 앉았어.\n가만히 떼어 주려다가\n예뻐서 그냥 두었지.\n\n우리 다음에 또 그 길을 걸을까?\n천천히, 이번엔 바다까지.","stamp":true,"letterFont":"serif","crop":{"zoom":1,"x":0,"y":0,"turn":0,"effect":"natural"},"customPhoto":null,"customSound":null,"segment":null,"stickers":[],"stampArt":[]}};
const uiDictionary={"오프라인 사용 준비":["Enable offline use","オフライン利用を準備","准备离线使用"],"오프라인 사용 가능":["Ready for offline use","オフラインで利用可能","可离线使用"],"오프라인 파일 준비 중…":["Saving offline files…","オフライン用に保存中…","正在准备离线文件…"],"오프라인 준비를 마치지 못했어요. 연결 상태와 저장 공간을 확인해 주세요.":["Couldn’t finish offline setup. Check your connection and available storage.","オフラインの準備に失敗しました。接続と空き容量を確認してください。","离线准备失败，请检查网络和剩余存储空间。"],"사진 한 장과 노래 한 곡, 마음을 담은 음악 엽서를 만들어 보세요.":["Make a musical postcard with a photo, a song and a note.","写真と音楽とひとことを、音楽のポストカードに。","用一张照片、一首歌和一封信，做一张音乐明信片。"],"레코드레터 · Record Letter":["Record Letter · Musical postcards","レコードレター · Record Letter","唱片来信 · Record Letter"],"앞면에는 사진 한 장, 뒷면에는 손편지. 레코드를 돌리면 음악이 흘러요.":["A photo on the front, a letter on the back. Spin the record to listen.","表は写真、裏は手紙。レコードを回すと音楽が流れます。","正面是照片，背面是信。转动唱片，让音乐响起。"],"Record Letter · 레코드레터":["Record Letter · Musical postcards","Record Letter · レコードレター","Record Letter · 唱片来信"],"받은 레코드":["A record for you","届いたレコード","收到的唱片"],"Roky Studio로 돌아가기":["Back to Roky Studio","Roky Studio に戻る","返回 Roky Studio"],"음악 엽서 저장":["Save postcard","音楽カードを保存","保存音乐明信片"],"나도 만들기":["Make my own","自分も作る","我也要做"],"레코드에 바늘을 올리고 있어요…":["Placing the needle on the record…","レコードに針を落としています…","正在放下唱针…"],"편집 도구로 건너뛰기":["Skip to the editor","編集ツールへ移動","跳转到编辑工具"],"레코드레터 메뉴":["Record Letter menu","レコードレターのメニュー","唱片来信菜单"],"언어 선택":["Language","言語を選択","选择语言"],"현재 레코드로 이동":["Go to this record","編集中のレコードへ","跳转到当前唱片"],"앞면 보기":["View front","表を見る","查看正面"],"재생":["Play","再生","播放"],"사용 방법":["How to use","使い方","使用说明"],"내 레코드":["My records","マイレコード","我的唱片"],"보관함에 저장":["Save to library","ライブラリに保存","保存到收藏库"],"저장":["Save","保存","保存"],"내보내기":["Export","書き出す","导出"],"레코드 미리보기":["Record preview","レコードのプレビュー","唱片预览"],"실행 취소":["Undo","元に戻す","撤销"],"실행 취소 (Ctrl+Z)":["Undo (Ctrl+Z)","元に戻す (Ctrl+Z)","撤销 (Ctrl+Z)"],"다시 실행":["Redo","やり直す","重做"],"다시 실행 (Ctrl+Y)":["Redo (Ctrl+Y)","やり直す (Ctrl+Y)","重做 (Ctrl+Y)"],"레코드 면":["Record side","レコードの面","唱片面"],"앞면":["Front","表面","正面"],"뒷면":["Back","裏面","背面"],"다른 조합 뽑기":["Try a new combination","別の組み合わせを試す","换个组合"],"받는 화면 미리보기":["Recipient preview","受け取り画面を確認","预览收信画面"],"레코드 재생":["Play record","レコードを再生","播放唱片"],"눌러서 재생 · 돌려서 재생 위치 변경":["Tap to play, spin to seek","タップで再生、回して再生位置を変更","轻点播放，转动调整播放位置"],"뒤집어서 편지 보기":["Flip to see the letter","裏返して手紙を見る","翻面查看信件"],"클릭해서 뒤집기":["Click to flip","クリックで裏返す","点击翻面"],"음악 플레이어":["Music player","音楽プレーヤー","音乐播放器"],"음악 고르기":["Choose music","曲を選ぶ","选择音乐"],"재생 위치":["Playback position","再生位置","播放位置"],"한 곡 반복":["Repeat track","1曲リピート","单曲循环"],"이전 곡":["Previous track","前の曲","上一首"],"재생 (Space)":["Play (Space)","再生 (Space)","播放 (Space)"],"다음 곡":["Next track","次の曲","下一首"],"음소거":["Mute","ミュート","静音"],"음량":["Volume","音量","音量"],"사진이나 음악을 여기에 놓으세요":["Drop a photo or song here","写真か音楽をここにドロップ","把照片或音乐拖到这里"],"레코드 편집 도구":["Record editor","レコード編集ツール","唱片编辑工具"],"편집 메뉴":["Editing tools","編集メニュー","编辑菜单"],"커버":["Cover","カバー","封面"],"음악":["Music","音楽","音乐"],"편지":["Letter","手紙","信件"],"커버 사진":["Cover photo","カバー写真","封面照片"],"테마 모음":["Themes","テーマ","主题"],"사진 조정":["Adjust","写真調整","调整照片"],"커버 사진 선택":["Select a cover photo","カバー写真を選択","选择封面照片"],"내 사진 올리기":["Upload my photo","自分の写真を追加","上传我的照片"],"앨범 제목":["Album title","アルバム名","专辑标题"],"제목 꾸미기":["Style title","タイトル調整","设计标题"],"기억하고 싶은 순간":["A moment to remember","覚えておきたい瞬間","想记住的一刻"],"한 줄 문구":["Caption","ひとこと","一句话"],"한 줄로 전하는 마음":["A line from the heart","伝えたいひとこと","一句心里话"],"글꼴":["Typeface","フォント","字体"],"커버 글자 색":["Cover text color","カバーの文字色","封面文字颜色"],"커버 글꼴":["Cover typeface","カバーのフォント","封面字体"],"레코드 색상":["Vinyl color","レコードの色","唱片颜色"],"레코드 색상 선택":["Select a vinyl color","レコードの色を選択","选择唱片颜色"],"레이아웃과 디테일":["Layout and details","レイアウトと装飾","版式与细节"],"커버 레이아웃":["Cover layout","カバーのレイアウト","封面版式"],"제목 위치":["Title position","タイトル位置","标题位置"],"스테레오 마크와 장식":["Stereo mark and flourishes","ステレオマークと飾り","立体声标记与装饰"],"커버에 날짜 표시":["Show date on cover","カバーに日付を表示","在封面显示日期"],"기념일":["Special date","記念日","纪念日"],"구간 편집":["Trim","区間編集","编辑片段"],"원곡으로 되돌리기":["Restore full track","元の曲に戻す","恢复原曲"],"오리지널 음악":["Original tracks","オリジナル曲","原创音乐"],"6곡":["6 tracks","6曲","6 首"],"나만의 소리":["My audio","自分の音声","我的声音"],"음악 올리기":["Upload audio","音楽を追加","上传音乐"],"목소리 녹음":["Record voice","声を録音","录制声音"],"공유할 수 있는 음악이나 직접 녹음한 목소리를 사용하세요. 오디오는 이 기기에서만 처리돼요.":["Choose audio you can share or record your voice. Audio is processed on this device.","共有できる音源や自分の声を使ってください。音声はこの端末で処理されます。","请使用可以分享的音乐，或录制自己的声音。音频仅在本机处理。"],"사진과 음악을 한 번에":["Match the cover to the song","曲に合うカバーを選ぶ","搭配封面和音乐"],"지금 고른 곡에 어울리는 커버로 바꿔 보세요. 편지와 직접 쓴 문구는 그대로 남아요.":["Try a cover that fits this track. Your own writing stays in place.","今の曲に合うカバーに変更します。自分で書いた文章は残ります。","试试与当前歌曲搭配的封面。你写的文字会保留。"],"추천 커버 적용":["Use matching cover","おすすめのカバーにする","使用推荐封面"],"레코드 뒷면에 쓸 편지":["On the back","裏面の手紙","唱片背面的信"],"문구 추천":["Ideas","文例","文案灵感"],"받는 사람":["To","宛先","收信人"],"누구에게":["Recipient","だれに","写给谁"],"보내는 사람":["From","差出人","寄信人"],"누가":["Sender","だれから","来自谁"],"편지 내용":["Your letter","手紙の本文","信件正文"],"음악이 흐르는 동안 읽을 편지를 남겨 보세요.":["Leave a note to read as the music plays.","音楽と一緒に読む手紙を書きましょう。","写封信，让对方在音乐中慢慢读。"],"편지지":["Letter paper","便せん","信纸"],"편지지 색상":["Paper color","便せんの色","信纸颜色"],"글씨체":["Lettering","書体","书写字体"],"편지 글씨체":["Letter typeface","手紙の書体","信件字体"],"사진 우표 붙이기":["Add photo stamp","写真の切手を貼る","添加照片邮票"],"닫기":["Close","閉じる","关闭"],"이 앱은 자바스크립트를 켜고 사용해 주세요.":["Enable JavaScript to use this app.","JavaScript を有効にしてください。","请启用 JavaScript 后使用。"],"앨범 뒤집기":["Flip the record sleeve","ジャケットを裏返す","翻转唱片封套"],"편지가 적힌 뒷면":["Back with your letter","手紙を書いた裏面","写有信件的背面"],"@@MAIL@@편지 읽기":["@@MAIL@@Read letter","@@MAIL@@手紙を読む","@@MAIL@@读信"],"앨범을 누르면 뒷면을 볼 수 있어요.":["Tap the cover to see the back.","カバーをタップすると裏面を見られます。","轻点封面查看背面。"],"편지 닫기":["Close letter","手紙を閉じる","关闭信件"],"일시 정지":["Pause","一時停止","暂停"],"재생하려면 이 파일을 Chrome 또는 Edge로 열어 주세요.":["Open this file in Chrome or Edge to play the audio.","再生できない場合は Chrome または Edge で開いてください。","请用 Chrome 或 Edge 打开此文件播放。"],"편지 읽기를 누르면 크게 볼 수 있어요.":["Tap Read letter for a larger view.","「手紙を読む」で大きく表示できます。","轻点“读信”即可放大查看。"],"30MB 이하의 사진을 골라 주세요.":["Choose a photo up to 30 MB.","30 MB 以下の写真を選んでください。","请选择不超过 30 MB 的照片。"],"JPG, PNG, WebP, GIF, AVIF, BMP 사진을 사용할 수 있어요.":["Use JPG, PNG, WebP, GIF, AVIF or BMP.","JPG、PNG、WebP、GIF、AVIF、BMP に対応しています。","支持 JPG、PNG、WebP、GIF、AVIF 和 BMP。"],"사진 해상도가 너무 커요. 7,200만 화소 이하의 사진을 골라 주세요.":["This photo is too large. Choose one up to 72 megapixels.","画像が大きすぎます。7,200 万画素以下の写真を選んでください。","照片分辨率太高，请选择不超过 7200 万像素的照片。"],"사진만":["Photo only","写真のみ","只看照片"],"커버로 보기":["With cover","カバー表示","预览封面"],"사진 위치를 방향키나 드래그로 조절하세요":["Drag the photo or move it with the arrow keys","写真をドラッグするか矢印キーで位置を調整","拖动或用方向键调整照片位置"],"사진을 드래그해 보이는 위치를 맞추세요.":["Drag the photo to position it.","写真をドラッグして位置を合わせます。","拖动照片调整位置。"],"오른쪽으로 90도 회전":["Rotate 90° clockwise","右に90度回転","顺时针旋转 90 度"],"사진 확대":["Zoom photo","写真を拡大","放大照片"],"초기화":["Reset","リセット","重置"],"사진 적용":["Apply photo","写真を適用","应用照片"],"가득 채움":["Full","全面","铺满"],"테두리":["Frame","フレーム","边框"],"즉석사진":["Instant","チェキ風","拍立得"],"위":["Top","上","顶部"],"가운데":["Center","中央","居中"],"아래":["Bottom","下","底部"],"명조":["Serif","明朝","宋体"],"고딕":["Sans","ゴシック","黑体"],"손글씨":["Handwritten","手書き","手写"],"내 사진":["My photo","自分の写真","我的照片"],"뒷면 보기":["View back","裏を見る","查看背面"],"뒤집어서 커버 보기":["Flip to see the cover","裏返してカバーを見る","翻面查看封面"],"한 곡 반복 켜짐":["Repeat on","リピートをオンにしました","已开启单曲循环"],"한 곡 반복 꺼짐":["Repeat off","リピートをオフにしました","已关闭单曲循环"],"곡에 어울리는 커버를 적용했어요.":["Applied a cover that fits the music.","曲に合うカバーに変更しました。","已应用与歌曲搭配的封面。"],"새해 인사":["New Year","新年の挨拶","新年问候"],"우리의 새로운 첫 장":["Our next first page","私たちの新しい一ページ","我们的崭新一页"],"새해를 맞는 너":["My New Year friend","新年を迎える君へ","迎接新年的你"],"생일 축하":["Birthday wishes","誕生日のお祝い","生日祝福"],"세상에서 가장 반가운 오늘":["The day I look forward to most","待ちに待った今日","最期待的日子"],"오늘의 주인공":["Star of the day","今日の主役","今天的主角"],"오래된 친구":["Old friends","昔からの友達","老朋友"],"우리 같은 사이":["Just Like Us","私たちらしく","像我们一样"],"길을 잃어도 웃을 수 있는":["Even lost, we can still laugh","迷っても笑い合える","迷路也会一起笑"],"나의 오랜 친구":["My old friend","大切な旧友へ","我的老朋友"],"따뜻한 응원":["A little lift","そっと応援","温暖鼓励"],"오늘 하루도 애썼어":["You gave today your best","今日もおつかれさま","今天也辛苦了"],"애쓴 너에게":["You did well","頑張った君へ","努力的你"],"마음 고백":["A confession","気持ちを伝える","表白"],"너를 생각한 밤":["Thinking of You","君を想った夜","想你的夜晚"],"자꾸만 네가 듣고 싶어":["I keep wanting to hear your voice","何度でも君の声が聞きたい","总想听见你的声音"],"내가 좋아하는 너":["My favorite person","大好きな君へ","喜欢的你"],"여름 안부":["Summer greetings","夏の便り","夏日问候"],"커버 디자인과 제목, 한 줄 문구, 음악을 함께 바꿔요.":["Change the cover, title, caption and music together.","カバー、タイトル、ひとこと、音楽をまとめて変更します。","一起更换封面、标题、文案和音乐。"],"미리 듣기":["Listen","試聴","试听"],"받는 사람과 편지 본문도 예시로 바꾸기":["Also use the sample recipient and letter","宛先と本文も例文に変更する","同时使用示例收信人和信件正文"],"취소":["Cancel","キャンセル","取消"],"이 테마 적용":["Apply theme","テーマを適用","应用主题"],"듣기 중지":["Stop","試聴を停止","停止试听"],"이 환경에서는 미리 들을 수 없어요. Chrome이나 Edge로 열어 주세요.":["Preview is unavailable here. Try Chrome or Edge.","試聴できません。Chrome または Edge をお試しください。","无法在此处试听，请使用 Chrome 或 Edge。"],"테마를 적용했어요.":["theme applied.","テーマを適用しました。","主题已应用。"],"원본":["Original","元の色","原图"],"노을":["Sunset","夕焼け","晚霞"],"새벽":["Dawn","夜明け","清晨"],"필름":["Film","フィルム","胶片"],"흑백":["Mono","モノクロ","黑白"],"이미지 또는 오디오 파일을 놓아 주세요.":["Drop an image or audio file.","画像か音声ファイルをドロップしてください。","请拖入图片或音频文件。"],"음악 엽서":["Postcard","音楽カード","音乐卡片"],"너에게":["You","あなたへ","给你"],"나":["Me","私","我"],"이전":["Back","戻る","返回"],"계속 편집":["Keep editing","編集に戻る","继续编辑"],"- 음악 엽서.html":["- Postcard.html","- 音楽カード.html","- 音乐卡片.html"],"새해":["New Year","新年","新年"],"해가 바뀌어도 우리":["Still Us, Another Year","年が変わっても私たち","新的一年，还是我们"],"올해 너랑 찍은 사진을 한 장 골라 봤어.":["I picked a photo we took this year.","今年ふたりで撮った写真を一枚選んだよ。","我选了一张我们今年拍的照片。"],"이날 우리, 참 많이 웃었더라.":["Look at us laughing that day.","あの日は本当によく笑ったね。","那天我们笑得真开心。"],"새해에도 멀리 여행을 갈 수 있으면 좋겠지만":["A big trip next year would be nice,","来年も遠くへ旅ができたらいいけれど、","明年要是能一起远行当然很好，"],"그보다 아무 일 없는 수요일에 자주 만나자.":["but I’d love more ordinary Wednesdays with you.","何もない水曜日にも、もっと会おうね。","但我更想在平常的周三也常常见你。"],"생일":["Birthday","誕生日","生日"],"네 생일을 달력에 적다가 생각했어.":["I just marked your birthday on my calendar.","カレンダーに君の誕生日を書き込んで思った。","在日历上写下你生日的时候，我突然想到，"],"우리가 처음 만났을 때는":["When we first met, I had no idea","初めて会ったときには、まさか","刚认识你的时候，我根本没想到，"],"이날이 내게도 기다려지는 날이 될 줄 몰랐는데.":["I’d come to look forward to this day, too.","私までこの日を待ち遠しく思うなんてね。","这一天也会成为我期待的日子。"],"생일 축하해. 오늘은 네가 좋아하는 걸로만 가득하길!":["Happy birthday! I hope today is full of things you love.","お誕生日おめでとう！大好きなものでいっぱいの一日を。","生日快乐！愿今天满是你喜欢的事物。"],"고마움":["Thanks","感謝","感谢"],"고맙다는 말 대신":["More Than Thank You","ありがとうの代わりに","不只是一声谢谢"],"그날 집에 도착할 때까지":["That night, you stayed on the phone","あの日、私が家に着くまで","那天你一直没有挂断电话，"],"전화 끊지 않고 같이 걸어 줘서 고마워.":["and walked me all the way home. Thank you.","電話を切らずに一緒に歩いてくれて、ありがとう。","陪着我走到家。谢谢你。"],"네 덕분에 혼자 걷던 길이 조금 짧아졌어.":["You made the walk feel a little shorter.","ひとりの帰り道が少し短く感じたよ。","有你陪伴，一个人的路也短了一点。"],"다음엔 내가 네 걸음에 맞출게.":["Next time I’ll walk at your pace.","次は私が君の歩幅に合わせるね。","下次换我配合你的步伐。"],"응원":["Support","応援","鼓励"],"잠깐 쉬어 가자":["Catch Your Breath","少し休もう","休息一下"],"다 잘될 거라는 말은 오늘 아껴 둘게.":["I’ll skip the pep talk today.","今日は「きっと大丈夫」はお休み。","今天我先不说“一切都会好起来的”。"],"대신 이 노래가 끝날 때까지만":["Just until the song ends,","この曲が終わるまでの間だけ、","就趁这首歌还没结束，"],"편하게 어깨를 내리고 숨을 쉬어 봐.":["let your shoulders drop and breathe.","肩の力を抜いて、ゆっくり息をしてみて。","放松肩膀，好好呼吸一下吧。"],"저녁은 먹었어? 같이 먹자.":["Have you eaten yet? Let’s get dinner.","晩ごはん食べた？一緒に食べよう。","吃过晚饭了吗？一起吃吧。"],"사랑":["Love","恋","喜欢"],"너에게 들려주고 싶어서":["A Song for You","君に聴かせたくて","想让你听"],"처음 듣는 노래가 마음에 들 때마다":["Every time I find a song I love,","初めて聴いた曲が気に入ると、","每当我听到一首喜欢的新歌，"],"네가 좋아할지부터 생각해.":["I wonder if you’d like it, too.","君も好きかなって、まず考えるんだ。","最先想到的是你会不会也喜欢。"],"내 하루에 네가 자주 등장한다는 말을":["This is my way of telling you","一日の中で何度も君を思い出すこと、","原来我的每一天里总有你的身影。"],"오늘은 이렇게 전해 봐.":["how often you cross my mind.","今日はこんなふうに伝えてみるね。","今天就用这首歌告诉你吧。"],"우정":["Friendship","友情","友情"],"우리의 B면":["Our B-Side","私たちのB面","我们的 B 面"],"우리 대화엔 맨날 결론이 없잖아.":["Our conversations never quite end.","私たちの話って、いつも結論が出ないね。","我们聊天总是没有结论。"],"그런데 난 그게 참 좋더라.":["That’s my favorite thing about them.","でも、そこが大好きなんだ。","可我偏偏最喜欢这一点。"],"할 말이 없어져도 먼저 일어나지 않는 사이.":["Even out of words, neither of us gets up to go.","話すことがなくなっても、先に席を立たない仲。","聊到没话说，也没人先起身离开。"],"나중에 흰 머리가 나도 그렇게 지내자.":["Let’s be like that when we’re gray.","白髪になっても、このままでいようね。","等我们白了头，也要这样啊。"],"나에게":["To myself","自分へ","给自己"],"오늘의 나에게":["Dear Me, Today","今日の私へ","给今天的我"],"요즘 나한테 너무 어려운 일만 시켰다.":["I’ve been asking too much of myself lately.","最近、自分に無理ばかりさせていたね。","最近我对自己的要求太高了。"],"오늘은 좋아하는 노래를 한 곡 다 듣고":["Today I’ll listen to a favorite song right to the end","今日は好きな曲を最後まで聴いて、","今天就好好听完一首喜欢的歌，"],"미뤄 둔 산책을 다녀오자.":["and go for that walk I keep putting off.","先延ばしにしていた散歩に行こう。","再去散个拖了很久的步。"],"그 정도면 충분한 하루야.":["That’s enough for one day.","それだけで十分な一日だよ。","这样的一天就足够好了。"],"한 장 더, 우리":["One More Picture","もう一枚、ふたりで","再拍一张吧"],"별것 아닌 사진인데도 자꾸 들여다보게 돼.":["I keep looking at this ordinary photo.","何げない写真なのに、何度も見返しちゃう。","这张照片明明很普通，我却总忍不住多看几眼。"],"방금 내 옆에서 네가 웃은 것처럼 생생해서.":["It feels like you just laughed right beside me.","さっき隣で君が笑ったみたいに鮮やかで。","就像你刚刚还在我身边笑。"],"우리의 다음 한 장은 어떤 모습일까?":["What will our next picture look like?","次の一枚には、どんな私たちが写るかな。","下一张照片里，我们会是什么模样？"],"천천히, 오래 같이 찍자.":["Let’s keep taking them for a long, long time.","ゆっくり、ずっと一緒に撮ろうね。","慢慢来，我们一直一起拍下去吧。"],"적용하면 편지 본문이 바뀝니다. 실행 취소로 원래 글을 되돌릴 수 있어요.":["This replaces your letter. Use Undo to bring back your original text.","本文を置き換えます。「元に戻す」で元の文章に戻せます。","将替换信件正文，可以撤销以恢复原文。"],"제목도 바꾸기":["Use title too","タイトルも変更","同时替换标题"],"편지에 쓰기":["Use letter","本文に使う","用于信件"],"어떤 마음을 전할까요?":["What do you want to say?","どんな気持ちを伝えますか？","想说些什么？"],"한 장을 커버로":["Start with a photo","一枚の写真から","从一张照片开始"],"사진을 고르거나 내 사진을 올려 보세요. 사진 조정에서 밝은 하늘에 글자를 놓을 여백을 만들 수 있어요.":["Choose a photo or add your own. Adjust the framing to leave room for your title in the sky.","写真を選ぶか追加します。「写真調整」で空に文字を置く余白を作れます。","选择照片或添加自己的照片，用“调整照片”在天空中为标题留出空间。"],"누르면 재생, 돌리면 탐색":["Tap to play, spin to seek","タップで再生、回して移動","轻点播放，转动定位"],"레코드를 잡고 돌려 노래의 원하는 부분으로 이동하세요. 음악 탭에서 곡을 고른 뒤 목소리를 녹음하면 그 곡을 배경으로 넣을 수 있어요.":["Spin the vinyl to find a moment in the song. Choose a track in Music before recording your voice to use it as backing music.","レコードを回すと好きな位置に移動できます。「音楽」で曲を選んでから録音すると、その曲をBGMにできます。","转动唱片跳到喜欢的部分。先在“音乐”中选曲再录音，就能把该曲作为背景音乐。"],"뒤집으면 편지":["Flip it for the letter","裏返すと手紙に","翻到背面读信"],"편지 탭에서 이름과 본문을 바꾸세요. 앨범을 누르거나 A와 B를 선택하면 앞뒷면을 볼 수 있어요.":["Edit the names and text in Letter. Tap the sleeve or choose A or B to see either side.","「手紙」で宛名と本文を編集します。ジャケットのタップ、またはA・Bで表裏を切り替えます。","在“信件”中编辑姓名和正文。轻点封套或选择 A、B 切换正反面。"],"내보내기로 선물":["Export a gift","書き出して贈る","导出礼物"],"음악 엽서 파일은 브라우저로 열면 사진과 편지, 음악을 함께 즐길 수 있어요. SNS에는 이미지나 짧은 영상으로 남겨 보세요.":["Open the postcard in a browser to enjoy the photo, letter and music. Save an image or short video for social media.","カードをブラウザで開くと写真、手紙、音楽を楽しめます。SNSには画像や短い動画をどうぞ。","在浏览器中打开音乐卡片，欣赏照片、信和音乐。也可导出图片或短视频发到社交平台。"],"레코드레터 사용법":["Using Record Letter","レコードレターの使い方","唱片来信使用指南"],"뒤집기":["Flip","裏返す","翻面"],"저장 위치와 개인정보":["Storage and privacy","保存とプライバシー","存储与隐私"],"완성한 레코드는 상단 저장 버튼으로 보관하세요. 보관함에서 열어 수정하고 저장하면 같은 레코드가 갱신됩니다. 별도로 남기려면 내 레코드에서 현재 작업 복사를 누르세요.":["Use Save to keep your record. Saving a record opened from the library updates it. Use Copy in My records for a separate version.","上の「保存」で保管します。開いたレコードを編集して保存すると上書きされます。別に残すにはマイレコードでコピーしてください。","使用顶部的保存按钮收藏唱片。从收藏库打开后再保存会更新原唱片。若要另存，请在“我的唱片”中复制当前作品。"],"편집 중인 작업 하나와 보관함은 이 기기의 브라우저 저장소에 남습니다. 브라우저 데이터 삭제, 비공개 창 종료, 실행 경로 변경으로 사라지거나 다르게 보일 수 있어요. 내 레코드에서 작업 파일을 따로 저장하면 다른 기기에서도 다시 편집할 수 있습니다.":["This browser stores one draft and your library locally. Clearing data, leaving private browsing or changing the file path may hide or erase work. Export a project file in My records to edit it on another device.","下書き1件とライブラリはこのブラウザに保存されます。データ削除、プライベートモードの終了、ファイルの移動で消えたり見えなくなる場合があります。マイレコードから作業ファイルを保存すると別の端末でも編集できます。","草稿和收藏库保存在本机浏览器。清除数据、关闭隐私窗口或更改路径都可能导致作品丢失或不可见。可在“我的唱片”保存项目文件，在其他设备继续编辑。"],"사진과 녹음은 외부로 전송되지 않아요. 작업 파일에는 자르기 전 사진 영역도 포함됩니다. 다른 사람과 함께 쓰는 기기에서는 민감한 내용을 넣지 마세요.":["Photos and recordings stay on this device. Project files include the uncropped photo. Avoid private content on shared devices.","写真と録音は端末外に送信されません。作業ファイルには切り抜き前の写真も含まれます。共用端末には個人情報を残さないでください。","照片和录音不会上传。项目文件包含裁剪前的照片区域。请勿在共用设备上输入敏感内容。"],"제작 정보와 글꼴 라이선스":["Credits and licenses","制作情報とライセンス","制作信息与许可"],"기본 커버는 image_gen으로 만든 가상 사진이며 음악은 Sound로 만든 오리지널 연주곡입니다. 직접 넣은 음원과 사진은 이용 가능한 범위에서만 공유하세요.":["The cover images were made with image_gen and the original instrumentals with Sound. Share your own files only as permitted.","標準の写真は image_gen、オリジナルの器楽曲は Sound で制作しました。追加した音楽や写真は利用できる範囲でのみ共有してください。","默认封面由 image_gen 生成，原创器乐曲由 Sound 制作。请在获准的范围内分享自己的照片和音乐。"],"계속 만들기":["Continue creating","制作を続ける","继续制作"],"인쇄할 때 줄바꿈을 줄여서 본문을 모두 담았어요. 원문은 음악 엽서에서 읽을 수 있어요.":["Line breaks were reduced to fit the full text in print. The postcard keeps your original formatting.","印刷用に改行を減らして全文を収めました。音楽カードでは原文を読めます。","已减少印刷版换行以容纳全文。音乐卡片会保留原文。"],"글이 길어 인쇄 글씨가 작아졌어요. 음악 엽서에서는 원문을 크게 읽을 수 있어요.":["The print text is smaller to fit your message. Read the full-size version in the postcard.","長文のため印刷の文字を小さくしました。音楽カードでは大きな文字で読めます。","信件较长，印刷文字已缩小。音乐卡片中可放大阅读。"],"제목 위치를 방향키나 드래그로 조절하세요":["Drag the title or use the arrow keys to position it","ドラッグまたは矢印キーでタイトルを移動","拖动或用方向键调整标题位置"],"크기":["Size","サイズ","大小"],"기울기":["Tilt","傾き","倾斜"],"배경 농도":["Shade","背景の濃さ","背景浓度"],"글자 색":["Text color","文字色","文字颜色"],"어울리는 색 찾기":["Pick a contrast color","見やすい色を選ぶ","自动配色"],"제목 적용":["Apply title","タイトルを適用","应用标题"],"즉석사진은 제목을 아래 여백에 맞춰요.":["Instant places the title in the bottom margin.","チェキ風では下の余白に配置されます。","拍立得版式会将标题置于底部留白处。"],"드래그하거나 방향키로 제목을 옮기세요.":["Drag or use the arrow keys to move the title.","ドラッグや矢印キーでタイトルを移動します。","拖动或使用方向键移动标题。"],"내 사진이나 음성은 음악 엽서 파일로 전달해 주세요.":["Send your photos and audio in a postcard file.","自分の写真や音声は音楽カードファイルで送ってください。","请用音乐卡片文件发送自己的照片和声音。"],"편지를 열 수 없어요. 전체 링크와 인터넷 연결을 확인하고 최신 브라우저에서 다시 열어 주세요.":["We couldn’t open the letter. Check the full link and your connection, then try again in an up-to-date browser.","手紙を開けません。リンク全体と接続を確認し、最新のブラウザで再度開いてください。","无法打开信件。请检查链接是否完整以及网络连接，然后用最新版浏览器重试。"],"다시 시도":["Try again","再試行","重试"],"카메라로 QR을 찍어 음악 편지를 여세요":["Scan to open your musical postcard","QRコードを読み取って音楽の手紙を開こう","扫码打开音乐来信"],"개인 파일이 들어 있어요":["This record has personal files","個人ファイルが含まれています","唱片中包含个人文件"],"직접 올린 사진과 음악, 녹음은 서버로 보내지 않아요. 지금 레코드는 음악 엽서 파일로 전달해 주세요.":["Your photos, audio and voice recordings stay on this device. Send this record as a postcard file.","追加した写真や音楽、録音はサーバーに送りません。音楽カードファイルで渡してください。","自己上传的照片、音乐和录音不会发送到服务器。请用音乐卡片文件传递这张唱片。"],"기본 커버와 오리지널 음악을 고르면 공유 링크와 QR을 만들 수 있어요.":["Choose a built-in photo and track to make a link and QR code.","内蔵の写真と曲を選ぶとリンクとQRコードを作れます。","使用内置照片和原创音乐即可创建分享链接和二维码。"],"음악 엽서로 이동":["Go to postcard","音楽カードへ","前往音乐卡片"],"공유 링크를 만들고 있어요…":["Making your link…","共有リンクを作成中…","正在创建分享链接…"],"음악 엽서 QR 코드":["Musical postcard QR code","音楽カードのQRコード","音乐卡片二维码"],"링크로 편지 보내기":["Send a link","リンクで手紙を送る","通过链接寄信"],"링크를 열면 음악과 편지가 함께 보여요. 기본 사진과 음악으로 만든 엽서에 쓸 수 있어요.":["Open the link to see the letter and play the music. Works with built-in photos and tracks.","リンクを開くと手紙と音楽を楽しめます。内蔵の写真と曲で使えます。","打开链接即可读信和听歌。适用于内置照片与原创音乐。"],"주소에 이름과 편지 내용이 들어 있어요. 링크나 QR을 가진 누구나 읽을 수 있으니 받는 사람을 확인하세요.":["Names and the letter are in the address. Anyone with the link or QR code can read them. Check the recipient before sharing.","名前と手紙がアドレスに含まれます。リンクかQRコードを知る人は誰でも読めます。送信先を確認してください。","网址中含姓名和正文，拥有链接或二维码的任何人都能阅读。请确认收件人。"],"음악 엽서 링크":["Musical postcard link","音楽カードへのリンク","音乐卡片链接"],"링크 복사":["Copy link","リンクをコピー","复制链接"],"링크 공유":["Share link","リンクを共有","分享链接"],"QR 카드 저장":["Save QR card","QRカードを保存","保存二维码卡片"],"QR에 담기에는 편지가 길어요. 링크를 복사해 주세요.":["This letter is too long for a QR code. Copy the link instead.","QRコードに収まらない長さです。リンクをコピーしてください。","信件过长，无法生成二维码。请复制链接。"],"링크를 복사했어요.":["Link copied.","リンクをコピーしました。","链接已复制。"],"주소를 직접 선택해 복사해 주세요.":["Select the address and copy it manually.","アドレスを選択してコピーしてください。","请选择并手动复制网址。"],"공유할 수 없어요. 링크를 복사해 주세요.":["Sharing is unavailable. Copy the link.","共有できません。リンクをコピーしてください。","无法直接分享，请复制链接。"],"나의 레코드":["My record","私のレコード","我的唱片"],"한여름 바다":["Midsummer sea","真夏の海","盛夏海边"],"그 여름, 우리가 좋아했던 바다":["That summer, by the sea we loved","あの夏、ふたりが好きだった海","那年夏天，我们喜欢的海"],"분홍 코스모스":["Pink cosmos","ピンクのコスモス","粉色波斯菊"],"네가 웃으면 꽃이 피어":["Flowers bloom when you smile","君が笑うと花が咲く","你一笑，花就开了"],"초록 언덕":["Green hills","緑の丘","青青山丘"],"우리, 길을 잃어도 좋아":["It’s okay to get lost together","一緒なら迷ってもいい","一起迷路也没关系"],"오후의 창가":["Afternoon window","午後の窓辺","午后窗边"],"잠깐 쉬어 가도 돼":["Take a moment to rest","少し休んでもいいよ","可以歇一会儿"],"비 내린 서울":["Seoul after rain","雨上がりのソウル","雨后的首尔"],"오늘 밤은 조금 더 천천히":["Let’s take it slow tonight","今夜はもう少しゆっくり","今晚慢一点"],"겨울 오두막":["Winter cabin","冬の小屋","冬日小屋"],"첫눈이 오면 만나자":["Meet me at the first snow","初雪が降ったら会おう","初雪时见吧"],"브러시":["Brush","ブラシ","笔刷"],"세리프":["Serif","セリフ","衬线"],"볼드":["Bold","太字","粗体"],"클래식 블랙":["Classic black","クラシックブラック","经典黑"],"체리 레드":["Cherry red","チェリーレッド","樱桃红"],"로즈 핑크":["Rose pink","ローズピンク","玫瑰粉"],"오션 블루":["Ocean blue","オーシャンブルー","海洋蓝"],"세이지 그린":["Sage green","セージグリーン","鼠尾草绿"],"라일락":["Lilac","ライラック","丁香紫"],"허니 앰버":["Honey amber","ハニーアンバー","蜂蜜琥珀"],"크림 화이트":["Cream white","クリームホワイト","奶油白"],"버터크림":["Buttercream","バタークリーム","浅奶油"],"벚꽃":["Cherry blossom","桜","樱花"],"파우더 블루":["Powder blue","パウダーブルー","粉蓝"],"민트":["Mint","ミント","薄荷绿"],"미드나이트":["Midnight","ミッドナイト","午夜蓝"],"아이보리":["Ivory","アイボリー","象牙白"],"먹색":["Ink","墨色","墨色"],"레몬":["Lemon","レモン","柠檬黄"],"음악 파일을 확인해 주세요.":["Check your audio file.","音楽ファイルを確認してください。","请检查音乐文件。"],"음악을 불러오지 못했어요. 연결을 확인해 주세요.":["Couldn’t load the music. Check your connection.","音楽を読み込めません。接続を確認してください。","无法加载音乐，请检查网络连接。"],"여름을 좋아하는 너":["My summer friend","夏が好きな君へ","喜欢夏天的你"],"기억나? 바다를 보러 가던 날,":["Remember our trip to the sea?","海を見に行った日、覚えてる？","还记得去看海那天吗？"],"버스를 잘못 타서 한참을 걸었잖아.":["We took the wrong bus and walked for ages.","バスを間違えて、ずいぶん歩いたね。","我们坐错车，走了好久。"],"이상하게 그날 제일 선명하게 남은 건":["What I remember most isn’t the waves.","今もいちばん鮮明に覚えているのは、","可我记得最清楚的不是海浪声，"],"파도 소리보다 길을 잃고 웃던 우리야.":["It’s the two of us laughing, totally lost.","波の音より、迷って笑っていたふたり。","而是我们迷了路还笑作一团。"],"이번 여름에도 같이 헤매자.":["Let’s get lost together again this summer.","今年の夏も一緒に迷おうね。","这个夏天，我们再一起迷路吧。"],"처리하지 못했어요. 파일과 브라우저 설정을 확인해 주세요.":["Something went wrong. Check your file and browser settings.","処理できません。ファイルとブラウザの設定を確認してください。","操作失败，请检查文件和浏览器设置。"],"파일을 읽을 수 없어요. 다시 선택해 주세요.":["We couldn’t read that file. Please select it again.","ファイルを読めません。選び直してください。","无法读取文件，请重新选择。"],"사진을 열지 못했어요. JPG 또는 PNG 사진을 골라 주세요.":["We couldn’t open that photo. Try a JPG or PNG.","写真を開けません。JPG か PNG を選んでください。","无法打开照片，请选择 JPG 或 PNG。"],"이미지를 만들 수 없어요.":["Couldn’t create the image.","画像を作成できません。","无法生成图片。"],"취소됨":["Canceled","キャンセルしました","已取消"],"화면이 가려져 영상 저장을 중단했어요. 이 창을 앞에 두고 다시 만들어 주세요.":["Video export stopped when the window was hidden. Keep it visible and try again.","画面が隠れたため録画を中断しました。画面を表示したままやり直してください。","窗口被遮挡，视频导出已中断。请保持窗口在前台后重试。"],"이 브라우저는 영상 내보내기를 지원하지 않아요. Chrome이나 Edge를 이용하세요.":["This browser can’t export video. Try Chrome or Edge.","このブラウザでは動画を書き出せません。Chrome か Edge をお試しください。","此浏览器不支持视频导出。请使用 Chrome 或 Edge。"],"로키스튜디오 전자책 새 탭에서 열기":["Open Roky Studio e-books in a new tab","Roky Studio の電子書籍を新しいタブで開く","在新标签页打开 Roky Studio 电子书"],"전자책":["E-books","電子書籍","电子书"],"더 좋은 앱을 위한 후원":["Support the studio","開発を応援する","支持应用开发"],"작업 메뉴":["Studio tools","作業メニュー","工作菜单"],"업데이트 내역":["What’s new","更新履歴","更新记录"],"개선 의견 보내기 새 탭에서 열기":["Send feedback in a new tab","新しいタブでご意見フォームを開く","在新标签页打开反馈表单"],"개선 의견 보내기":["Send feedback","ご意見を送る","发送反馈"],"Roky Studio 소셜 계정":["Roky Studio social profiles","Roky Studio のSNS","Roky Studio 社交账号"],"X @loki60542 새 탭에서 열기":["Open X @loki60542 in a new tab","X @loki60542 を新しいタブで開く","在新标签页打开 X @loki60542"],"Threads @loki60542 새 탭에서 열기":["Open Threads @loki60542 in a new tab","Threads @loki60542 を新しいタブで開く","在新标签页打开 Threads @loki60542"],"제목 없는 레코드":["Untitled record","無題のレコード","未命名唱片"],"레코드레터 첫 공개":["Record Letter launches","レコードレター初公開","唱片来信首次上线"],"사진과 음악을 고르고 레코드 뒷면에 편지를 쓸 수 있어요.":["Choose a photo and song, then write a letter on the back.","写真と曲を選び、レコードの裏に手紙を書けます。","选择照片和音乐，在唱片背面写信。"],"직접 녹음한 목소리와 배경 음악을 섞어 보세요.":["Mix your voice with background music.","録音した声にBGMを重ねられます。","可以将录音与背景音乐混合。"],"표지의 제목 위치와 크기, 음악의 시작과 끝을 조정할 수 있어요.":["Adjust the title size and position, and trim your song.","表紙のタイトルの位置やサイズと音楽の区間を調整できます。","可调整封面标题的位置和大小，以及音乐的起止点。"],"기본 사진과 음악을 사용하면 편지를 링크와 QR로 건넬 수 있어요.":["Use built-in photos and music to send a link or QR code.","内蔵の写真と音楽ならリンクやQRコードで渡せます。","使用内置照片与音乐，可通过链接和二维码传递信件。"],"음악 엽서, 이미지, 세로 영상으로 내보낼 수 있어요.":["Export a musical postcard, image or vertical video.","音楽カード、画像、縦型動画に書き出せます。","可导出音乐卡片、图片和竖屏视频。"],"메뉴로 돌아가기":["Back to menu","メニューに戻る","返回菜单"],"자율 후원은 누구나 쓸 수 있는 생활 도구를 만들고 꾸준히 관리하는 데 쓰입니다. 모든 기능은 후원 없이 사용할 수 있어요.":["Optional contributions help us build and maintain useful everyday tools. All features are free with or without your support.","任意のご支援は、暮らしに役立つツールの開発と運営に使われます。すべての機能を支援なしで利用できます。","自愿赞助将用于日常工具的开发与维护。所有功能均可免费使用。"],"Buy Me a Coffee로 후원 새 탭에서 열기":["Open Buy Me a Coffee in a new tab","Buy Me a Coffee での支援を新しいタブで開く","在新标签页打开 Buy Me a Coffee 赞助"],"Buy Me a Coffee로 후원":["Support via Buy Me a Coffee","Buy Me a Coffee で応援","通过 Buy Me a Coffee 支持"],"카카오뱅크":["KakaoBank","カカオバンク","KakaoBank"],"계좌번호 복사":["Copy account number","口座番号をコピー","复制银行账号"],"번호를 복사해도 송금되지 않아요.":["Copying the number does not send money.","番号のコピーだけで送金されることはありません。","复制账号不会发起转账。"],"계좌번호를 복사했습니다.":["Account number copied.","口座番号をコピーしました。","银行账号已复制。"],"계좌번호를 직접 선택해 복사해주세요.":["Select and copy the account number manually.","口座番号を選択して手動でコピーしてください。","请选择并手动复制银行账号。"],"레코드":["Record","レコード","唱片"],"전체 곡":["Full track","曲全体","完整曲目"],"음악을 재생하지 못했어요. 이 파일을 Chrome이나 Edge에서 열어 보세요.":["Couldn’t play this song. Open the file in Chrome or Edge.","再生できません。Chrome または Edge で開いてください。","无法播放，请用 Chrome 或 Edge 打开。"],"음소거 해제":["Unmute","ミュート解除","取消静音"],"이 브라우저에서는 내 음악과 녹음을 처리할 수 없어요. Chrome이나 Edge로 열어 주세요.":["This browser can’t process your audio or recordings. Open in Chrome or Edge.","このブラウザでは音楽の追加や録音ができません。Chrome または Edge で開いてください。","此浏览器无法处理个人音乐或录音，请用 Chrome 或 Edge 打开。"],"피드":["Feed","フィード","动态"],"스토리":["Story","ストーリー","故事"],"정사각형":["Square","正方形","正方形"],"커버만":["Cover only","表のみ","仅封面"],"편지만":["Letter only","手紙のみ","仅信件"],"작업 파일의 형식이 올바르지 않아요. 레코드레터에서 저장한 JSON 파일을 열어 주세요.":["Invalid project format. Open a JSON file saved by Record Letter.","形式が異なります。レコードレターで保存した JSON ファイルを開いてください。","项目格式不正确，请打开用唱片来信保存的 JSON 文件。"],"음성 편지":["Voice letter","声の手紙","语音信"],"내 음악":["My music","自分の音楽","我的音乐"],"44MB 이하의 작업 파일을 열어 주세요.":["Open a project file up to 44 MB.","44 MB 以下の作業ファイルを開いてください。","请打开不超过 44 MB 的项目文件。"],"백업 사진의 크기를 확인해 주세요.":["Check the dimensions of the photo in your backup.","バックアップ写真の大きさを確認してください。","请检查备份照片的尺寸。"],"작업 파일에 들어 있는 음악의 길이를 확인해 주세요.":["Check the track length in the project.","作業ファイルの曲の長さを確認してください。","请检查项目中的音乐时长。"],"작업 파일을 읽을 수 없어요. 레코드레터 작업 파일인지 확인해 주세요.":["We couldn’t read this project. Check that it’s a Record Letter file.","読み取れません。レコードレターの作業ファイルか確認してください。","无法读取，请确认这是唱片来信项目文件。"],"작업 파일을 열었어요. 저장하면 새 레코드가 됩니다.":["Project opened. Save it to create a new record.","作業ファイルを開きました。保存すると新しいレコードになります。","项目已打开。保存即可创建新唱片。"],"저장하고 열기":["Save and open","保存して開く","保存并打开"],"작업 파일을 열까요?":["Open project?","作業ファイルを開きますか？","打开项目吗？"],"’을 열면 현재 임시 작업이 바뀌어요. 보관함에 저장한 레코드는 그대로 남습니다.":["’ will replace your draft. Saved records will stay in your library.","’ を開くと下書きが置き換わります。ライブラリのレコードは残ります。","’ 将替换当前草稿。收藏库中的唱片不会改变。"],"저장 없이 열기":["Open without saving","保存せずに開く","直接打开"],"작업 파일로 보관하거나 옮기기":["Back up or move a project","作業のバックアップと移動","备份或转移项目"],"지금 편집 중인 레코드 한 장을 JSON으로 저장해요. 선택한 사진 원본 영역과 음성, 편지가 들어 있으니 개인적으로 보관하세요.":["Save this record as a JSON file. It contains your selected photo before cropping, audio and letter. Keep the file private.","編集中のレコードを JSON で保存します。切り抜き前の写真、音声、手紙を含むので、大切に保管してください。","将当前唱片保存为 JSON 文件。其中含裁剪前的照片、音频和信件，请妥善保管。"],"작업 파일 저장":["Save project","ファイル保存","保存项目"],"작업 파일 열기":["Open project","ファイルを開く","打开项目"],"이 브라우저에서는 음악 파일을 분석할 수 없어요.":["This browser can’t analyze audio files.","このブラウザでは音声ファイルを解析できません。","此浏览器无法分析音频文件。"],"소리가 거의 들리지 않아요. 마이크를 확인한 뒤 다시 녹음하세요.":["The recording is very quiet. Check your microphone and try again.","音が小さすぎます。マイクを確認し、録音し直してください。","声音太小，请检查麦克风后重新录制。"],"18MB 이하의 음악 파일을 골라 주세요.":["Choose audio up to 18 MB.","18 MB 以下の音楽を選んでください。","请选择不超过 18 MB 的音频。"],"오디오 파일을 선택해 주세요.":["Choose an audio file.","音声ファイルを選んでください。","请选择音频文件。"],"음악을 읽고 있어요…":["Reading audio…","音声を読み込み中…","正在读取音频…"],"이 브라우저가 읽을 수 없는 파일이에요. MP3 또는 WAV로 시도해 보세요.":["This browser can’t read this file. Try MP3 or WAV.","このファイルは読めません。MP3 か WAV をお試しください。","浏览器无法读取该文件，请尝试 MP3 或 WAV。"],"0.5초 이상, 10분 이하의 음악을 선택해 주세요.":["Choose a track between 0.5 seconds and 10 minutes.","0.5 秒以上、10 分以内の曲を選んでください。","请选择时长为 0.5 秒至 10 分钟的音频。"],"오디오 형식을 확인해 주세요.":["Check the audio format.","音声の形式を確認してください。","请检查音频格式。"],"파일을 재생할 수 없어요. 호환성이 좋은 MP3나 WAV 파일을 선택해 주세요.":["This file won’t play. Try a compatible MP3 or WAV.","再生できません。互換性の高い MP3 か WAV を選んでください。","无法播放，请选择兼容性较好的 MP3 或 WAV 文件。"],"나의 음악":["My track","私の音楽","个人音乐"],"내 음악을 레코드에 담았어요.":["Your audio is on the record.","音楽をレコードに追加しました。","音乐已加入唱片。"],"이 환경에서는 마이크를 쓸 수 없어요. 휴대폰이나 PC에서 녹음한 파일을 올려 주세요.":["The microphone is unavailable here. Upload a recording from your phone or computer.","ここではマイクを使えません。スマホやパソコンで録音した音声を追加してください。","此处无法使用麦克风，请上传手机或电脑上的录音文件。"],"녹음 파일 고르기":["Choose recording","録音を選ぶ","选择录音文件"],"녹음 끝내기":["Stop recording","録音を終了","停止录音"],"준비 중…":["Getting ready…","準備中…","准备中…"],"다시 녹음":["Record again","録り直す","重新录制"],"녹음 시작":["Start recording","録音開始","开始录音"],"목소리와":["Voice with","声と","声音与"],"너에게 남긴 목소리":["A voice note for you","君への声の手紙","留给你的声音"],"조금 더 길게 녹음해 주세요.":["Record a little longer.","もう少し長く録音してください。","请多录一会儿。"],"녹음을 읽지 못했어요. 다시 녹음하거나 파일을 올려 주세요.":["Couldn’t read the recording. Try again or upload an audio file.","録音を読めません。録り直すか、ファイルを追加してください。","无法读取录音，请重新录制或上传文件。"],"목소리를 레코드에 담았어요.":["Your voice is on the record.","声をレコードに追加しました。","录音已加入唱片。"],"마이크에 접근할 수 없어요. 권한과 연결 상태를 확인하거나 녹음 파일을 올려 주세요.":["Microphone unavailable. Check permissions and connection or upload a recording.","マイクにアクセスできません。権限と接続を確認するか録音ファイルを追加してください。","无法使用麦克风。请检查权限和连接，或上传录音文件。"],"배경 음악":["Background music","背景音楽","背景音乐"],"배경 음악을 넣으려면 오리지널 곡을 먼저 선택하세요.":["Choose an original track first to add background music.","BGMを使う場合は、先にオリジナル曲を選んでください。","添加背景音乐前，请先选择原创曲目。"],"최대 90초까지 녹음하고 들어본 뒤 적용하세요.":["Record up to 90 seconds and listen before applying.","最大90秒録音できます。確認してから適用してください。","最多录制 90 秒，试听后再应用。"],"이 녹음 사용":["Use recording","録音を使う","使用录音"],"링크·QR":["Link & QR","リンク・QR","链接·QR"],"이미지":["Image","画像","图片"],"동영상":["Video","動画","视频"],"듣고, 뒤집어 보는 엽서":["A postcard you can play and flip","聴いて裏返す音楽カード","能播放、能翻面的卡片"],"앨범과 음악, 편지 전체를 파일 하나에 담아요. 받은 사람은 저장한 파일을 브라우저에서 열고 재생을 누르면 돼요.":["The album, music and full letter travel in one file. Save it, open it in a browser and press Play.","写真、曲、手紙を一つのファイルにまとめます。受け取ったら保存し、ブラウザで開いて再生してください。","封面、音乐和整封信都保存在一个文件中。收件人保存后，用浏览器打开并点击播放即可。"],"HTML을 차단하는 메신저에서는 이미지나 동영상을 이용하세요.":["If your messaging app blocks HTML, use an image or video.","HTML を送れない場合は画像や動画を使ってください。","如果聊天工具不支持 HTML，请使用图片或视频。"],"영상 저장을 지원하지 않아요":["Video export unavailable","動画保存に対応していません","不支持保存视频"],"Chrome이나 Edge에서 열거나 이미지와 음악 엽서로 저장해 주세요.":["Open in Chrome or Edge, or save an image or postcard.","Chrome または Edge で開くか、画像や音楽カードで保存してください。","请用 Chrome 或 Edge 打开，或保存为图片和音乐卡片。"],"배경":["Background","背景","背景"],"사진 색감":["Photo tone","写真の色","照片色调"],"종이":["Paper","紙","纸张"],"밤":["Night","夜","夜晚"],"편지와 이름이 모두 포함됩니다.":["The letter and both names will be visible.","手紙と両方の名前が表示されます。","将包含信件正文和双方姓名。"],"앞면만 담아요. 편지 내용과 소리는 포함되지 않아요.":["Front only. No letter or audio.","表面のみです。手紙と音声は含まれません。","仅导出正面，不含信件正文和声音。"],"영상 길이":["Video length","動画の長さ","视频时长"],"전체":["Full","全体","全部"],"초":["s","秒","秒"],"음악 구간":["Music excerpt","曲の区間","音乐片段"],"선택 구간 듣기":["Listen to selection","選択区間を聴く","试听选段"],"음악 시작 위치":["Audio start","曲の開始位置","音乐起点"],"중간에 뒤집어 편지와 이름 공개":["Flip halfway to reveal letter and names","途中で裏返し、手紙と名前を表示","中途翻面显示信件与姓名"],"실시간 녹화 방식이에요. 저장하는 동안 이 창을 앞에 두세요.":["Real-time capture. Keep this window visible while it saves.","リアルタイム録画中は、この画面を表示しておいてください。","实时录制模式，请在保存过程中保持此窗口在前台。"],"긴 곡은 최대 60초까지 영상에 담을 수 있어요.":["Videos can include up to 60 seconds of a track.","動画に入れられる曲は最長60秒です。","视频最多可使用 60 秒的音乐。"],"만들기":["export","を作成","制作"],"PNG 저장":["Save PNG","PNG を保存","保存 PNG"],"이미지 공유":["Share image","画像を共有","分享图片"],"레코드를 영상으로 만드는 중":["Making your video","動画を作成中","正在制作视频"],"이 창을 열어 두세요.":["Keep this window open.","画面を開いたままにしてください。","请保持窗口打开。"],"실시간으로 녹화하고 있어요. 이 창을 앞에 두세요.":["Recording in real time. Keep this window visible.","リアルタイム録画中です。この画面を表示しておいてください。","正在实时录制，请保持此窗口在前台。"],"영상이 완성됐어요":["Your video is ready","動画ができました","视频已完成"],"편지 포함":["With letter","手紙あり","包含信件"],"앞면만":["Front only","表面のみ","仅正面"],"설정 다시 고르기":["Change settings","設定を変更","重新选择设置"],"영상 저장":["Save video","動画を保存","保存视频"],"영상 공유":["Share video","動画を共有","分享视频"],"영상을 만들지 못했어요. 더 짧은 길이나 다른 브라우저를 시도해 보세요.":["Couldn’t create the video. Try a shorter clip or a different browser.","動画を作成できません。短くするか別のブラウザで試してください。","无法制作视频。请缩短时长或更换浏览器。"],"이 기기에서 이 형식을 바로 공유할 수 없어요. 먼저 파일로 저장해 주세요.":["Sharing this format is unavailable on your device. Save the file first.","この端末では直接共有できない形式です。先に保存してください。","此设备无法直接分享这种格式。请先保存文件。"],"- 레코드.":["- Record.","- レコード.","- 唱片."],"이 브라우저에서는 저장이 제한돼요. 닫기 전에 엽서를 내보내세요.":["Storage is unavailable in this browser. Export your postcard before leaving.","このブラウザでは保存できません。閉じる前にカードを書き出してください。","浏览器限制存储，请在关闭前导出卡片。"],"보관함에 저장하지 못했어요. 기기의 여유 공간을 확인하거나 엽서를 내보내세요.":["Couldn’t save to your library. Check free space or export the postcard.","ライブラリに保存できません。空き容量を確認するかカードを書き出してください。","无法保存到收藏库。请检查剩余空间或导出卡片。"],"저장 중…":["Saving…","保存中…","正在保存…"],"자동 저장 꺼짐":["Autosave off","自動保存オフ","自动保存已关闭"],"이 기기에 자동 저장됨":["Saved locally","端末に保存済み","已保存到本机"],"이 기기에 자동 저장":["Autosave on","自動保存オン","本机自动保存"],"저장 실패 · 내보내기 권장":["Save failed · Export","保存失敗・書き出し推奨","保存失败，请导出"],"저장 공간이 부족하거나 쓰기가 차단됐어요. 내보내기로 파일을 보관해 주세요.":["Storage is full or blocked. Export a file to keep your work.","空き容量不足か書き込みが制限されています。ファイルに書き出して保管してください。","存储空间不足或写入受限。请导出文件以保留作品。"],"새 레코드로 복사했어요.":["Copied as a new record.","新しいレコードとしてコピーしました。","已复制为新唱片。"],"내 레코드에 저장했어요.":["Saved in My records.","マイレコードに保存しました。","已保存到我的唱片。"],"이 레코드를 찾지 못했어요.":["Record not found.","レコードが見つかりません。","未找到该唱片。"],"지금 작업을 남겨 둘까요?":["Save your work before opening?","今の作業を保存しますか？","要先保存当前作品吗？"],"다른 레코드를 열면 자동 저장된 작업이 바뀌어요. 지금 작업을 보관함에 먼저 저장할 수 있어요.":["Opening another record replaces the autosaved draft. You can save it to your library first.","別のレコードを開くと下書きが置き換わります。先にライブラリに保存できます。","打开其他唱片会替换自动保存的草稿。可以先保存到收藏库。"],"이 레코드를 삭제할까요?":["Delete this record?","このレコードを削除しますか？","要删除这张唱片吗？"],"보관함에서 ‘":["Delete ‘","ライブラリから「","从收藏库中删除“"],"’을 삭제해요. 삭제한 항목은 복구할 수 없어요.":["’ from your library? This cannot be undone.","」を削除します。元に戻せません。","”。此操作无法撤销。"],"편집 중인 내용은 임시 작업으로 남아요.":["Your current edits will remain as a draft.","編集中の内容は下書きに残ります。","正在编辑的内容将保留为草稿。"],"삭제":["Delete","削除","删除"],"삭제할 수 없어요.":["Couldn’t delete the record.","削除できません。","无法删除唱片。"],"새로 만들기":["New record","新規作成","新建唱片"],"현재 작업 복사":["Make a copy","コピーを作る","复制当前作品"],"같은 기기의 이 브라우저에서 볼 수 있어요. 중요한 엽서는 파일로도 내보내세요.":["Saved in this browser on this device. Export important records as files, too.","この端末のブラウザだけに保存されます。大切なカードはファイルにも書き出してください。","仅保存在本机当前浏览器。重要卡片也请导出为文件。"],"첫 레코드를 꽂아 보세요":["Your first record goes here","最初のレコードを並べよう","来收藏第一张唱片吧"],"사진과 편지를 꾸민 뒤 저장하면 여기에 모여요.":["Style your photo, write a letter and save it here.","写真と手紙を仕上げて保存すると、ここに並びます。","装饰照片、写好信并保存，就能在这里看到作品。"],"현재 작업 저장":["Save current record","今の作業を保存","保存当前作品"],"편집 중 ·":["Editing ·","編集中 ·","编辑中 ·"],"이 곡을 편집할 수 없어요. 다른 곡이나 MP3 파일을 사용해 주세요.":["Couldn’t edit this track. Try another song or MP3 file.","この曲は編集できません。別の曲か MP3 を試してください。","无法编辑该曲目，请尝试其他曲目或 MP3 文件。"],"편집할 구간을 다시 선택해 주세요.":["Select the excerpt again.","編集する区間を選び直してください。","请重新选择片段。"],"파형을 만들고 있어요…":["Building the waveform…","波形を作成中…","正在生成波形…"],"시작 위치":["Start position","開始位置","起点"],"끝 위치":["End position","終了位置","终点"],"시작 (초)":["Start (s)","開始（秒）","开始（秒）"],"끝 (초)":["End (s)","終了（秒）","结束（秒）"],"시작과 끝을 부드럽게":["Fade in and out","フェードイン・アウト","淡入淡出"],"양 끝을 끌어 길이를 바꾸거나 가운데를 밀어 구간을 옮기세요. 최대 90초까지 담을 수 있어요.":["Drag the ends to trim or slide the middle to move the selection. Choose up to 90 seconds.","両端をドラッグして長さを変え、中央をスライドして位置を移動します。最長90秒です。","拖动两端调整时长，拖动中间平移选段。最长 90 秒。"],"구간 적용":["Apply clip","区間を適用","使用片段"],"음악 구간 편집":["Trim audio","音楽の区間編集","编辑音乐片段"],"구간 듣기":["Listen","区間を聴く","试听片段"],"구간을 재생하지 못했어요. 다른 브라우저로 시도해 주세요.":["Can’t play this excerpt. Try a different browser.","この区間を再生できません。別のブラウザをお試しください。","无法播放此片段，请尝试其他浏览器。"],"선택한 구간을 레코드에 담았어요.":["Added the selected clip to your record.","選んだ区間をレコードに追加しました。","已将选段加入唱片。"],"카메라":["Camera","カメラ","相机"],"편집 영역 펼치기":["Expand editor","編集エリアを広げる","展开编辑区"],"레코드 크게 보기":["Show full record","レコードを大きく表示","放大唱片"],"스티커":["Stickers","ステッカー","贴纸"],"두근두근":["Sweetheart","ときめき","心动"],"스마일 꽃":["Happy daisy","スマイルフラワー","微笑花"],"카세트테이프":["Cassette","カセットテープ","磁带"],"유성":["Shooting star","流れ星","流星"],"체리 두 알":["Cherries","さくらんぼ","樱桃"],"인스턴트 카메라":["Instant camera","インスタントカメラ","拍立得"],"별이 빛나는 밤":["Starry night","星降る夜","星夜"],"무지개":["Rainbow","虹","彩虹"],"파란 행성":["Blue planet","青い惑星","蓝色星球"],"작은 레코드":["Mini record","ミニレコード","迷你唱片"],"행운의 클로버":["Lucky clover","幸せのクローバー","幸运草"],"행복한 태양":["Sunny day","にっこり太陽","笑脸太阳"],"커버 스티커":["Cover stickers","カバーのステッカー","封面贴纸"],"스티커 위치 조정":["Move stickers with arrow keys","矢印キーでステッカーを移動","用方向键移动贴纸"],"다음 스티커 선택":["Select next sticker","次のステッカーを選択","选择下一张贴纸"],"맨 앞으로":["Bring to front","最前面へ","置于顶层"],"한 번 눌러 붙이고 끌어서 옮겨요. 두 손가락으로 크기와 각도를 바꿀 수 있어요.":["Tap to add, then drag to move. Pinch and twist with two fingers to resize and rotate.","タップで貼り、ドラッグで移動。2本の指でサイズと角度を調整できます。","点按添加，拖动移位。用双指缩放或旋转。"],"모두 떼기":["Remove all","すべてはがす","全部移除"],"스티커 적용":["Apply stickers","貼り付ける","应用贴纸"],"선택 안 함":["None selected","選択なし","未选择"],"3초 후 시작":["Start in 3s","3秒後に開始","3 秒后开始"],"목소리":["Voice","声の音量","人声音量"],"배경 음악 선택":["Choose backing track","BGMを選択","选择背景音乐"],"음악 크기":["Music level","音楽の音量","音乐音量"],"말할 때 음악 줄이기":["Lower music while I speak","話している間は音楽を小さく","说话时调低音乐"],"녹음 확인":["Review take","録音を確認","试听录音"],"녹음 대기":["Ready","録音待機中","准备录音"],"녹음 중":["Recording","録音中","正在录音"],"잠시 후 녹음":["Get ready","もうすぐ録音","即将录音"],"이어 녹음":["Resume","録音を再開","继续录音"],"90초 이하의 녹음을 골라 주세요. 더 긴 파일은 음악 올리기에서 편집할 수 있어요.":["Pick a recording up to 90 seconds long. To trim a longer file, use Upload music.","90秒以内の録音を選んでください。長い録音は音楽のアップロードから編集できます。","请选择不超过 90 秒的录音。更长的录音可通过上传音乐进行剪辑。"],"크게 쓰기":["Focus mode","大きく書く","专注写信"],"손그림 우표":["Draw a stamp","手描き切手","手绘邮票"],"손그림 우표 붙이기":["Show hand-drawn stamp","手描き切手を貼る","贴上手绘邮票"],"링크에 담기에는 내용이 많아요":["Too much detail for a link","リンクに収まりません","内容超出链接容量"],"그림과 편지를 그대로 보낼 수 있도록 음악 엽서 파일로 저장해 주세요.":["Save a postcard file to keep the full drawing and letter together.","手描きの絵も手紙もそのまま届けるには、音楽カードのファイルを保存してください。","请保存音乐卡片文件，以完整保留手绘图案与信件。"],"주소에는 이름과 손그림, 편지가 들어 있어요. 링크나 QR을 가진 누구나 볼 수 있어요.":["Anyone with the link or QR code can see the names, drawing and letter.","リンクやQRコードを持つ人は誰でも名前、絵、手紙を見ることができます。","任何拥有链接或二维码的人都可以查看姓名、手绘图案和信件。"],"만년필":["Ink","インク","墨黑"],"다홍":["Vermilion","朱色","朱红"],"바다색":["Ocean","海色","海蓝"],"풀잎":["Leaf green","若葉色","草绿"],"골드":["Gold","ゴールド","金色"],"포도색":["Grape","ぶどう色","葡萄紫"],"지우개":["Eraser","消しゴム","橡皮擦"],"가늘게":["Fine","細い","细"],"보통 굵기":["Medium","普通","中"],"굵게":["Bold","太い","粗"],"손그림 그리는 칸":["Stamp drawing pad","切手のお絵描き欄","邮票绘图区"],"펜 굵기":["Pen thickness","ペンの太さ","笔触粗细"],"모두 지우기":["Clear drawing","すべて消す","清空画布"],"펜 색상":["Pen color","ペンの色","画笔颜色"],"하트 넣기":["Add heart","ハートを追加","添加爱心"],"별 넣기":["Add star","星を追加","添加星星"],"손가락으로 그림을 그려 보세요. 우표도 편지와 함께 전달돼요.":["Draw with your finger. The stamp travels with your letter.","指で描いてください。手紙と一緒に切手も届きます。","用手指绘画，邮票会随信一起送达。"],"사진 우표로":["Use photo","写真に戻す","用照片"],"우표 붙이기":["Add stamp","切手を貼る","贴上邮票"],"우표가 가득 찼어요. 이전 선을 지우고 다시 그려 주세요.":["Stamp is full. Undo a stroke to keep drawing.","切手がいっぱいです。線を元に戻してから描いてください。","邮票已满，请撤销一笔后继续绘画。"],"글자 작게":["Smaller text","文字を小さく","缩小文字"],"글자 크게":["Larger text","文字を大きく","放大文字"],"편지 인쇄 미리보기":["Letter print preview","手紙の印刷プレビュー","信件打印预览"],"쓰기 완료":["Done","完了","写好了"],"이어 쓰기":["Edit","続けて書く","继续写"],"인쇄 보기":["Preview","印刷表示","看预览"],"편지 쓰기":["Write letter","手紙を書く","写信"],"답장":["Reply","返信","回信"],"답장 내용":["Your reply","返信の本文","回信内容"],"이 노래를 들으니 떠오르는 이야기가 있나요?":["What did this song bring to mind?","この曲を聴いて、何を思い出しましたか？","这首歌让你想起了什么？"],"받은 커버와 음악으로 답장을 만들어요. 이 화면을 벗어나면 답장 초안은 사라져요.":["Reply with the same cover and music. This draft lasts only until you leave the page.","届いたカバーと音楽で返信します。このページを離れると返信の下書きは消えます。","沿用收到的封面与音乐。离开此页面后，回信草稿将消失。"],"답장 링크 만들기":["Create reply link","返信リンクを作成","创建回信链接"],"음악으로 답장하기":["Reply with music","音楽で返信","用音乐回信"],"링크를 만들 수 있도록 답장을 조금 줄여 주세요.":["Shorten your reply to fit the link.","リンクに収まるよう返信を少し短くしてください。","请稍微缩短回信以生成链接。"],"공유":["Share","共有","分享"],"자동으로 전송되지 않아요. 링크를 가진 사람은 누구나 답장을 읽을 수 있으니 받는 사람에게만 전달하세요.":["The reply hasn't been sent. Anyone with this link can read it. Share it only with the recipient.","まだ送信されていません。リンクを知る人は誰でも返信を読めるので、相手にだけ共有してください。","回复尚未发送。任何拥有链接的人都可查看，请只发给收信人。"],"답장 링크":["Reply link","返信リンク","回信链接"],"답장 수정하기":["Edit reply","返信を編集","修改回信"],"답장 링크가 준비됐어요":["Reply link ready","返信リンクができました","回信链接已生成"],"QR 카드 모양":["QR card layout","QRカードの形","二维码卡片版式"],"티켓":["Ticket","チケット","票券"],"QR만":["QR only","QRのみ","仅二维码"],"카드 공유":["Share card","カードを共有","分享卡片"],"QR 크게 보기":["Enlarge QR","QRを拡大","放大二维码"],"카드 보기":["Show card","カードを表示","查看卡片"],"손끝으로 꾸미고, 음악으로 답장해요":["Decorate your record and reply with music","指先で飾って、音楽でお返事","指尖装饰，用音乐回信"],"휴대폰 아래쪽에서 편집 탭을 바꾸고 앨범을 옆으로 쓸어 뒤집어 보세요.":["Switch tabs at the bottom of your phone and swipe across the sleeve to flip it.","スマホの下部でタブを切り替え、ジャケットを横にスワイプして裏返せます。","在手机底部切换编辑选项卡，左右滑动封套即可翻面。"],"커버에 스티커를 붙이고 두 손가락으로 돌리거나 크기를 바꿔 보세요.":["Add stickers to your cover. Use two fingers to resize and rotate them.","カバーにステッカーを貼り、2本の指で回転やサイズ変更ができます。","在封面上贴上贴纸，用两根手指旋转或调整大小。"],"녹음을 잠시 멈췄다가 이어서 녹음하고, 말하는 동안 반주를 자동으로 낮출 수 있어요.":["Pause and resume recording. The backing track can get quieter automatically while you speak.","録音の一時停止と再開に対応。話している間だけ伴奏の音量を自動で下げられます。","录音时可以暂停和继续，还能在说话时自动降低伴奏音量。"],"큰 화면에서 편지를 쓰고 직접 그린 우표를 붙여 보세요.":["Write in full screen and draw a stamp for your letter.","全画面で手紙を書いて、自分で描いた切手を貼りましょう。","全屏写信，贴上自己画的邮票。"],"QR을 티켓, 세로 스토리, 정사각형으로 저장하고 받은 링크에서 음악 답장을 만들 수 있어요.":["Save your QR as a ticket, vertical story or square. Open a letter link to reply with music.","QRをチケット、縦長のストーリー、正方形で保存。届いたリンクから音楽で返信できます。","可将二维码保存为票券、竖版故事或正方形，打开收到的链接即可用音乐回信。"],"손으로 꾸미기":["Make it yours","手描きでアレンジ","动手装饰"],"커버에서 스티커를 붙이고 두 손가락으로 크기와 각도를 바꿔 보세요. 편지에서 크게 쓰기를 열거나 손그림 우표를 그릴 수 있어요.":["Add a sticker on the cover, then pinch or twist with two fingers. Open the letter tab to write in full screen or draw your own stamp.","カバーにステッカーを貼り、2本の指で大きさや角度を調整します。手紙のタブでは全画面で書いたり、手描きの切手を作ったりできます。","在封面贴上贴纸，用双指调整大小和角度。在信件选项卡中可以全屏写信或手绘邮票。"],"링크로 답장하기":["Reply with a link","リンクで返信する","通过链接回信"],"기본 커버와 음악으로 만든 링크를 열고 답장을 누르세요. 답장 링크를 복사하거나 직접 공유하면 돼요. 주소를 아는 사람은 누구나 편지를 읽을 수 있어요.":["Open a letter link made with built-in artwork and music, then tap Reply. Copy or share your reply link yourself. Anyone with the address can read the letter.","内蔵のカバーと音楽で作ったリンクを開き、返信をタップします。返信リンクはご自身でコピーまたは共有してください。リンクを知っている人なら誰でも手紙を読めます。","打开用内置封面和音乐制作的信件链接，点按回复。请自行复制或分享回信链接。任何获得链接的人都可以阅读信件。"],"감상실 열기":["Open listening room","リスニングルームを開く","打开听歌室"],"감상실":["Listen","試聴室","听歌室"],"10초 뒤로":["Back 10 seconds","10秒戻る","后退10秒"],"10초 앞으로":["Forward 10 seconds","10秒進む","前进10秒"],"턴테이블":["Turntable","ターンテーブル","唱机"],"화면 바꾸기":["Switch view","表示の切り替え","切换视图"],"레코드를 돌려 원하는 부분을 찾아보세요.":["Spin the record to find your favorite part.","レコードを回して聴きたい場所を探せます。","转动唱片，跳到想听的位置。"],"콜라주":["Collage","コラージュ","拼贴"],"사진 콜라주":["Photo collage","写真コラージュ","照片拼贴"],"사진 배치":["Photo layout","写真の配置","照片布局"],"두 장 나란히":["Side by side","左右に2枚","左右两张"],"두 장 위아래":["Stacked","上下に2枚","上下两张"],"세 장 모아보기":["Triptych","3枚組み","三张组合"],"네 장 격자":["Four squares","4枚のグリッド","四宫格"],"세로 세 장":["Three strips","縦長3枚","三条竖幅"],"칸을 누르고 아래에서 사진을 고르세요. 드래그하거나 두 손가락으로 확대할 수 있어요.":["Tap a frame, then choose a photo below. Drag to move or pinch to zoom.","枠を選んで下から写真を選択。ドラッグで移動、ピンチで拡大できます。","点按相框后在下方选择照片。拖动可移动，双指缩放。"],"선택한 사진":["Selected photo","選択した写真","已选照片"],"사진 바꾸기":["Change photo","写真を変更","更换照片"],"간격":["Gap","間隔","间距"],"여백 색":["Border color","余白の色","边框颜色"],"다음 칸과 교환":["Swap with next","次の枠と入れ替え","与下一格交换"],"콜라주 적용":["Apply collage","コラージュを適用","应用拼贴"],"내 사진이 있어요. 완성하면 엽서 파일로 공유하세요.":["Personal photos included. Share the result as a postcard file.","自分の写真が含まれます。はがきファイルで共有してください。","含有私人照片，请通过明信片文件分享。"],"사진을 준비하고 있어요…":["Preparing photos…","写真を準備中…","正在准备照片…"],"사진을 한 번에 4장까지 골라 주세요.":["Choose up to four photos at once.","写真は一度に4枚まで選べます。","一次最多选择4张照片。"],"크림":["Cream","クリーム","奶油色"],"검정":["Black","ブラック","黑色"],"살구":["Apricot","アプリコット","杏色"],"사진 위치와 확대":["Position and zoom","写真の位置と拡大","照片位置与缩放"],"처음부터":["Reset","最初から","重置"],"사진을 넣었어요.":["Photos added.","写真を追加しました。","已添加照片。"],"노래에 맞춰 읽기":["Read in sync","曲に合わせて読む","随歌阅读"],"직접 맞춤":["Manual","手動","手动"],"자동":["Auto","自動","自动"],"꺼짐":["Off","オフ","关闭"],"자동 배치":["Auto timing","自動設定","自动分配"],"다음 줄 맞추기":["Mark next line","次の行に合わせる","标记下一行"],"처음으로":["Restart","最初へ","回到开头"],"동기화 끄기":["Turn off","同期をオフ","关闭同步"],"이대로 적용":["Apply","適用","应用"],"마지막 줄이에요. 다시 맞추려면 자동 배치를 누르세요.":["Last line. Choose Auto timing to start over.","最後の行です。やり直すには自動設定を押します。","已到最后一行，点按自动分配可重新开始。"],"재생하면서 다음 문장이 시작될 때마다 버튼을 누르세요.":["Play the track and tap Mark next line as each new line begins.","曲を再生し、次の行が始まるたびにボタンを押します。","播放音乐，每当下一行开始时点按标记下一行。"],"글이나 음악을 바꾸면 타이밍은 자동으로 다시 맞춰져요.":["Changing the letter or music resets the timing to Auto.","文章や音楽を変えるとタイミングは自動設定に戻ります。","更改信件或音乐后会自动重新分配时间。"],"줄을 누르면 그 위치부터 들어요.":["Tap a line to listen from there.","行を押すとその位置から聴けます。","点按某行即可从此处开始播放。"],"줄 시작 시각":["Line start","行の開始位置","行开始时间"],"조금 더 뒤에서 눌러 주세요.":["Tap a little later.","もう少し後で押してください。","请稍后再点按。"],"시간을 앞당기기":["Move earlier","少し早く","提前"],"시간을 늦추기":["Move later","少し遅く","推迟"],"함께 읽기":["Follow","一緒に読む","跟读"],"한 줄씩 듣기":["Follow along","一行ずつ聴く","逐行收听"],"먼저 편지 내용을 입력해 주세요.":["Write a letter first.","先に手紙を書いてください。","请先写下信件内容。"],"첫 줄은 곡이 시작될 때 보여요.":["The first line appears when the track starts.","曲が始まると最初の行が表示されます。","第一行在音乐开始时显示。"],"곡이 끝나기 전에 남은 줄을 맞출 시간을 남겨 주세요.":["Leave some time at the end for the remaining lines.","残りの行のために曲の最後に時間を残してください。","请在音乐结束前为其余行留出时间。"],"제목이나 곡 이름 검색":["Search titles or songs","タイトルや曲名で検索","搜索标题或曲名"],"보관함 정렬":["Sort records","レコードの並べ替え","排列唱片"],"최근 저장순":["Newest first","新しい順","最近保存"],"오래된 순":["Oldest first","古い順","最早保存"],"제목순":["Title","タイトル順","按标题"],"좋아요":["Liked","お気に入り","喜欢"],"휴지통":["Trash","ごみ箱","回收站"],"검색어 지우기":["Clear search","検索をクリア","清空搜索"],"목록으로 보기":["List view","リスト表示","列表视图"],"격자로 보기":["Grid view","グリッド表示","网格视图"],"좋아요 표시":["Like","お気に入りに追加","标为喜欢"],"좋아요 취소":["Unlike","お気に入りから外す","取消喜欢"],"편집 중":["Editing","編集中","编辑中"],"미리 듣기 닫기":["Close player","試聴を閉じる","关闭试听"],"다시 듣기":["Play again","もう一度聴く","再次播放"],"휴지통으로":["Move to trash","ごみ箱へ","移到回收站"],"복구":["Restore","復元","恢复"],"영구 삭제":["Delete forever","完全に削除","永久删除"],"휴지통으로 옮길까요?":["Move to trash?","ごみ箱に移動しますか？","移到回收站？"],"휴지통에서 다시 복구할 수 있어요.":["You can restore this record from the trash.","ごみ箱から復元できます。","可以从回收站恢复这张唱片。"],"영구 삭제할까요?":["Permanently delete this record?","完全に削除しますか？","永久删除这张唱片？"],"이 기기의 보관함에서 사진, 음성과 편지가 삭제됩니다. 이 작업은 되돌릴 수 없어요.":["This deletes the saved photos, audio and letter from this library. This cannot be undone.","この端末のライブラリから写真、音声、手紙を削除します。元に戻せません。","将从本机收藏中删除照片、音频和信件。此操作无法撤销。"],"휴지통의 레코드는 영구 삭제하기 전까지 이 브라우저에 남습니다.":["Records in the trash remain in this browser until you delete them permanently.","ごみ箱のレコードは完全に削除するまでこのブラウザに残ります。","回收站里的唱片会保留在此浏览器中，直至永久删除。"],"좋아요를 누른 레코드가 없어요":["No likes yet","お気に入りはまだありません","还没有喜欢的唱片"],"하트를 누르면 이곳에 모여요.":["Tap a heart to keep a record here.","ハートを押すとここに表示されます。","点按爱心即可收藏唱片。"],"휴지통이 비어 있어요":["Trash is empty","ごみ箱は空です","回收站是空的"],"검색 결과가 없어요":["No matches","検索結果がありません","没有匹配的结果"],"다른 제목이나 곡 이름을 입력해 보세요.":["Try another title or song.","別のタイトルや曲名を入力してください。","请尝试其他标题或曲名。"],"내 레코드에서 복구했어요.":["Restored to My records.","マイレコードに復元しました。","已恢复到我的唱片。"],"미리 듣기는 원고를 바꾸지 않아요.":["Listening leaves your draft unchanged.","試聴しても下書きは変わりません。","试听不会更改草稿。"],"휴지통으로 옮겼어요.":["Moved to trash.","ごみ箱に移動しました。","已移到回收站。"],"검색 결과":["Search results","検索結果","搜索结果"],"레코드 분류":["Record filters","レコードの絞り込み","筛选唱片"],"선물 포장":["Gift wrap","ラッピング","礼物包装"],"봉투 겉말을 포함한 편지 전체가 주소에 담겨요. 링크나 QR을 가진 누구나 열 수 있어요.":["The address contains the letter and the note on the envelope. Anyone with the link or QR can read them.","封筒のひと言と手紙はリンクに含まれます。リンクやQRを知っている人は誰でも読めます。","链接中含有信封寄语及完整信件。任何获得链接或二维码的人都能阅读。"],"봉투 다시 보기":["View envelope again","封筒をもう一度見る","再次查看信封"],"포장 바꾸기":["Edit wrapping","ラッピングを変更","更换包装"],"편지 봉투":["Envelope","封筒","信封"],"봉투 색":["Envelope color","封筒の色","信封颜色"],"봉인 스티커":["Seal","封かんシール","封口贴"],"포장 미리보기":["Preview wrapping","ラッピングのプレビュー","预览包装"],"레코드 봉인":["Vinyl seal","レコード","唱片封口"],"하트 봉인":["Heart seal","ハート","爱心封口"],"별 봉인":["Star seal","星","星星封口"],"꽃 봉인":["Flower seal","花","花朵封口"],"바닐라":["Vanilla","バニラ","香草白"],"장미":["Rose","ローズ","玫瑰粉"],"하늘":["Sky","空色","天空蓝"],"숲":["Forest","森","森林绿"],"봉투에 쓸 한마디":["A note on the envelope","封筒にひと言","信封寄语"],"한 곡에 담아 보내는 마음":["A little something for you","一曲に込めた気持ち","一首歌里的心意"],"열고 음악 듣기":["Open with music","音楽と一緒に開く","打开并播放"],"소리 없이 열기":["Open quietly","音を出さずに開く","静音打开"],"포장 안 함":["No envelope","包装なし","不包装"],"포장하기":["Wrap letter","包む","包装信件"],"봉투를 누르면 열리는 모습을 볼 수 있어요.":["Tap the envelope to see it open.","封筒を押すと開き方を確認できます。","点按信封可预览打开效果。"],"링크와 음악 엽서 파일에 적용돼요.":["Included in the link and postcard file.","リンクとはがきファイルに反映されます。","将应用于链接和明信片文件。"],"음악 편지가 도착했어요.":["A musical letter for you.","音楽の手紙が届きました。","你收到了一封音乐信。"],"봉투 열기":["Open envelope","封筒を開く","打开信封"],"봉투 열고 닫기":["Open or close the envelope","封筒を開閉","打开或合上信封"],"포장됨":["Wrapped","包装済み","已包装"],"노래에 맞춰 한 줄씩 열리는 편지":["A letter that unfolds with the music","音楽に合わせて一行ずつ届く手紙","随音乐逐行展开的信"],"헤드폰을 눌러 감상실을 열고 턴테이블과 커버, 편지를 오가며 들어 보세요.":["Tap the headphones to listen with the turntable, cover or letter in view.","ヘッドホンを押すと、ターンテーブル、ジャケット、手紙を切り替えながら聴けます。","轻点耳机进入聆听室，边听边切换唱机、封面和信件。"],"사진을 네 장까지 골라 한 장의 커버로 만들고 손끝으로 구도를 맞출 수 있어요.":["Combine up to four photos on a cover and frame each by touch.","写真を最大4枚まで組み合わせ、指先で構図を調整できます。","最多可用四张照片拼成封面，动动手指即可调整构图。"],"노래를 들으며 다음 줄이 나올 순간을 짚어 보세요. 자동으로 맞춰도 돼요.":["Tap to time the next line as you listen, or use automatic timing.","曲を聴きながら次の行を出すタイミングをタップ。自動でも合わせられます。","听歌时轻点即可设定下一行出现的时间，也可以自动分配。"],"내 레코드에서 곡을 미리 듣고, 좋아요로 모아 보고, 휴지통에서 복구할 수 있어요.":["Preview saved records, browse favorites and restore records from the trash.","保存したレコードを試聴し、お気に入りをまとめたり、ゴミ箱から戻したりできます。","在我的唱片里试听、查看收藏，或从回收站恢复唱片。"],"봉투 색과 봉인 스티커를 고르고 열기 전에 보일 한마디를 남겨 보세요.":["Choose an envelope color and seal, then leave a note for the outside.","封筒の色と封印シールを選び、開ける前に見える一言を添えましょう。","挑选信封颜色与封口贴，再写一句拆信前就能看到的话。"],"사진 여러 장을 한 표지에":["A cover with several photos","複数の写真を一つのジャケットに","用多张照片做封面"],"콜라주에서 사진을 두 장부터 네 장까지 골라 보세요. 칸을 누르고 사진을 끌거나 두 손가락으로 확대해요. 내 사진이 있으면 음악 엽서 파일로 보내세요.":["Pick two to four photos in Collage. Tap a frame, then drag or pinch to zoom. Send a music postcard file if you use your own photos.","コラージュで写真を2〜4枚選びます。枠を押してドラッグやピンチで調整できます。自分の写真を使う場合は音楽はがきファイルで送ってください。","在拼贴里选择两到四张照片。点选格子后拖动或双指缩放。使用自己的照片时，请发送音乐明信片文件。"],"음악과 함께 한 줄씩":["One line at a time","音楽と一緒に一行ずつ","跟着音乐逐行读"],"편지 탭에서 노래에 맞춰 읽기를 켜세요. 자동으로 나눈 줄을 듣고 싶은 순간에 맞춘 뒤 헤드폰을 눌러 감상실에서 확인해 보세요.":["Turn on synced reading in the Letter tab. Adjust when each line appears, then tap the headphones to preview it.","手紙タブで曲に合わせて読む機能をオンにします。各行の表示時間を調整し、ヘッドホンを押して確認しましょう。","在信件页开启同步阅读。调整各行出现的时间，轻点耳机即可试听。"],"열기 전에 보이는 한마디":["A note on the outside","開ける前の一言","拆信前的留言"],"선물 포장에서 색과 봉인을 골라요. 봉투에 쓴 말도 링크에 담겨요. 받는 사람은 봉투를 눌러 조용히 열거나 음악과 함께 열 수 있어요.":["Pick a color and seal in Gift wrap. The link includes the envelope note. Your recipient can tap the envelope to open quietly or choose to play the music.","ラッピングで色と封印を選びます。封筒の一言もリンクに含まれます。受け手は封筒を押して静かに開くか、音楽と一緒に開くかを選べます。","在礼物包装里选择颜色和封口贴。信封上的留言也会包含在链接里。收信人可以轻点信封静音打开，也可以伴着音乐拆信。"],"보관함에서 다시 찾기":["Find a saved record","保存したレコードを探す","查找已保存的唱片"],"제목이나 곡 이름으로 검색하고 재생 버튼으로 미리 들어 보세요. 휴지통에 넣은 레코드는 영구 삭제하기 전까지 이 브라우저에서 복구할 수 있어요.":["Search by title or track and tap play to preview. You can restore records from the trash in this browser until you delete them permanently.","タイトルや曲名で検索し、再生ボタンで試聴できます。ゴミ箱のレコードは完全に削除するまでこのブラウザで復元できます。","按标题或曲名搜索，轻点播放按钮试听。彻底删除前，可以在此浏览器中从回收站恢复唱片。"],"빈칸의 사진을 다시 누르거나 다른 사진으로 바꿔 주세요.":["Tap the photo for the empty frame to retry, or choose another photo.","空いた枠の写真をもう一度押すか、別の写真に変更してください。","再次轻点空白格的照片以重试，或选择其他照片。"],"스타일":["Styles","スタイル","样式"],"영화 필름":["Film","フィルム","胶片"],"오비트":["Orbit","オービット","轨道"],"에어메일":["Airmail","エアメール","航空信"],"세 컷":["Triptych","3コマ","三联画"],"매거진":["Magazine","雑誌","杂志"],"다음 스타일":["Next style","次のスタイル","下一款"],"이전 스타일":["Previous style","前のスタイル","上一款"],"커버 미리보기":["Cover preview","ジャケットのプレビュー","封面预览"],"커버 스타일":["Cover styles","ジャケットのスタイル","封面样式"],"글꼴과 글자 색도 맞추기":["Match type and color","書体と文字色も合わせる","同时匹配字体和文字颜色"],"누르면 원본":["Hold to compare","長押しで比較","按住对比"],"스타일 적용":["Apply style","適用する","应用样式"],"LP 꾸미기":["Customize LP","LPをカスタマイズ","设计唱片"],"재질과 라벨":["Finish and label","質感とラベル","材质与标签"],"단색":["Solid","単色","纯色"],"스플래터":["Splatter","スプラッター","泼墨"],"투톤":["Two-tone","ツートン","双色"],"마블":["Marble","マーブル","大理石"],"오로라":["Aurora","オーロラ","极光"],"클래식":["Classic","クラシック","经典"],"이름 각인":["Inscription","名入れ","刻字"],"회전 미리보기":["Preview spin","回転プレビュー","预览旋转"],"투명 PNG 저장":["Save transparent PNG","透過PNGを保存","保存透明 PNG"],"재질":["Finish","質感","材质"],"가운데 라벨":["Center label","センターラベル","中心标签"],"라벨에 넣을 이름":["Name on label","ラベルに入れる名前","标签上的名字"],"LP 적용":["Apply LP","LPを適用","应用唱片"],"믹스테이프":["Mixtape","ミックステープ","混音带"],"오리지널 음악을 두세 곡 이어 보세요.":["Blend two or three original tracks.","オリジナル曲を2〜3曲つなげます。","将两三首原创音乐串联起来。"],"선택한 구간을 다시 확인해 주세요.":["Check your selection.","選択範囲をご確認ください。","请检查选区。"],"없음":["Off","なし","无"],"곡마다":["Each clip","各曲","每首"],"겹쳐 듣기":["Crossfade","クロスフェード","交叉淡化"],"연결부 듣기":["Hear transition","つなぎを聴く","试听过渡"],"이어 붙이기":["Use mix","つなげる","应用混音"],"곡을 눌러 구간을 고르세요. 겹쳐 듣기를 늘리면 두 곡이 천천히 섞여요.":["Tap a track to choose a section. A longer crossfade blends tracks more gradually.","曲をタップして区間を選択。クロスフェードを長くすると曲がゆっくり混ざります。","轻点曲目选择片段。淡化时间越长，两首歌衔接得越缓。"],"앞으로 이동":["Move up","前に移動","前移"],"뒤로 이동":["Move down","後ろに移動","后移"],"목록에서 빼기":["Remove track","曲を外す","移除曲目"],"세 번째 곡 추가":["Add a third track","3曲目を追加","添加第三首"],"선택한 구간을 잇고 있어요…":["Mixing your clips…","曲をつないでいます…","正在合并片段…"],"재생을 다시 눌러 주세요.":["Tap play again.","もう一度再生を押してください。","请再点一次播放。"],"한 줄씩 편지 영상 만들기":["Make a line-by-line video","一行ずつ手紙動画にする","制作逐行书信视频"],"편지를 한 줄씩 영상에 표시":["Show each line in the video","手紙を一行ずつ動画に表示","视频中逐行显示信件"],"편지 한 줄을 이미지에 표시":["Add a line to the image","手紙の一行を画像に表示","为图片添加一行信文"],"영상 길이에 맞춤":["Fit all lines","全行を収める","适应视频时长"],"원곡 타이밍":["Song timing","曲のタイミング","原曲时间点"],"선택한 구간에 해당하는 문장만 나와요.":["Only lines timed to this excerpt will appear.","選んだ区間に対応する行だけを表示します。","只显示与所选片段同步的句子。"],"영상에 편지 본문 전체가 나와요.":["The video includes your entire message.","動画に手紙の本文全体が入ります。","视频会显示信件全文。"],"선택한 문장과 앞면만 담아요. 소리는 포함되지 않아요.":["Includes the selected line and front cover without sound.","選んだ一行と表紙だけを収めます。音声は入りません。","只包含所选句子和封面，没有声音。"],"영상 미리보기 위치":["Video preview position","動画のプレビュー位置","视频预览位置"],"이전 문장":["Previous line","前の行","上一句"],"다음 문장":["Next line","次の行","下一句"],"미리보기 확대":["Enlarge preview","プレビューを拡大","放大预览"],"받은 편지함":["Inbox","受信箱","收件箱"],"우편함에 저장":["Save to inbox","受信箱に保存","保存到收件箱"],"이 브라우저에 보관했어요. 책갈피를 다시 누르면 우편함이 열려요.":["Saved in this browser. Tap the bookmark again to open your inbox.","このブラウザに保存しました。しおりをもう一度押すと受信箱が開きます。","已保存到此浏览器。再次轻点书签即可打开收件箱。"],"우편함을 사용할 수 없어요. 음악 엽서를 파일로 저장해 주세요.":["Inbox unavailable. Save your music card as a file.","受信箱を利用できません。音楽カードをファイルとして保存してください。","收件箱不可用。请将音乐卡片保存为文件。"],"이름, 제목, 곡 검색":["Name, title or track","名前、題名、曲を検索","搜索姓名、标题或曲目"],"링크와 표지는 이 브라우저에만 저장돼요. 브라우저 데이터를 지우면 사라져요. 링크를 가진 사람은 누구나 편지를 열 수 있어요.":["Links and covers stay in this browser until you clear its data. Anyone with a link can read that letter.","リンクと表紙はこのブラウザのみに保存され、データを消去すると消えます。リンクがあれば誰でも手紙を読めます。","链接和封面只保存在此浏览器中，清除浏览器数据后会消失。任何获得链接的人都能打开信件。"],"우편함에서 삭제":["Remove from inbox","受信箱から削除","从收件箱删除"],"검색 결과가 없어요.":["No matches.","見つかりません。","未找到匹配项。"],"아직 보관한 편지가 없어요.":["No saved letters yet","保存した手紙はまだありません。","还没有保存的信件。"],"받은 링크에서 책갈피를 누르면 여기서 다시 열 수 있어요.":["Tap the bookmark on a letter link to find it here later.","届いたリンクのしおりを押すと、ここからもう一度開けます。","在收到的链接中轻点书签，即可在这里再次打开。"],"전체 보기":["Show all","すべて表示","查看全部"],"우편함에서 지웠어요.":["Removed from inbox.","受信箱から削除しました。","已从收件箱删除。"],"초안을 저장하지 못했어요. 현재 작업을 먼저 파일로 내보내 주세요.":["Couldn’t save the draft. Export your work to a file first.","下書きを保存できません。先に作業内容を書き出してください。","无法保存草稿。请先将当前作品导出为文件。"],"세 곡을 잇고, 한 줄씩 건네요":["Three tracks, one line at a time","3曲をつなぎ、一行ずつ届ける","串起三首歌，逐行传递心意"],"여덟 가지 커버를 옆으로 넘기고 꾹 눌러 원본과 비교하세요.":["Swipe through eight covers. Hold to compare with the original.","8種類の表紙をスワイプし、長押しで元の表紙と比べましょう。","滑动浏览八种封面，长按与原图比较。"],"LP에 오로라나 마블 무늬를 입히고 가운데에 사진이나 이름을 넣어 보세요.":["Try an aurora or marble finish and put a photo or name on the label.","レコードにオーロラやマーブルの模様を付け、中央に写真や名前を入れられます。","让唱片呈现极光或大理石纹理，在中心添加照片或名字。"],"믹스테이프에 두세 곡을 이어 붙이고 곡이 바뀌는 부분만 먼저 들어 보세요.":["Mix two or three tracks and preview just the transitions.","2〜3曲をつないで、切り替わる部分だけ試聴できます。","把两三首歌串成混音带，可以先试听衔接部分。"],"편지 한 줄을 포스터에 넣거나 음악에 맞춰 문장이 바뀌는 영상을 만들 수 있어요.":["Print a line on a poster or time your message to music in a video.","手紙の一行をポスターに載せたり、音楽に合わせて文章が変わる動画を作ったりできます。","把一句话印在海报上，或制作文字随音乐变化的视频。"],"받은 링크의 책갈피를 누르면 받은 편지함에서 다시 찾아 읽을 수 있어요.":["Bookmark a letter link to open it again from your inbox.","届いたリンクのしおりを押すと、受信箱から読み返せます。","点按来信链接中的书签，即可在收件箱里重读。"],"커버와 LP를 한 세트로":["Match your cover and vinyl","表紙とレコードをセットで","搭配封面与唱片"],"스타일에서 표지를 넘겨 보고 LP 꾸미기에서 재질과 라벨을 골라요. 각인한 이름은 이미지와 링크에도 들어가요.":["Browse covers in Styles and pick a finish and label in Vinyl. Your engraved name appears in images and links too.","スタイルで表紙をめくり、レコードの質感とラベルを選びます。刻印した名前は画像やリンクにも含まれます。","在样式中浏览封面，再选择唱片材质和标签。刻印的名字也会包含在图片和链接中。"],"나만의 믹스테이프":["Your own mixtape","自分だけのミックステープ","专属混音带"],"음악 탭에서 내장 곡을 두세 개 골라요. 곡마다 시작 위치를 정하고 길이와 겹치는 초 수를 고른 뒤 연결부를 들어 보세요.":["Pick two or three built-in tracks under Music. Set each start point, choose length and overlap, then preview the transitions.","音楽タブで内蔵曲を2〜3曲選びます。各曲の開始位置、長さ、重ねる秒数を指定し、つなぎ目を聴きましょう。","在音乐中选择两三首内置曲目，分别设定起点，再选择时长及重叠秒数，试听衔接效果。"],"편지로 만든 포스터와 영상":["Letter posters and videos","手紙のポスターと動画","书信海报与视频"],"편지 탭에서 한 줄씩 편지 영상 만들기를 누르세요. 원곡 타이밍은 읽기 설정을 따라요. 이미지에서는 화살표로 담을 문장만 골라요.":["Start a line-by-line video in Letter. Song timing follows your reading cues. For images, use the arrows to select one line.","手紙タブから一行ずつ動画にできます。曲のタイミングは読む設定に従います。画像では矢印で一行を選びます。","在信件中制作逐行视频。原曲时间点沿用阅读设置。在图片中可用箭头选择一句。"],"받은 음악 편지 모으기":["Keep letters you receive","届いた音楽の手紙を集める","收藏收到的音乐信件"],"받은 링크 위쪽의 책갈피를 누르세요. 이 브라우저의 받은 편지함에 보관돼요. 메뉴나 내 레코드에서 찾거나 지울 수 있어요.":["Tap the bookmark above a letter to keep it in this browser. Open Inbox from the menu or My Records to find or remove it.","届いたリンク上部のしおりを押すと、このブラウザの受信箱に保存されます。メニューやマイレコードから検索、削除できます。","轻点来信链接上方的书签即可保存在本浏览器的收件箱。从菜单或我的唱片中查找或删除。"],"빠른 도구":["Quick tools","クイックツール","快捷工具"],"도구":["Tools","ツール","工具"],"자주 쓰는 도구":["Favorites","よく使うツール","常用工具"],"작업대 색상":["Desk color","作業台の色","工作台颜色"],"살구빛":["Apricot","あんず","杏色"],"숲 그늘":["Grove","木陰","林荫"],"한밤":["Midnight","真夜中","午夜"],"도구와 작업대 설정은 이 브라우저에만 남아요. 완성한 편지에는 표시되지 않아요.":["Your tool and desk preferences stay in this browser and won’t appear in gifts.","ツールと作業台の設定はこのブラウザだけに保存され、手紙には表示されません。","工具及工作台设置仅保存在此浏览器中，不会出现在信件中。"],"고정 편집":["Edit pins","固定を編集","编辑固定项"],"도구 고정":["Pin tools","ツールを固定","固定工具"],"원하는 순서대로 네 개까지 눌러요. 한 번 더 누르면 빠져요.":["Tap up to four tools in order. Tap again to unpin.","好きな順で4つまで選びます。もう一度押すと外れます。","按顺序点选四个以内的工具。再次轻点即可取消。"],"네 개가 모두 찼어요. 고정한 도구를 눌러 자리를 비워 주세요.":["All four spots are full. Tap a pinned tool to free a spot.","4つとも選択済みです。固定したツールを押して空きを作ってください。","四个位置已满，请点按已固定的工具腾出位置。"],"이 브라우저에서 설정을 저장하지 못했어요.":["Couldn’t save preferences in this browser.","このブラウザに設定を保存できませんでした。","无法在此浏览器保存设置。"],"바로가기 추가":["Add shortcut","ショートカットを追加","添加快捷方式"],"보관과 확인":["Keep and review","保存と確認","收藏与检查"],"편지 영상":["Letter video","手紙動画","书信视频"],"완료":["Done","完了","完成"],"움직이는 커버":["Motion cover","動く表紙","动态封面"],"별똥별":["Stars","流れ星","流星"],"첫눈":["Snow","初雪","初雪"],"반딧불":["Fireflies","ホタル","萤火虫"],"꽃비":["Petals","花びら","花雨"],"소나기":["Rain","雨","阵雨"],"하트":["Hearts","ハート","爱心"],"양":["Amount","量","数量"],"속도":["Speed","速さ","速度"],"은은하게":["Soft","控えめ","轻柔"],"보통":["Normal","標準","标准"],"가득":["Full","たっぷり","丰富"],"느리게":["Slow","ゆっくり","慢"],"빠르게":["Fast","速く","快"],"효과 적용":["Apply effect","効果を適用","应用效果"],"필름 편지":["Photo reel","フィルム便り","相片信"],"사진 한 장 저장":["Save this frame","この一枚を保存","保存这张照片"],"필름 편지 보기":["Play photo reel","フィルムを見る","播放相片信"],"이전 사진":["Previous photo","前の写真","上一张"],"다음 사진":["Next photo","次の写真","下一张"],"옆으로 넘기거나 길게 눌러 잠시 멈춰요.":["Swipe to change photos. Hold to pause.","左右にスワイプで移動、長押しで一時停止。","左右滑动切换照片，长按暂停。"],"사진 빼기":["Remove photo","写真を外す","移除照片"],"사진 추가":["Add photo","写真を追加","添加照片"],"이 사진의 한마디":["Photo caption","写真の一言","照片寄语"],"비워 두면 앨범 제목이 나와요.":["Leave blank to use the album title","空欄ならアルバム名を表示","留空则显示专辑名称"],"인화지":["Print","印画紙","相纸"],"전면":["Full bleed","全面","全幅"],"필름 빼기":["Remove reel","フィルムを外す","移除相片信"],"필름 담기":["Add to letter","手紙に入れる","加入信件"],"내 사진은 음악 엽서 파일로 보낼 수 있어요.":["Send personal photos in the music card file.","自分の写真は音楽カードのファイルで送れます。","个人照片可通过音乐卡片文件发送。"],"곡이 바뀔 때 사진도 바뀌어요.":["Photos change with each track.","曲の切り替えに合わせて写真も変わります。","照片随曲目切换。"],"사진을 두 장부터 여섯 장까지 고르세요.":["Use two to six photos.","2〜6枚の写真を選びます。","请选择两到六张照片。"],"큰 사진을 끌어 구도를 맞춰요.":["Drag the large photo to frame it.","大きな写真をドラッグして構図を調整。","拖动大图调整构图。"],"사진을 불러오지 못했어요. 다른 사진으로 다시 시도해 주세요.":["Photo unavailable. Try a different one.","写真を読み込めませんでした。別の写真を選んでください。","无法载入照片，请更换照片。"],"사진은 여섯 장까지 고를 수 있어요.":["Select up to six photos.","写真は6枚まで選べます。","最多可选六张照片。"],"사진 용량이 커요. 크기를 줄여 주세요.":["This photo is too large. Use a smaller file.","写真が大きすぎます。サイズを小さくしてください。","照片过大，请缩小尺寸。"],"커버와 필름에는 기본 사진을 쓰고 음악은 내장 곡을 골라야 링크와 QR을 만들 수 있어요.":["Use built-in photos for the cover and reel and select built-in music to create a link or QR code.","リンクやQRの作成には、表紙とフィルムに内蔵写真を使い、内蔵曲を選んでください。","封面和相片信使用内置照片并搭配内置音乐，即可创建链接和二维码。"],"56MB 이하의 작업 파일을 열어 주세요.":["Open a project up to 56 MB.","56 MB以下のプロジェクトを開いてください。","请打开不超过 56 MB 的项目文件。"],"사운드 스튜디오":["Sound studio","サウンドスタジオ","声音工作室"],"포근한 LP":["Warm vinyl","温かいLP","温暖黑胶"],"고음을 부드럽게 낮추고 중저음을 살려요.":["Soften the highs and warm up the low mids.","高音を和らげて中低音を引き立てます。","柔化高音，突出中低音。"],"AM 라디오":["AM radio","AMラジオ","AM 电台"],"작은 라디오처럼 목소리가 가운데 모여요.":["Bring voices to the center like a pocket radio.","小さなラジオのように声を中央に集めます。","像小收音机一样将人声集中到中间。"],"또렷한 말":["Clear voice","くっきり声","清晰人声"],"낮은 울림을 줄여 말소리를 선명하게 해요.":["Reduce low rumbles to bring out speech.","低い響きを抑え、声を明瞭にします。","减弱低频轰鸣，使人声更清晰。"],"작은 극장":["Small hall","小劇場","小剧场"],"짧은 잔향이 좌우로 퍼져요.":["Add a short, wide room reverb.","短い残響が左右に広がります。","短暂的混响向两侧扩散。"],"테이프 에코":["Tape echo","テープエコー","磁带回声"],"메아리가 점점 멀어져요.":["Add a gently fading echo.","こだまが少しずつ遠ざかります。","回声渐渐远去。"],"깊은 저음":["Deep bass","深い低音","深沉低音"],"베이스와 킥에 무게를 더해요.":["Give bass and kick drums more weight.","ベースとキックに厚みを加えます。","增强贝斯和底鼓的厚度。"],"90초 안으로 구간을 잘라 주세요.":["Trim the track to 90 seconds or less.","90秒以内に切り取ってください。","请先将音频剪至 90 秒以内。"],"WAV 저장":["Save WAV","WAVを保存","保存 WAV"],"효과 강도":["Intensity","効果の強さ","效果强度"],"곡이나 구간을 바꾸면 효과가 꺼져요.":["Changing the track or clip clears the effect.","曲や区間を変えると効果は解除されます。","更换曲目或片段后，效果会关闭。"],"효과 빼기":["Remove effect","効果を外す","移除效果"],"소리 켜기":["Unmute","ミュート解除","取消静音"],"원본 듣는 중":["Original on","原音再生中","原声模式"],"원본 듣기":["Compare","原音を聴く","对比原声"],"소리를 다듬고 있어요…":["Processing sound…","音を調整しています…","正在处理声音…"],"이 곡에 효과를 적용하지 못했어요.":["Could not apply an effect to this track.","この曲に効果を適用できませんでした。","无法为这首曲子应用效果。"],"인화소":["Print shop","プリント工房","冲印室"],"접는 카드":["Folded card","二つ折り","折叠卡"],"입장권":["Tickets","チケット","入场券"],"필름 인화":["Photo prints","写真プリント","照片冲印"],"90 × 90 mm 카드 뒷면을 맞대어 접어요. 입장권 1장과 미니 LP 3장도 오려 보세요.":["Fold the card back to back to make a 90 × 90 mm square. Cut out one ticket and three mini records.","裏面を合わせて90 × 90 mmに折ります。チケット1枚とミニLP3枚も切り取れます。","将背面相对折成 90 × 90 毫米的卡片。还可以剪下 1 张入场券和 3 张迷你唱片。"],"180 × 56 mm 입장권 4장에 같은 편지를 담아요.":["Print four 180 × 56 mm tickets for the same letter.","同じ手紙のチケットを180 × 56 mmで4枚印刷します。","打印 4 张 180 × 56 毫米的入场券，使用同一封信。"],"56 × 70 mm 사진 6장과 입장권 1장이에요. 사진이 적으면 순서대로 반복해요.":["Six 56 × 70 mm prints and one ticket. Photos repeat in order to fill the sheet.","56 × 70 mmの写真6枚とチケット1枚。写真が足りない場合は順に繰り返します。","6 张 56 × 70 毫米照片和 1 张入场券。不足 6 张时按顺序重复。"],"먼저 필름 편지에 사진을 담아 주세요.":["Add photos to your film letter first.","まずフィルムレターに写真を入れてください。","请先在胶片信中添加照片。"],"QR을 찍으면 편지와 이름, 사진을 누구나 볼 수 있어요.":["Anyone who scans this code can see the letter, names and photos.","QRを読み取ると誰でも手紙、名前、写真を見ることができます。","任何人扫码均可看到信件、姓名和照片。"],"개인 파일이 든 편지는 QR 없이 인화해요.":["Letters with personal files print without a QR code.","個人ファイルを含む手紙はQRなしで印刷します。","包含个人文件的信件不印制二维码。"],"인화 미리보기":["Print preview","印刷プレビュー","打印预览"],"확대":["Zoom in","拡大","放大"],"축소":["Zoom out","縮小","缩小"],"필름 편지 만들기":["Make a film letter","フィルムレターを作る","制作胶片信"],"재단선":["Cut marks","裁ち線","裁切线"],"편지 QR":["Letter QR","手紙のQR","信件二维码"],"실제 크기 100%로 인쇄하세요.":["Print at actual size (100%).","実寸（100%）で印刷してください。","请按实际大小（100%）打印。"],"PDF 저장":["Save PDF","PDF保存","保存 PDF"],"내보내기로 돌아가기":["Back to export","書き出しに戻る","返回导出"],"PDF로 만들 수 없어요. PNG로 저장해 주세요.":["Could not create the PDF. Try saving a PNG.","PDFを作成できません。PNGで保存してください。","无法创建 PDF，请保存为 PNG。"],"필름 사진으로 영상 만들기":["Make a photo film","写真を動画にする","制作照片视频"],"사진과 한마디를 모두 담아요. 긴 영상은 사진이 천천히 넘어가요.":["Includes all photos and captions. Longer clips show each photo for longer.","写真とひとことをすべて含みます。長い動画ほどゆっくり切り替わります。","包含所有照片和寄语。视频越长，每张照片的停留时间越长。"],"필름을 켜면 이름과 편지 대신 사진과 한마디가 나와요.":["Shows your photos and captions. Names and the letter are left out.","写真とひとことを表示します。名前と手紙は含みません。","显示照片和寄语。姓名和信件正文将隐藏。"],"사진에 음악을 얹어 필름 편지로":["Make a film letter with photos and music","写真と音楽でフィルムレターを","用照片和音乐制作胶片信"],"화면 아래 도구에서 자주 쓰는 기능 네 개를 고정하고 작업대 색을 골라 보세요.":["Pin four favorites under Tools and choose your workspace color.","画面下のツールでよく使う機能を4つ固定し、作業台の色を選べます。","在底部工具中固定四个常用功能，选择工作台颜色。"],"커버 위로 꽃비가 내리거나 반딧불이 날도록 움직임과 양을 정해 보세요.":["Set the speed and density of falling petals or fireflies on the cover.","花びらや蛍の量と動きを調整できます。","调整封面上花瓣或萤火虫的飘动速度和数量。"],"사진 여섯 장까지 한마디씩 적어 음악에 맞춰 넘기고 영상으로 저장하세요.":["Caption up to six photos and save a video timed to your music.","最大6枚の写真にひとことを添え、音楽と一緒に動画で保存できます。","为最多六张照片添加寄语，跟随音乐翻页并保存为视频。"],"사운드 스튜디오에서 여섯 가지 음색을 원본과 비교하고 WAV로 저장할 수 있어요.":["Compare six effects with the original in Sound studio and save a WAV.","サウンドスタジオで6つの音色を原音と比べてWAVで保存できます。","在声音工作室中对比六种音色和原声，保存为 WAV。"],"인화소에서 접는 카드와 입장권, 사진을 A4로 만들고 편지 QR을 넣어 보세요.":["Make A4 cards, tickets or photo prints with an optional QR code.","プリント工房でカードやチケット、写真をA4にまとめ、手紙のQRも追加できます。","在冲印室把折叠卡、入场券和照片排成 A4 页面，还可以加上信件二维码。"],"내 손에 맞는 작업대":["Your workspace","自分だけの作業台","专属工作台"],"도구에서 고정 편집을 열어 자주 쓰는 기능을 네 개까지 골라요. 작업대 색과 고정한 도구는 이 기기에만 남아요.":["Open Tools and edit your pins to choose up to four favorites. Your pins and workspace color stay on this device.","ツールの固定編集で最大4つの機能を選びましょう。作業台の色と固定したツールはこの端末だけに保存されます。","在工具中编辑固定项，可选最多四个常用功能。工作台颜色和固定项仅保存在此设备上。"],"커버 탭에서 효과를 고른 뒤 양과 속도를 바꿔 보세요. 동작 줄이기를 쓰면 정지된 모습으로 시작해요.":["Pick an effect under Cover, then adjust speed and density. Reduce Motion starts the preview paused.","カバーで効果を選び、量や速さを変えてみましょう。動きを減らす設定では静止画から始まります。","在封面选项卡中选择效果并调整数量和速度。开启减少动态效果后，预览将以静止状态开始。"],"사진 2~6장에 한마디씩 적어요. 재생 중 옆으로 넘기거나 꾹 눌러 멈춰 보세요. 내보내기의 동영상 탭에서 필름 영상을 만들 수도 있어요.":["Add a caption to each of 2–6 photos. Swipe to change photos or hold to pause. To make a film, choose Video in Export.","2〜6枚の写真にひとことを添えましょう。再生中はスワイプで移動、長押しで一時停止できます。書き出しの動画タブで映像にできます。","给 2 至 6 张照片配上寄语。播放时左右滑动，长按暂停。也可以在导出的视频选项中制作胶片视频。"],"음악 탭에서 음색과 강도를 고르고 원본 듣기로 번갈아 들어 보세요. 긴 곡은 먼저 90초 안으로 잘라 주세요.":["Set the effect and its strength under Music, then compare with the original. Trim longer tracks to 90 seconds first.","音楽で音色と強さを選び、原音と聴き比べましょう。長い曲は先に90秒以内に切り取ってください。","在音乐中选择音色和强度，切换原声进行对比。请先将长曲目剪至 90 秒内。"],"내보내기에서 인화소를 열고 PDF를 저장해 실제 크기로 인쇄하세요. 재단선을 따라 오리고 접는 카드는 주황색 점선에 맞춰 접어요.":["Open Print shop in Export. Save a PDF and print at actual size. Use the cut marks and fold the card at the orange dashes.","書き出しのプリント工房でPDFを保存し、実寸で印刷します。裁ち線に沿って切り、カードはオレンジの点線で折ってください。","从导出打开冲印室，保存 PDF 并按实际尺寸打印。沿裁切线剪开，按橙色虚线折叠卡片。"],"예시 편지 보기":["Sample letter","見本の手紙","查看示例信"],"이 브라우저에서는 편집한 소리를 재생할 수 없어 원곡으로 열었어요.":["This browser cannot render the edited sound. The original track is used instead.","このブラウザでは編集した音を再生できないため、元の曲で開きました。","此浏览器无法播放处理后的声音，已使用原曲。"],"소리 없이 사진을 넘겨 볼 수 있어요.":["You can browse the photos without sound.","音なしで写真をめくれます。","您可以静音翻看照片。"],"레코드레터 · 음악 편지가 도착했어요":["Record Letter · A music letter for you","レコードレター · 音楽の手紙が届きました","唱片信 · 你有一封音乐信"],"기본 커버와 음악으로 답장해요. 받은 사진과 목소리는 포함되지 않아요.":["Replies use a built-in cover and song. Received photos and voice are left out.","返信には内蔵のジャケットと曲を使います。届いた写真や音声は含みません。","回复使用内置封面和音乐，不含收到的照片和语音。"],"선물 링크를 만들면 선택한 사진·음성과 편지를 기기에서 암호화해 Cloudflare에 임시 보관해요. 링크를 가진 사람은 열고 저장할 수 있어요. 보낸 링크는 이 브라우저에서 회수할 수 있어요. 작업 파일에는 자르기 전 사진 영역도 포함됩니다.":["Gift links encrypt the selected photos, audio and letter on this device for temporary storage on Cloudflare. Anyone with the link can open and save a copy. Revoke links in this browser. Project files include uncropped photos.","ギフトリンクを作ると、選んだ写真と音声、手紙を端末で暗号化してCloudflareに一時保存します。リンクを持つ人は閲覧や保存が可能です。このブラウザでリンクを無効にできます。作業ファイルには切り抜き前の写真も含まれます。","创建礼物链接时，选定的照片、声音和信件会在本机加密并临时存入 Cloudflare。持有链接的人可以打开和保存。可在此浏览器撤销链接。工程文件含裁剪前的照片。"],"링크만 보관했어요. 만료되기 전에 음악 엽서 파일로 저장하세요.":["Link bookmarked. Save a postcard file before it expires.","リンクを保存しました。期限前に音楽カードをファイルで保存してください。","已收藏链接，请在过期前保存音乐卡片文件。"],"보낸 링크":["Sent links","送ったリンク","已发链接"],"사진과 목소리를 링크 하나로":["Photos and voice in one link","写真と声をひとつのリンクに","一个链接分享照片和语音"],"내보내기에서 선물 링크를 만들어 카카오톡에 보내세요. 메뉴의 보낸 링크에서 복사하거나 회수할 수 있어요.":["Create a gift link in Export and send it in KakaoTalk. Copy or revoke it under Sent links.","書き出しでギフトリンクを作り、カカオトークで送れます。送ったリンクからコピーや無効化ができます。","从导出创建礼物链接并通过 KakaoTalk 发送。在已发链接中可以复制或撤销。"],"목소리와 음악은 90초 이내로 잘라 주세요.":["Trim audio to 90 seconds or less.","音声を90秒以内に切り取ってください。","请将音频裁剪至 90 秒以内。"],"편지가 커요. 사진 수나 녹음 길이를 줄여 주세요.":["This letter is too large. Use fewer photos or a shorter recording.","容量が大きすぎます。写真を減らすか録音を短くしてください。","信件太大，请减少照片或缩短录音。"],"만료되었거나 보낸 사람이 회수한 편지예요.":["This letter expired or the sender revoked it.","期限が切れたか、送信者が取り消した手紙です。","信件已过期或被发件人撤回。"],"요청이 많아요. 1분 후 다시 시도해 주세요.":["Too many requests. Try again in a minute.","リクエストが多すぎます。1分後にお試しください。","请求过多，请在 1 分钟后重试。"],"보관함이 가득 찼어요. 음악 엽서 파일로 보내거나 나중에 다시 시도해 주세요.":["Storage is full. Send a postcard file or try again later.","容量がいっぱいです。音楽カードのファイルで送るか、後でお試しください。","空间已满，请发送音乐卡片文件或稍后重试。"],"공유 서버에 연결하지 못했어요. 인터넷 연결을 확인하고 다시 시도해 주세요.":["Could not connect. Check your internet connection and try again.","共有サーバーに接続できません。通信環境を確認して再度お試しください。","无法连接分享服务器，请检查网络并重试。"],"링크가 잘렸어요. 주소 전체를 다시 복사해 주세요.":["The link is incomplete. Copy the full address again.","リンクが途中で切れています。アドレス全体をコピーし直してください。","链接不完整，请重新复制完整地址。"],"최신 브라우저에서 링크를 열어 주세요.":["Open this link in a current browser.","最新のブラウザでリンクを開いてください。","请在新版浏览器中打开链接。"],"편지를 열 수 없어요. 보낸 사람에게 원래 링크를 다시 요청해 주세요.":["Cannot open this letter. Ask the sender for the original link.","手紙を開けません。元のリンクをもう一度送ってもらってください。","无法打开信件，请发件人重发原始链接。"],"공유하기":["Share","共有する","分享"],"복사했어요. 카카오톡 대화창에 붙여넣어 주세요.":["Copied. Paste the link in KakaoTalk.","コピーしました。カカオトークに貼り付けてください。","已复制，请粘贴到 KakaoTalk 对话中。"],"이 브라우저에서 만든 선물 링크예요. 회수하면 새로 열 수 없지만 이미 받은 사본은 남아요.":["Gift links created here. Revoking stops new opens. Saved copies remain.","このブラウザで作成したリンクです。取り消すと新しく開けなくなりますが、保存済みのコピーは残ります。","这里显示本浏览器创建的链接。撤销后不能再次打开，已保存的副本仍会保留。"],"· 만료":["· Expires","· 期限","· 到期"],"목록":["List","一覧","列表"],"링크 회수":["Revoke link","リンクを無効に","撤销链接"],"사용 중인 선물 링크가 없어요.":["No active links yet.","有効なリンクはありません。","暂无有效的礼物链接。"],"이 링크를 회수할까요?":["Revoke this link?","リンクを無効にしますか？","撤销此链接？"],"이 링크로는 편지를 다시 열 수 없어요. 내 레코드와 상대가 이미 저장한 사본은 그대로 남아요.":["This link will stop working. Your record and copies already saved will remain.","このリンクは使えなくなります。自分のレコードと相手が保存したコピーは残ります。","此链接将失效。你的唱片和对方已保存的副本仍会保留。"],"링크를 회수했어요.":["Link revoked.","リンクを無効にしました。","链接已撤销。"],"선물 링크는 온라인 편집기에서 만들 수 있어요. 작업 파일을 저장해 옮기거나 음악 엽서 파일을 보내세요.":["Gift links are available in the online editor. Move your project file there or send a postcard file.","ギフトリンクはオンライン版で作れます。作業ファイルを移すか、音楽カードのファイルを送ってください。","请在在线编辑器中创建礼物链接。可移入工程文件，或直接发送音乐卡片文件。"],"온라인 편집기 열기":["Open online editor","オンライン版を開く","打开在线编辑器"],"열 수 있는 기간":["Available for","有効期間","有效期"],"하루":["1 day","1日","1 天"],"7일":["7 days","7日","7 天"],"30일":["30 days","30日","30 天"],"링크를 가진 사람은 누구나 열 수 있어요.":["Anyone with the link can open it.","リンクを持つ人は誰でも開けます。","任何持有链接的人都可以打开。"],"링크를 만들 때만 편지와 선택한 사진·소리를 기기에서 암호화해 Cloudflare에 보냅니다. 만료되면 열 수 없고 자동 삭제돼요.":["Only creating a link sends the letter, photos and sound to Cloudflare, encrypted here. Access ends at expiry and the data is deleted automatically.","リンク作成時のみ手紙と選んだ写真・音声を端末で暗号化し、Cloudflareに送ります。期限後は閲覧できず自動削除されます。","只有创建链接时才会将信件及所选照片和声音在本机加密后传至 Cloudflare。到期后无法打开，并会自动删除。"],"링크와 회수 권한은 이 브라우저에 저장돼요. 공용 기기에서는 주의하세요.":["This browser saves the link and revocation rights. Be careful on shared devices.","リンクと取り消し権限はこのブラウザに保存されます。共有端末ではご注意ください。","链接和撤销权限保存在此浏览器中。请注意共用设备上的隐私。"],"선물 링크 만들기":["Create gift link","ギフトリンクを作る","创建礼物链接"],"이 기기에서 편지를 암호화하고 있어요…":["Encrypting on this device…","この端末で暗号化しています…","正在本机加密…"],"암호화한 편지를 보내고 있어요…":["Uploading encrypted letter…","暗号化した手紙を送信中…","正在上传加密信件…"],"선물 링크가 준비됐어요":["Your gift link is ready","ギフトリンクができました","礼物链接已就绪"],"공유 메뉴에서 카카오톡을 선택하거나 링크를 복사해 보내세요.":["Choose KakaoTalk in the share menu or copy the link.","共有メニューでカカオトークを選ぶか、リンクをコピーしてください。","请从分享菜单选择 KakaoTalk 或复制链接发送。"],"링크를 복사해 카카오톡 대화창에 붙여넣어 주세요.":["Copy the link and paste it in KakaoTalk.","リンクをコピーしてカカオトークに貼り付けてください。","请复制链接并粘贴到 KakaoTalk 对话中。"],"링크와 QR을 받은 사람은 누구나 열 수 있어요.":["Anyone with the link or QR code can open it.","リンクやQRを受け取った人は誰でも開けます。","任何持有链接或二维码的人都可以打开。"],"기기에 저장하지 못했어요. 이 창을 닫으면 링크 회수 권한이 사라져요.":["Could not save locally. Closing this window loses the ability to revoke.","保存できませんでした。画面を閉じるとリンクを取り消せなくなります。","本机保存失败。关闭此窗口将无法撤销链接。"],"QR 저장":["Save QR","QR保存","保存二维码"],"선물 링크를 만들지 못했어요. 다시 시도하거나 음악 엽서 파일로 보내세요.":["Could not create a link. Try again or send a postcard file.","リンクを作れません。再試行するか音楽カードのファイルを送ってください。","无法创建链接，请重试或发送音乐卡片文件。"],"추억 앨범":["Memories","思い出帳","回忆相册"],"영화처럼 열기":["Open as a film","映画のように開く","像电影一样打开"],"마지막에 들려줄 목소리":["Voice after the song","最後の声","片尾语音"],"타임캡슐로 보내기":["Send a time capsule","タイムカプセルで送る","发送时光胶囊"],"한 편의 영화로 보기":["Watch as a film","映画のように見る","像电影一样观看"],"마지막 목소리 듣기":["Hear the last words","最後の声を聴く","听片尾语音"],"다음":["Next","次へ","下一步"],"마지막으로 꼭 해 주고 싶은 말.":["One last thing I wanted to tell you.","最後に、どうしても伝えたいこと。","最后，还有一句话想对你说。"],"목소리 듣기":["Play voice","声を聴く","听语音"],"15초":["15 sec","15秒","15秒"],"비밀 트랙 지우기":["Remove hidden track","隠しトラックを削除","移除隐藏音轨"],"비밀 트랙":["Hidden track","隠しトラック","隐藏音轨"],"노래는 그대로 두고, 끝에 목소리를 15초까지 남겨요. 받는 사람이 눌러서 들어요.":["Add up to 15 seconds of your voice after the song. They tap to listen.","曲のあとに15秒まで声を添えられます。受け取った人がタップして聴きます。","保留原曲，在片尾留下最多15秒的语音。对方轻点即可收听。"],"비밀 트랙 담기":["Add track","声を添える","添加语音"],"15초 이하의 녹음을 골라 주세요.":["Choose a recording of 15 seconds or less.","15秒以内の録音を選んでください。","请选择不超过15秒的录音。"],"비밀 트랙을 지웠어요.":["Hidden track removed.","隠しトラックを削除しました。","隐藏音轨已移除。"],"마지막에 목소리를 담았어요.":["Your voice is at the end.","最後に声を添えました。","已在片尾加上语音。"],"사랑해":["I love you","大好き","我爱你"],"네가 좋아하는 걸 외우게 돼.":["I keep learning the things you love.","君の好きなものを覚えていく。","你喜欢的东西，我都慢慢记住了。"],"너에게 설렜던 작은 순간은?":["When did your heart skip a beat?","ふと、ときめいたのはいつ？","哪一瞬间让你心动？"],"길을 걷다가 예쁜 걸 보면":["When I see something beautiful,","道で素敵なものを見かけたら","走在路上遇到美好的事物，"],"이제는 한 장 더 찍어.":["I take one more photo now.","もう一枚、写真を撮るようになった。","现在我会多拍一张。"],"너한테도 보여 주려고.":["So I can show you, too.","君にも見せたくて。","因为也想让你看见。"],"고마워":["Thank you","ありがとう","谢谢你"],"그날 내 옆에 있어 줘서":["For being there that day","あの日そばにいてくれて","那一天，谢谢你陪着我"],"친구가 건넨 어떤 말이 고마웠나요?":["What did your friend say that helped?","友だちのどんな言葉がうれしかった？","朋友的哪句话让你感到温暖？"],"네가 아무렇지 않게 건넨 말에":["Those few words you said","何げない君のひと言で","你随口说的那句话，"],"하루가 조금 가벼워졌어.":["made my day a little lighter.","一日が少し軽くなった。","让我的一天轻松了些。"],"나도 네게 그런 친구일게.":["I hope I can be that friend for you.","私もそんな友だちでいるね。","我也想成为你这样的朋友。"],"생일 축하해":["Birthday","お誕生日","生日快乐"],"오늘 제일 먼저 하고 싶은 말":["The first thing I want to say today","今日一番に伝えたいこと","今天最想先说的话"],"함께 보내고 싶은 다음 생일은?":["How would we spend your next birthday?","次の誕生日は一緒に何をしよう？","下个生日想一起怎么过？"],"초를 불기 전, 눈을 꼭 감은 너.":["You closed your eyes before blowing out the candles.","ろうそくを吹き消す前、ぎゅっと目を閉じた君。","吹蜡烛前，你紧紧闭上眼睛。"],"무슨 소원을 빌었을까.":["I wonder what you wished for.","何を願ったのかな。","许了什么愿呢？"],"올해는 그게 꼭 이루어졌으면 좋겠어.":["I hope it comes true this year.","今年はきっと叶いますように。","希望它今年一定能实现。"],"응원해":["With you","応援してる","为你加油"],"오늘 가장 듣고 싶었을 한마디는?":["What would they love to hear today?","今日いちばん聞きたかった言葉は？","今天最想听到的一句话是？"],"애썼다는 말부터 해 주고 싶었어.":["First, I want you to know I see how hard you’ve tried.","まずは、よく頑張ったねって伝えたい。","最想先对你说，辛苦了。"],"언제든 걸음이 느려지면":["Whenever your steps slow down,","歩みがゆっくりになったら","无论什么时候，只要你放慢脚步，"],"내가 옆에서 같이 걸을게.":["I’ll walk beside you.","隣で一緒に歩くよ。","我都会陪你一起走。"],"미래의 나":["Future me","未来の私","未来的我"],"나중의 내가 이 노래를 들을 때":["When I hear this song again","いつかこの曲を聴く私へ","当未来的我听到这首歌"],"미래의 나에게 남길 오늘의 풍경은?":["What would you keep from today?","未来の自分に残したい今日の景色は？","想把今天的哪一幕留给未来的自己？"],"이 편지를 열어 본 너는":["As you open this letter,","この手紙を開いたあなたは","打开这封信时，"],"어떤 창가에 앉아 있을까.":["what do you see outside your window?","どんな窓辺に座っているのかな。","你窗外的风景是什么样的？"],"거기까지 가 줘서 고마워.":["Thank you for making it this far.","そこまで歩いてくれてありがとう。","谢谢你一路走到那里。"],"오랜만이야":["Hello again","久しぶり","好久不见"],"문득 네 안부가 궁금한 밤":["Wondering how you are tonight","ふと君を思い出す夜","今晚忽然很想知道你的近况"],"자꾸 생각나는 둘만의 장소는?":["Which place makes you think of us?","二人で行った忘れられない場所は？","哪个只属于你们的地方让你念念不忘？"],"오늘 버스에서 이 노래가 나왔어.":["This song came on the bus today.","今日、バスでこの曲が流れたよ。","今天在公交车上听到了这首歌。"],"우리 참 자주 들었잖아.":["We used to play it all the time.","よく一緒に聴いたよね。","我们以前总是一起听。"],"잘 지내고 있어?":["How have you been?","元気にしてる？","最近好吗？"],"이 편지는 조금 늦게 도착해요.":["This letter is still on its way.","この手紙は少し遅れて届きます。","这封信还在路上。"],"· 공개":["· opens","· 開封","· 开启"],"다시 확인":["Check again","もう一度確認","重新检查"],"이제 편지를 열어 보세요.":["Try opening your letter now.","手紙を開いてみてください。","现在可以试着打开了。"],"오늘은 누구에게 마음을 전할까요?":["Who’s on your mind today?","今日は誰に気持ちを届けよう？","今天想把心意送给谁？"],"직접 올린 사진과 소리, 작성한 글은 그대로 두고 커버와 봉투를 맞춰요.":["Your own photos, audio and words stay as you choose a cover and envelope.","自分の写真や音声、書いた言葉は残して、表紙と封筒を合わせます。","保留你上传的照片、声音和写好的文字，搭配封面与信封。"],"미리보기":["Preview","プレビュー","预览"],"이어서 쓰기":["Keep writing","続きを書く","继续写"],"마음으로 시작":["Start with a feeling","気持ちで選ぶ","从心情开始"],"우리가 나눈 마음":["Letters between us","ふたりの手紙","我们交换的心意"],"이 기기에 저장한 레코드와 받은 편지를 이름별로 모았어요. 만료된 링크는 다시 열 수 없어요.":["Saved records and received letters on this device, grouped by name. Expired links won’t open.","この端末に保存したレコードと受け取った手紙を名前別にまとめました。期限切れのリンクは開けません。","按姓名整理本设备上保存的唱片与收到的信件。过期链接无法打开。"],"첫 편지를 저장하면 여기에 추억이 쌓여요.":["Save your first letter to begin this album.","最初の手紙を保存すると、ここに思い出が増えていきます。","保存第一封信，在这里积累回忆。"],"마음이 도착하는 순간":["When a letter arrives","気持ちが届く瞬間","心意抵达的瞬间"],"여섯 가지 마음 중 하나를 고르고 추억 한 줄로 편지를 시작해요.":["Choose one of six feelings and begin with a memory.","6つの気持ちから選んで思い出の一行から始めましょう。","从六种心情中选一种，用一行回忆开始写信。"],"봉투를 열면 사진과 편지가 한 편의 영화처럼 이어져요.":["Open the envelope to see photos and words unfold like a film.","封筒を開くと写真と言葉が映画のように流れます。","打开信封，照片和文字如电影般展开。"],"노래가 끝난 뒤 들려줄 목소리를 비밀 트랙에 남겨요.":["Leave your voice on a hidden track after the song.","曲のあとに聴ける声を隠しトラックに残しましょう。","在隐藏音轨中留下歌曲结束后的语音。"],"추억 앨범에서 사람별로 주고받은 편지를 꺼내 봐요.":["Browse your saved letters by person in Memories.","思い出帳で相手ごとに手紙を振り返れます。","在回忆相册中按人查看往来信件。"],"타임캡슐로 편지를 열 수 있는 날과 시간을 정해요.":["Choose a date and time to open a time capsule.","タイムカプセルの開封日時を決めましょう。","用时光胶囊设置信件开启的日期和时间。"],"아직 열 수 없는 편지예요.":["It’s too soon to open this letter.","まだ開けない手紙です。","这封信还没到开启时间。"],"공개 시간을 지금부터 30일 안으로 정해 주세요.":["Choose a future time within 30 days.","今から30日以内の開封日時を選んでください。","请选择未来30天内的开启时间。"],"타임캡슐 ·":["Time capsule ·","タイムカプセル ·","时光胶囊 ·"],"타임캡슐":["Time capsule","タイムカプセル","时光胶囊"],"편지를 여는 날":["Open on","開封日時","开启日期"],"내일":["Tomorrow","明日","明天"],"일주일 후":["In a week","1週間後","一周后"],"30일 후":["In 30 days","30日後","30天后"],"이 기기의 현지 시각 기준이에요. 링크는 지금 보내고, 열람 기간은 공개일부터 시작해요.":["Times are local to this device. Send the link now. Its lifetime starts at opening time.","この端末の現地時刻です。今リンクを送り、開封日時から閲覧期間が始まります。","按本设备当地时间计算。现在发送链接，有效期从开启时算起。"],"타임캡슐 링크 만들기":["Create time capsule link","タイムカプセルのリンクを作る","创建时光胶囊链接"],"편지 열기":["Open letter","手紙を開く","打开信件"],"처음이세요?":["New here?","初めてですか？","初次使用？"],"3단계로 편지 보내기":["Send a letter in 3 steps","3ステップで手紙を送る","三步寄出一封信"],"분위기 선택":["Choose a mood","雰囲気で選ぶ","选择氛围"],"곡명이나 장르로 찾기":["Find a title or genre","曲名やジャンルで検索","按曲名或类型查找"],"다른 곡명이나 장르로 찾아보세요.":["Try another title or genre.","別の曲名やジャンルで検索してください。","试试其他曲名或类型。"],"확인하고 보내기":["Review & send","確認して送る","预览并发送"],"그날 내 얘기를 끝까지 들어줘서 고마워. 덕분에 마음이 한결 가벼워졌어.":["Thank you for hearing me out that day. I went home feeling a little lighter.","あの日、最後まで話を聞いてくれてありがとう。心が少し軽くなったよ。","谢谢你那天听我把话说完。心里轻松了许多。"],"오늘도 좋은 걸 보자마자 네가 생각났어. 이 노래도 같이 듣고 싶어.":["I saw something beautiful today and thought of you right away. I want to share this song with you, too.","今日も素敵なものを見て真っ先に君を思い出した。この曲も一緒に聴きたいな。","今天看到美好的事物，第一个想到的就是你。这首歌也想和你一起听。"],"여기까지 온 것만으로도 참 대단해. 언제든 네 편이라는 거, 잊지 마.":["Look how far you’ve come. Remember that I’m always in your corner.","ここまで来ただけでもすごいよ。いつでも味方だってこと、忘れないでね。","能走到这里就已经很了不起了。别忘了，我一直都支持你。"],"누구에게 어떤 마음을 전할까요?":["What would you like to tell them?","誰にどんな気持ちを届けたいですか？","想对谁说些什么？"],"짧은 한마디면 충분해요.":["A single line is enough.","ひと言だけでも大丈夫です。","短短一句话就够了。"],"막막하다면 아래 문구로 시작해 보세요.":["Need a start? Tap a suggestion.","迷ったら下の言葉で始めましょう。","不知道怎么写？点选下方的开场白。"],"이 편지는 따로 만들어요. 닫기 전에 링크를 복사해 두세요.":["This letter is separate. Copy the link before closing.","この手紙は別に作ります。閉じる前にリンクをコピーしてください。","这封信单独制作。关闭前请复制链接。"],"편지와 함께 들을 노래를 골라요.":["Pick a song for your letter.","手紙に添える曲を選びましょう。","为信件选一首歌。"],"노래를 누르면 음악이 흐르고 커버가 함께 정해져요.":["Tap to hear a song and select its matching cover.","タップすると曲が流れ、表紙も一緒に決まります。","轻点试听并选用配套封面。"],"전체 음악에서 고르기":["Choose from all songs","すべての曲から選ぶ","从全部音乐中选择"],"봉투를 열어 보고 링크를 보내세요.":["Open the envelope, then send the link.","封筒を開いてからリンクを送りましょう。","打开信封预览，再发送链接。"],"카카오톡 대화창에 링크를 붙여넣고 전송하세요. 이름과 글은 링크에 담겨 누구나 읽을 수 있어요.":["Paste the link into a KakaoTalk chat and send. Anyone with it can read the names and message.","カカオトークのトークにリンクを貼って送信します。リンクを持つ人は誰でも名前と本文を読めます。","将链接粘贴到 KakaoTalk 聊天窗口并发送。任何持有链接的人都能看到姓名和内容。"],"첫 편지 따라 하기":["Your first letter","はじめての手紙","第一封信教程"],"너에게 들려주고 싶은 노래":["A song for you","君に聴かせたい曲","想让你听的歌"],"이 노래를 들으면 네가 생각나.":["This song makes me think of you.","この曲を聴くと君を思い出す。","听到这首歌就会想起你。"],"편지를 준비하고 있어요…":["Preparing your letter…","手紙を準備しています…","正在准备信件…"],"미리보기를 열지 못했어요. 연결을 확인하고 이전 단계에서 다시 시도하세요.":["Preview unavailable. Check your connection and go back to try again.","プレビューを開けません。接続を確認し、前の画面からやり直してください。","无法打开预览，请检查网络并返回上一步重试。"],"140자 안에 담아 주세요.":["Keep it within 140 characters.","140文字以内で書いてください。","请控制在140字以内。"],"편지를 한 줄 쓰거나 아래 문구를 골라 주세요.":["Write a line or pick a suggestion below.","ひと言書くか、下の言葉を選んでください。","写一句话或选择下方的文案。"],"다시 복사":["Copy again","再コピー","再次复制"],"내 첫 편지에 어울리는 음악":["Music for your first letter","最初の手紙に添える音楽","为第一封信配乐"],"다양한 연주곡을 분위기로 고르고 곡명과 장르로 검색해요.":["Browse instrumentals by mood and search by title or genre.","雰囲気で演奏曲を選び、曲名やジャンルで検索できます。","按氛围选择器乐曲，按曲名和类型搜索。"],"첫 편지 따라 하기에서 글을 쓰고 음악을 고른 뒤 카카오톡으로 보낼 링크를 복사해요.":["Use the guide to write, pick a song and copy a link for KakaoTalk.","ガイドで手紙を書いて曲を選び、カカオトークで送るリンクをコピーできます。","跟着教程写信、选曲并复制链接，通过 KakaoTalk 发送。"],"휴식":["Calm","癒やし","放松"],"설렘":["Love","ときめき","心动"],"신나는":["Upbeat","元気","欢快"],"그리움":["Longing","懐かしさ","思念"],"곡":["tracks","曲","首"],"시티팝":["city pop","シティポップ","城市流行"],"보사노바":["bossa nova","ボサノヴァ","波萨诺瓦"],"어쿠스틱 기타 포크":["acoustic folk guitar","アコースティックギター フォーク","民谣 木吉他"],"카페 재즈":["cafe jazz","カフェ ジャズ","咖啡馆 爵士"],"드림팝":["dream pop","ドリームポップ","梦幻流行"],"피아노 첼로":["piano cello","ピアノ チェロ","钢琴 大提琴"],"퓨전 국악 전통":["korean traditional fusion","韓国 伝統音楽","韩国 传统音乐"],"핑거스타일 통기타":["fingerstyle acoustic guitar","フィンガースタイル ギター","指弹 吉他"],"로파이 힙합":["lofi hip hop","ローファイ ヒップホップ","低保真 嘻哈"],"펠트 피아노":["felt piano","フェルト ピアノ","毛毡钢琴"],"칼림바":["kalimba","カリンバ","拇指琴"],"앰비언트 명상":["ambient meditation","アンビエント 瞑想","氛围 冥想"],"왈츠":["waltz","ワルツ","圆舞曲"],"네오 소울":["neo soul","ネオソウル","新灵魂乐"],"챔버 팝":["chamber pop","チェンバーポップ","室内流行"],"볼레로":["bolero","ボレロ","波莱罗"],"슬로우 재즈":["slow jazz","スロー ジャズ","慢爵士"],"스트링 현악":["strings","弦楽器","弦乐"],"디스코 펑크":["disco funk","ディスコ ファンク","迪斯科 放克"],"트로피컬 하우스":["tropical house","トロピカルハウス","热带浩室"],"인디 록 락":["indie rock","インディーロック","独立摇滚"],"스윙 재즈":["swing jazz","スウィング ジャズ","摇摆 爵士"],"칩튠 게임":["chiptune game","チップチューン ゲーム","芯片 游戏"],"우쿨렐레 팝":["ukulele pop","ウクレレ ポップ","尤克里里 流行"],"신스웨이브 레트로":["synthwave retro","シンセウェイヴ レトロ","合成器 复古"],"첼로 독주":["cello solo","チェロ ソロ","大提琴 独奏"],"포스트 록 락":["post rock","ポストロック","后摇"],"오르골 뮤직박스":["music box","オルゴール","八音盒"],"영화 음악 OST":["film score ost","映画音楽","电影配乐"],"다운템포":["downtempo","ダウンテンポ","缓拍"]};
// The language is chosen before the initial record and all template text.
// The incoming letter's language never overwrites this device's preference.
const uiLocales=['ko','en','ja','zh-CN'];
const preferenceKey='recordletter.ui.v1';
function startingLanguage(){
  if(location.hash==='#bloom')return 'ko';
  const fragment=/^#rl[12]=(ko|en|ja|zh|zh-CN)\./.exec(location.hash);
  if(fragment)return fragment[1]==='zh'?'zh-CN':fragment[1];
  try{
    const saved=localStorage.getItem(preferenceKey);
    if(uiLocales.includes(saved))return saved;
  }catch{}
  return 'ko';
}
let uiLang=startingLanguage(),initialRecord=null;
const catalogUpdates=[],staticCopies=[];
function uiString(source){
  if(uiLang==='ko')return source;
  return source.replace(/[^"<>\r\n]+/g,piece=>{
    const key=piece.trim(),value=uiDictionary[key]?.[uiLocales.indexOf(uiLang)-1];
    return typeof value==='string'?piece.replace(key,()=>value):piece;
  });
}
function translateKnown(label){
  for(const [key,alternatives] of Object.entries(uiDictionary)){
    if(key===label||alternatives.includes(label))return uiString(key);
  }
  return label;
}
function translatedCatalog(get){
  const obj=get();
  catalogUpdates.push(()=>{
    if(Array.isArray(obj))obj.splice(0,obj.length,...get());
    else Object.assign(obj,get());
  });
  return obj;
}
function patchStatic(){
  document.documentElement.lang=uiLang;
  for(const update of staticCopies)update();
  $('language').value=uiLang;
  $('localeCode').textContent=uiLang.slice(0,2).toUpperCase();
}
function initLanguage(){
  const nodes=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_TEXT);
  while(nodes.nextNode()){
    const node=nodes.currentNode,original=node.data;
    if(!node.parentElement?.matches('script,style,noscript,option')&&/[가-힣]/.test(original)){
      staticCopies.push(()=>{if(node.isConnected)node.data=uiString(original)});
    }
  }
  for(const el of $$('[title],[aria-label],[placeholder],meta[content]')){
    for(const key of ['title','aria-label','placeholder','content']){
      const src=el.getAttribute(key);
      if(src&&/[가-힣]/.test(src))staticCopies.push(()=>el.setAttribute(key,uiString(src)));
    }
  }
  patchStatic();
  $('language').onchange=e=>{
    const selected=e.target.value;
    if(!uiLocales.includes(selected)||selected===uiLang)return;
    uiLang=selected;
    try{localStorage.setItem(preferenceKey,uiLang)}catch{}
    for(const update of catalogUpdates)update();
    patchStatic();
    giftCache=null;
    if(state()===initialRecord&&!model.canRedo&&!dirty&&!recordId){
      initialRecord=defaults();model.reset(initialRecord);
    }
    const status=$('autosave').textContent;
    if(status)saveStatus(translateKnown(status),$('autosave').dataset.mode==='saved');
    renderOptions();
    playedCustom=undefined;renderTracks();
    refreshFields();repaint(true);showSide(side);
    syncTrackDisplay();
    volumeIcon();reflectPlayback();
    $('toast').hidden=true;
    const note=document.querySelector('#panel-music .duo + .note');
    if($('trimStrip').hidden)note.textContent=translateKnown(note.textContent);
  };
}

const filmStyle="#filmShow{gap:9px;padding:0 19px;background:#252326;color:#fff4e5;min-height:46px;border-radius:26px;font-size:14px;font-weight:650}\n#filmShow span{font:700 12px Arial,sans-serif;border-radius:6px;padding:4px 5px;background:#ffffff23;color:#ffcb9a}\n#filmPage.film-dialog[open]{position:fixed;inset:0;box-sizing:border-box;margin:auto;display:flex;align-items:center;flex-direction:column;width:min(100vw,580px);max-width:100%;height:min(100dvh,975px);max-height:100dvh;overflow:auto;overscroll-behavior:contain;padding:calc(8px + env(safe-area-inset-top)) 21px calc(13px + env(safe-area-inset-bottom));border:none;border-radius:21px;gap:6px;color:#fff5df;background:radial-gradient(ellipse at 50% 32%,#4a4346,transparent 71%),#151418;color-scheme:dark;animation:none}\n#filmPage::backdrop{background:#141217d9}\n#filmPage .film-top,#filmPage .film-bars,#filmPage .film-keys,#filmPage .film-time{width:100%;display:flex;flex:none;align-items:center;justify-content:space-between;gap:9px}\n#filmPage .film-top strong{font:italic 800 22px Brand,Georgia,serif;letter-spacing:-.8px}\n#filmPage output,#filmPage time{font:600 13px Grotesk,Arial,sans-serif;color:#ffdcbb;margin-left:auto;font-variant-numeric:tabular-nums;letter-spacing:.015em}\n#filmPage button{background:transparent;color:inherit;display:inline-flex;align-items:center;justify-content:center;min-height:44px;min-width:44px;padding:0;border:0}\n#filmPage button svg{width:21px;height:21px}\n#filmPage #filmClose{background:#ffffff15;border-radius:50%}\n#filmPage .film-bars{gap:7px;min-height:32px;margin-top:-5px}\n#filmPage .film-bars button{position:relative;flex:1;min-width:0;min-height:41px;border-radius:0}\n#filmPage .film-bars button:before,#filmPage .film-bars button i{content:\"\";display:block;position:absolute;left:0;top:calc(50% - 2px);height:4px;width:100%;background:#ffffff38;border-radius:4px}\n#filmPage .film-bars button i{background:#ffa56c;transform:scaleX(0);transform-origin:left}\n#filmPage .film-bars button[aria-current=true]:before{background:#ffe5c79e}\n#filmPage .film-image{width:100%;min-height:150px;position:relative;flex:1;touch-action:pan-y pinch-zoom;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}\n#filmPage .film-image img{width:100%;height:100%;object-fit:contain;position:absolute;inset:0;opacity:0;pointer-events:none;filter:drop-shadow(0 12px 13px #08041355);transition:opacity .3s ease}\n#filmPage .film-image img[aria-hidden=false]{opacity:1}\n#filmPage .film-time{padding-top:7px;min-height:44px;gap:12px}\n#filmPage .film-time time:first-child{margin-left:0}\n#filmSeek{width:100%;flex:1;min-width:0;margin:0;accent-color:#ff986e;height:39px}\n#filmPage input[type=range]::-webkit-slider-runnable-track{background:#ffffff52}\n#filmPage .film-keys{justify-content:center;gap:28px}\n#filmPage #filmPlay{height:58px;width:58px;background:#fff4df;color:#211f22;border-radius:50%}\n#filmPage #filmPlay span{display:inline-flex}\n#filmPage #filmPlay[data-run=false] span+span,#filmPage #filmPlay[data-run=true] span:first-child{display:none}\n#filmPage .film-hint{margin:6px 0 0;font-size:13px;line-height:1.4;text-align:center;color:#dfcdbd;word-break:keep-all}\n@media(max-width:580px){#filmPage.film-dialog[open]{border-radius:0}}\n@media(max-height:510px) and (orientation:landscape){\n #filmPage.film-dialog[open]{width:100vw;max-width:none;display:grid;grid-template-columns:1fr minmax(240px,1fr);grid-template-rows:auto auto auto auto auto;column-gap:20px;padding:11px 20px;border-radius:0}\n #filmPage .film-image{grid-area:1/1/6/2;height:100%;min-height:0}\n #filmPage .film-top,#filmPage .film-bars,#filmPage .film-keys,#filmPage .film-time,#filmPage .film-hint{grid-column:2}\n}\n@media(prefers-reduced-motion:reduce){#filmPage .film-image img{transition:none}}\n";
const envelopeStyle="/* Shared paper geometry for editing, the standalone file and the embedded recipient. */\n.paper-0{--env:#eed7ae;--light:#fff0cd;--under:#b78752;--edge:#dfb884;--mat:#f4e0be;--env-ink:#663e20}\n.paper-1{--env:#efaaa9;--light:#ffd3c8;--under:#ad564f;--edge:#e58985;--mat:#f7d8d4;--env-ink:#782933}\n.paper-2{--env:#97bdd9;--light:#cddfeb;--under:#536d96;--edge:#7ca3c4;--mat:#d2e4f1;--env-ink:#1a4360}\n.paper-3{--env:#305d50;--light:#4b806e;--under:#163933;--edge:#20493e;--mat:#cddfd4;--env-ink:#184233}\nbutton.envelope{width:100%;display:block;position:relative;isolation:isolate;aspect-ratio:1.53;border:0;border-radius:6px;padding:0;background:transparent;perspective:1450px;container-type:inline-size;align-self:center;box-shadow:0 21px 20px -13px #36190442,0 4px 7px #331d0b2b;transform:rotate(-5deg);transition:transform .48s ease;overflow:visible;cursor:pointer}\nbutton.envelope:active:not(:disabled){transform:rotate(-4deg) scale(.985)}\n.envelope>span{display:block;position:absolute;inset:0;pointer-events:none;border-radius:inherit}\n.env-back{background:linear-gradient(to top,var(--edge),var(--under));z-index:0}\n.envelope .env-insert{inset:6% 7% 0;z-index:1;background:#fffaf0;border-radius:4px;display:grid;grid-template-columns:48% 1fr;align-items:start;padding:4%;gap:5%;box-shadow:0 -2px 7px #37261232;transform:translateY(0);transition:transform .4s ease-in}\n.env-insert img{display:block;width:100%;height:auto;aspect-ratio:1;border-radius:3px}\n.env-insert span{font:italic 700 5cqw/1.08 Brand,Georgia,serif;color:#362d29;padding-top:6cqw}\n.env-edges{z-index:2;clip-path:polygon(0 0,50% 51%,100% 0,100% 100%,0 100%);background:linear-gradient(116deg,var(--env),var(--edge) 51%,var(--env))}\n.env-bottom{z-index:3;clip-path:polygon(0 97%,47% 39%,53% 39%,100% 97%,100% 100%,0 100%);background:linear-gradient(173deg,var(--light),var(--env) 97%);box-shadow:0 -1px 2px #fff8 inset}\n.env-lid{z-index:4;transform-origin:50% 0;transition:transform .55s ease-in-out;filter:drop-shadow(0 3px 2px #37190339)}\n.env-lid:before{content:\"\";display:block;position:absolute;inset:0;clip-path:polygon(0 0,100% 0,100% 2%,53% 57%,51% 58%,49% 58%,47% 57%,0 2%);background:linear-gradient(175deg,var(--light),var(--env) 58%);border-radius:6px}\n.env-edges:after,.env-bottom:after,.env-back:after{content:\"\";position:absolute;inset:0;background:repeating-linear-gradient(123deg,#6c43210a,transparent 1px,transparent 3px),radial-gradient(#4f2f1330 .55px,transparent .8px) 0 0/7px 7px;opacity:.56}\n.envelope .env-seal{inset:38% 39% auto;z-index:5;filter:drop-shadow(0 2px 3px #2b1b1360);transition:transform .2s ease,opacity .17s}\n.envelope .env-sign{inset:auto 6% 7% auto;font:italic bold 4.2cqw Georgia,serif;letter-spacing:-.07em;color:var(--under);z-index:4;opacity:.72}\n.seal-art{position:relative;display:block;aspect-ratio:1;border-radius:50%;width:100%}\n.seal-vinyl{background:radial-gradient(circle,#fff7e9 0 3%,#ff4c2b 4% 21%,transparent 22%),repeating-radial-gradient(circle,#0004 0 1px,transparent 1px 3px),conic-gradient(#141313,#484743,#191816 19%,#151416 32%,#454541 42%,#141416 51%,#151415 61%,#5c5b5d 75%,#151516 88%,#141313);box-shadow:inset 0 0 0 1px #141414}\n.wax-1{--wax:#b93024;--glow:#ed5c49;--base:#7b190e}\n.wax-2{--wax:#c77e21;--glow:#ffd374;--base:#8a5005}\n.wax-3{--wax:#ab5367;--glow:#e690a9;--base:#612438}\n.wax{border-radius:49% 46% 53% 42%/42% 57% 46% 55%;background:linear-gradient(144deg,var(--glow),var(--wax) 48%,var(--base));box-shadow:inset 2px 1px 1px #fff6,inset -2px -2px 2px #31080045;transform:rotate(-7deg)}\n.wax:before{content:\"\";position:absolute;inset:11%;background:var(--wax);border-radius:50%;box-shadow:0 1px 1px #fff7,inset 1px 2px 2px var(--base)}\n.wax svg{position:absolute;inset:7%;width:86%;height:86%;color:#ffde9c;filter:drop-shadow(1px 2px 1px #390e0344)}\n.unfolded .env-lid{transform:rotateX(178deg);z-index:0;filter:none}\n.unfolded .env-insert{transform:translateY(-39%) rotate(3deg);transition-delay:.44s}\n.unfolded .env-seal{transform:translateY(-90%) scale(.4);opacity:0}\n.unfolded .envelope{transform:rotate(1deg) translateY(13%);transition:transform .6s ease}\n#firstLook{min-height:100vh;min-height:100dvh;display:flex;flex-direction:column;justify-content:space-between;align-items:center;gap:clamp(18px,3.4svh,40px);padding:max(21px,env(safe-area-inset-top)) max(22px,5vw) max(20px,env(safe-area-inset-bottom));position:relative;color:var(--env-ink);background:radial-gradient(#6046230d .7px,transparent .9px) 0 0/8px 8px,radial-gradient(ellipse at 5% 20%,#fffaf1 6%,transparent 78%),linear-gradient(165deg,var(--mat),#fff8ea 152%)}\n#firstLook>header,#firstLook>footer{display:flex;width:min(100%,580px);justify-content:space-between;align-items:center;gap:15px}\n#firstLook>header{padding-bottom:14px;border-bottom:1px solid #30261a29}\n#firstLook>footer{font:600 13px/1.4 Georgia,serif;letter-spacing:.02em;padding-top:14px;border-top:1px solid #30261a29;overflow-wrap:anywhere}\n#firstLook time{white-space:nowrap}\n.postal-word{font:italic bold clamp(19px,5vw,28px)/1 Georgia,serif;letter-spacing:-.055em}\n.air-stamp{font:700 10px/1 Arial,sans-serif;letter-spacing:.13em;display:flex;align-items:center;gap:7px}\n.air-stamp i{height:10px;width:30px;background:repeating-linear-gradient(-54deg,#dd5739 0 4px,transparent 4px 7px,#357c99 7px 11px,transparent 11px 14px)}\n.env-destination{text-align:center;max-width:min(87vw,450px);position:relative}\n.env-destination strong{font-size:clamp(23px,6vw,33px);line-height:1.35;letter-spacing:-.055em;overflow-wrap:anywhere}\n.env-destination i{font-family:Georgia,serif;color:#c43c26}\n.env-destination p{margin:11px 0 0;font-size:clamp(15px,4vw,18px);line-height:1.5;word-break:keep-all;overflow-wrap:anywhere}\n.env-stage{width:min(77vw,53svh,425px);margin:10px 0 18px;position:relative}\n.env-open{display:grid;justify-items:center;gap:6px}\n.env-open button{min-height:46px;gap:9px;border-radius:30px;font-size:14px;font-weight:660;color:var(--env-ink);padding-inline:22px}\n.env-open #openPlaying{background:var(--env-ink);color:white;min-width:min(232px,79vw);min-height:55px;font-size:16px;box-shadow:0 3px 8px #180c0125}\n#repack{border-bottom:1px dashed currentColor;min-height:42px;font-size:13px;color:#555348}\n#firstLook.unfolded .env-open,#firstLook.unfolded .env-destination{opacity:0;pointer-events:none;transition:opacity .28s ease}\n#firstLook.unfolded{pointer-events:none;animation:envelope-fade .2s 1.02s both}\n@keyframes envelope-fade{from{opacity:1}to{opacity:0}}\n@media(max-height:600px){\n #firstLook{gap:15px;padding-block:14px}\n .env-stage{width:min(70vw,49svh,290px)}\n .env-open #openPlaying{min-height:48px}\n .env-destination p{margin-top:4px}\n}\n/* In compact portrait previews, keep both ways to open the letter in view. */\n@media(orientation:portrait) and (max-height:450px){\n #firstLook{gap:6px;padding:10px 15px}\n #firstLook>header{padding-bottom:7px}\n #firstLook>footer{padding-top:6px;font-size:12px}\n .env-stage{width:min(67vw,45svh);margin:6px 0 8px}\n .env-destination strong{font-size:19px}\n .env-destination p{font-size:13px;margin:1px 0}\n .env-open{gap:0}\n .env-open #openPlaying,.env-open button{min-height:44px}\n}\n@media(orientation:landscape) and (max-height:475px){\n #firstLook{display:grid;grid-template-columns:1fr 1fr;padding:12px 4vw;gap:10px;justify-items:center;align-content:center}\n #firstLook>header,#firstLook>footer{grid-column:1/-1}\n .env-stage{grid-area:2/1/4/2;width:min(37vw,65vh)}\n .env-destination{max-width:100%}\n}\n@media(prefers-reduced-motion:reduce){.envelope,.env-lid,.env-insert,.env-seal{transition:none!important}}\n";
const recipientText=()=>["<!doctype html>\n<html lang=\"ko\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\">\n<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; media-src data:; img-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; form-action 'none'\">\n<title>@@TITLE@@ · Record Letter</title>\n<link rel=\"icon\" href=\"@@MARK@@\">\n<style>\n@@WRAPSTYLE@@\n@@ROLLSTYLE@@\n:root{--paper:@@PAPER@@;--ink:@@INK@@;--accent:@@ACCENT@@;--desk:@@DESK@@;color-scheme:light;font:500 15px/1.4 \"Apple SD Gothic Neo\",\"Malgun Gothic\",sans-serif;letter-spacing:-.035em;color:#24221f}\n*{box-sizing:border-box}\n[hidden]{display:none!important}\nbody,p,h1{margin:0}\nbody{background:radial-gradient(ellipse at 65% 15%,#fff9,transparent 74%),linear-gradient(155deg,#f8f5ef,var(--desk));min-height:100vh;min-height:100dvh}\nbody:before{content:\"\";position:fixed;inset:0;pointer-events:none;opacity:.45;background:radial-gradient(#736b582f .65px,transparent .9px) 0 0/17px 17px}\nbutton{padding:0;display:inline-flex;align-items:center;justify-content:center;color:inherit;cursor:pointer;border:none;background:none;font:inherit;letter-spacing:inherit;touch-action:manipulation;-webkit-tap-highlight-color:transparent}\nbutton:focus-visible,input:focus-visible{outline:3px solid #cc4728;outline-offset:4px}\nbutton svg{width:20px;height:20px}\nmain{display:flex;align-items:center;justify-content:center;flex-direction:column;min-height:100vh;min-height:100svh;gap:clamp(20px,4.6vh,60px);padding:clamp(27px,5svh,56px) 0;position:relative}\n.brand{display:flex;gap:8px;align-items:center;font:italic bold 22px/1 Georgia,serif;letter-spacing:-1px}\n.brand img{width:27px;height:27px}\n.head{text-align:center;display:grid;gap:10px;justify-items:center;max-width:90vw}\nh1{font-size:clamp(18px,2.6vw,25px);font-weight:700;letter-spacing:-.055em;line-height:1.45;overflow-wrap:anywhere;word-break:keep-all}\nem{font-family:Georgia,serif;font-weight:bold;color:#df482e;font-size:1.2em;margin-right:6px}\n.discbox{position:relative;width:min(82vw,77svh,720px);min-width:min(82vw,330px);aspect-ratio:1.55;margin:6px 0 12px;perspective:1800px;isolation:isolate;animation:appear .8s ease}\n.discbox img,#faces{display:block;position:absolute;width:100%;height:100%;inset:0;user-select:none;-webkit-user-drag:none}\n#disk,#flip{position:absolute;aspect-ratio:1;transform-style:preserve-3d;transition:transform .85s cubic-bezier(.22,.8,.22,1)}\n#disk{right:0;top:1.5%;height:97%;border-radius:50%;box-shadow:1px 4px 4px #35230540,1px 15px 25px -9px #30200b61}\n#disk img{border-radius:50%}\n#spin{animation:turn 5.6s linear infinite;animation-play-state:paused}\n.playing #spin{animation-play-state:running}\n.playing #disk{transform:translateX(4%)}\n#flip{left:0;top:0;height:100%;z-index:1;touch-action:pan-y pinch-zoom;-webkit-user-select:none;user-select:none}\n#faces{transform-style:preserve-3d;border-radius:2px;transition:transform .75s cubic-bezier(.3,.14,.15,1);box-shadow:0 1px 3px #33200762,1px 5px 7px #372d1e29,0 22px 35px -10px #301e0447}\n#faces img{border-radius:2px;backface-visibility:hidden;-webkit-backface-visibility:hidden;transform:translateZ(.6px)}\n#faces canvas{display:block;position:absolute;inset:0;width:100%;height:100%;pointer-events:none;transform:translateZ(.8px);backface-visibility:hidden;-webkit-backface-visibility:hidden}\n#faces img+img{transform:rotateY(180deg) translateZ(.6px)}\n.reversed #faces{transform:rotateY(-180deg)}\n.reversed #flip{transform:translateX(19%)}\n.reversed #disk{transform:translateX(-15%)}\n@keyframes turn{to{transform:rotate(1turn)}}\n@keyframes appear{from{opacity:.1;transform:translateY(12px)}}\n.player{width:min(86vw,435px);text-align:center;display:grid;justify-items:center;gap:15px}\n#song{font:700 19px/1.3 Arial,\"Apple SD Gothic Neo\",\"Malgun Gothic\",sans-serif;letter-spacing:-.05em;max-width:min(86vw,410px);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.seek{display:flex;align-items:center;gap:10px;width:100%;font:500 12px/1 Arial,sans-serif;font-variant-numeric:tabular-nums;color:#6a665e;letter-spacing:0}\ninput{flex:1;min-width:0;-webkit-appearance:none;appearance:none;background:linear-gradient(to right,#ed5133 var(--p,0%),#29272128 var(--p,0%)) no-repeat center / 100% 4px;height:20px;margin:0;cursor:pointer}\ninput::-webkit-slider-thumb{appearance:none;width:12px;height:12px;border-radius:50%;background:#ed5133}\ninput::-moz-range-thumb{border:0;width:12px;height:12px;border-radius:50%;background:#ed5133}\n.row{display:flex;align-items:center;gap:10px;justify-content:center}\n.row button,.pill{font-weight:700;font-size:14px;gap:8px;min-height:47px;min-width:112px;padding:0 20px;border-radius:45px;background:#fffdf8;box-shadow:0 1px 4px #22200c14}\n.row .toggle{background:#242320;color:#fffdf8}\n.row button:hover,.pill:hover{transform:translateY(-2px)}\nlabel,small{font-size:13px;color:#706e68}\n.hint{font-size:13px;color:#6e6c64;word-break:keep-all}\n.playing .playIcon,body:not(.playing) .pauseIcon{display:none}\ndialog{position:fixed;max-width:94vw;max-height:90svh;overflow:auto;width:525px;padding:clamp(22px,5vw,42px);border:0;background:var(--paper);color:var(--ink);border-radius:12px;box-shadow:0 14px 58px #34231220}\ndialog[open]{animation:appear .32s ease}\ndialog::backdrop{background:#201b1260;backdrop-filter:blur(5px)}\n#page{padding-top:0;overscroll-behavior:contain;scroll-padding-top:74px}\n.read-tools{display:flex;align-items:center;gap:6px;position:sticky;top:0;z-index:2;background:var(--paper);border-bottom:1px solid #98877142;padding:12px 0 11px;margin-bottom:22px}\n.read-tools button{width:44px;height:44px;border-radius:50%;background:#8d81781e;color:inherit;font:600 17px/1 Georgia,serif;letter-spacing:0}\n.read-tools button:disabled{opacity:.38;cursor:default}\n.read-tools #typeDown{font-size:14px}\n.read-tools #close{margin-left:auto}\n#body{font:400 calc(clamp(16px,4.4vw,19px) + var(--adjust,0px))/1.86 Batang,\"AppleMyungjo\",serif;white-space:pre-wrap;overflow-wrap:anywhere;word-break:keep-all;letter-spacing:-.035em;margin:23px 0}\n.address{font:600 19px/1.45 Batang,\"AppleMyungjo\",serif;word-break:keep-all;overflow-wrap:anywhere;padding-right:20px}\n.address em{color:var(--accent)}\n.gift-stamp{display:block;margin:5px 0 13px auto;width:80px;height:80px;object-fit:cover;transform:rotate(6deg);border:5px solid #fffdf5;outline:4px dotted #fffdf5;box-shadow:0 2px 9px #37230026}\n.end{text-align:right;padding-right:0}\n.meta{margin-top:30px;display:flex;align-items:center;justify-content:space-between;gap:12px}\n.meta time{color:var(--accent);font:italic bold 16px Georgia,serif;letter-spacing:0}\n.meta .toggle{background:#282622;color:white;border:1px solid #ffffff60}\n@media(max-width:580px){\n  main{gap:clamp(24px,5.6svh,52px);padding:34px 0}\n  .discbox{width:87vw;min-width:0}\n  .reversed #flip{transform:translateX(27.5%) scale(1.25)}\n  .reversed #disk{transform:translateX(-27%)}\n  .player{width:82vw;gap:13px}\n  .row button{min-width:0;min-height:45px;font-size:14px}\n  .hint{font-size:12px}\n}\n#follow{border-radius:25px;gap:7px;font-weight:650;font-size:14px;padding:0 17px;min-height:45px;color:#382721;background:#fff9}\n#flowPage{background:radial-gradient(ellipse at 90% 0%,#384049,transparent 70%),#1d1e20;box-shadow:0 20px 60px #12121244;color:#fcf8f1;border-radius:24px;padding:19px 23px;max-height:96dvh;height:min(700px,96dvh);overscroll-behavior:contain}\n#flowPage[open]{display:flex;flex-direction:column;gap:12px}\n#flowPage .flow-top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex:none}\n#flowClose{width:44px;height:44px;background:#ffffff15;border-radius:50%;flex:none}\n#flowTitle{font-size:18px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#flowList{flex:1;min-height:105px;overflow:auto;overscroll-behavior:contain;scrollbar-width:none;mask-image:linear-gradient(transparent,#000 11%,#000 91%,transparent);padding:30px 0}\n#flowList button{min-height:48px;width:100%;display:flex;text-align:left;justify-content:flex-start;font:600 clamp(18px,5.6vw,25px)/1.55 Batang,\"AppleMyungjo\",serif;color:#bdbcb9;transition:color .15s;overflow-wrap:anywhere;word-break:keep-all;padding:9px 4px}\n#flowList button[aria-current=true]{color:#ffb498;text-shadow:0 1px 24px #ff90603d}\n#flowPage .toggle{background:#fffefa;color:#262420}\n#flowPage .seek{width:100%;color:#f1ede6;margin-bottom:5px}\n#flowPage time{color:#eeeae4}\n#flowPage input{width:100%;accent-color:#ff7148;background:linear-gradient(to right,#ff704c var(--p,0%),#ffffff45 var(--p,0%)) no-repeat center/100% 4px;height:42px}\n#flowPage .hint{color:#d0cecb}\n#flowPage footer{display:flex;gap:9px;align-items:center;justify-content:space-between}\n@media(max-width:550px){\n #flowPage{width:100%;height:100dvh;max-width:100%;max-height:100dvh;inset:0;margin:0;border-radius:0;padding:max(12px,env(safe-area-inset-top)) 21px max(20px,env(safe-area-inset-bottom))}\n}\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n#tracks{display:flex;max-width:min(90vw,414px);width:100%;gap:6px}\n#tracks:empty{display:none}\n#tracks button{flex:1 1 0%;min-width:0;flex-direction:column;gap:3px;padding:5px 4px;font-size:12px;background:#fffc;border:1px solid #281f1c21;border-radius:11px;min-height:48px}\n#tracks b{font:700 11px Arial,sans-serif;letter-spacing:.09em}\n#tracks span{max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#tracks [aria-current=true]{background:#242320;color:#fff}\n#tracks [aria-current=true] b{color:#ffa082}\n\n#watchShow,#lastVoice,#endListen{min-height:44px;gap:8px;border-radius:30px;padding:8px 16px;font-weight:700;background:#fff9;color:#55473f;font-size:14px;border:1px solid #69564020}\n#lastVoice{background:#622d36;color:#fff}\n#cinema{width:100%;max-width:none;max-height:none;height:100vh;height:100dvh;border-radius:0;padding:max(12px,env(safe-area-inset-top)) 5vw max(19px,env(safe-area-inset-bottom));background:#221c20;color:#fff9ed;overflow:hidden;isolation:isolate}\n#cinema[open]{display:flex;flex-direction:column;justify-content:space-between}\n#sceneGlow{position:absolute;inset:0;background-size:cover;background-position:center;filter:blur(55px);opacity:.31;z-index:-2}\n#cinema:before{content:\"\";position:absolute;inset:0;background:linear-gradient(170deg,#16110f50 30%,#130e1490 69%,#0e0c0cce);z-index:-1}\n#cinema header,#cinema footer{width:min(100%,540px);margin:auto;flex:none}\n#cinema header{display:flex;align-items:center;gap:16px}\n#cinema header b{font:italic 700 20px Georgia,serif;margin-right:auto}\n#sceneCount,#sceneLabel,#lastPage small{font:600 11px/1.5 system-ui;letter-spacing:.17em;color:#ffe2b6;overflow-wrap:anywhere}\n#cinema button{min-width:44px;min-height:44px;border-radius:30px}\n#exitShow,#cinema .scene-keys button{background:#ffffff19}\n#sceneStage{touch-action:pan-y;min-height:0;flex:1;width:min(100%,540px);display:grid;grid-template-rows:minmax(0,min(74vw,390px)) minmax(98px,auto);align-content:center;gap:clamp(15px,4vh,34px);margin:18px auto;user-select:none}\n#sceneArt{height:100%;max-height:min(74vw,390px);position:relative;aspect-ratio:1;align-self:end;justify-self:center}\n#sceneCover,#sceneDisc{position:absolute;width:100%;height:100%;inset:0;object-fit:contain;pointer-events:none;filter:drop-shadow(0 14px 18px #10090866);transition:transform .85s}\n#sceneDisc{border-radius:100%;transform:scale(.72);opacity:0}\n#cinema:not([data-step=middle]) #sceneDisc{opacity:1}\n#cinema:not([data-step=middle]) #sceneCover{transform:translateX(-17%) scale(.78) rotate(-5deg)}\n#cinema:not([data-step=middle]) #sceneDisc{transform:translateX(21%) scale(.77)}\n#sceneText{text-align:center;align-self:center;min-height:104px;max-height:31vh;overflow:auto;overflow-wrap:anywhere;padding:4px;word-break:keep-all}\n#sceneLine{font:600 clamp(18px,5.4vw,27px)/1.6 Batang,AppleMyungjo,Georgia,serif;margin-top:9px;text-wrap:balance}\n#cinema footer{text-align:center}\n.scene-rail{display:flex;gap:4px;margin-bottom:15px}\n.scene-rail i{height:3px;border-radius:4px;flex:1;background:linear-gradient(to right,#fff1d9 var(--fill),#ffffff30 0)}\n.scene-keys{display:flex;align-items:center;justify-content:center;gap:17px}\n#cinema #scenePlay{width:128px;background:#fff6e7;color:#342829;font-weight:700;gap:7px}\n#cinema button:disabled{opacity:.28}\n#endListen{margin-top:9px;background:#ffffff20;color:#fff}\n#lastPage{background:linear-gradient(140deg,#391c28,#612e38);color:#fff5e9;border-radius:24px;text-align:center;width:min(88vw,375px)}\n#lastPage h2{text-wrap:balance;font:600 23px/1.55 Batang,Georgia,serif;word-break:keep-all}\n#lastListen{min-height:54px;display:flex;margin:25px auto 12px;background:#fff8ed;color:#572632;gap:9px;padding:12px 26px;border-radius:45px;font-weight:700}\n#lastClose{min-height:44px;padding:0 18px}\n@media(prefers-reduced-motion:no-preference){#lastPage.speaking #lastListen{animation:halo 1.3s ease-out infinite}}\n@keyframes halo{from{box-shadow:0 0 0 0 #ffdbbd77}to{box-shadow:0 0 0 16px #ffdbbd00}}\n@media(max-height:480px){#sceneStage{grid-template-columns:42% 1fr;grid-template-rows:minmax(0,1fr);margin:8px auto}#sceneArt{max-height:min(28vw,165px);align-self:center}#sceneText{min-height:0;max-height:100%}#cinema footer{display:flex;flex-wrap:wrap;justify-content:center;gap:7px}.scene-rail{width:100%;flex:auto;margin:0}#endListen{margin:0}}\n@media(prefers-reduced-motion:reduce){#sceneCover,#sceneDisc{transition:none}}\n</style>\n</head>\n<body>\n@@OPENING@@\n<main id=\"recordPage\" @@HIDE@@>\n  <header class=\"head\">\n    <div class=\"brand\"><img src=\"@@MARK@@\" alt=\"\">Record Letter</div>\n    <h1><em>To.</em>@@TO@@</h1>\n  </header>\n  <div class=\"discbox\" id=\"deck\">\n    <button id=\"disk\" class=\"toggle\" aria-label=\"레코드 재생\" title=\"눌러서 재생 · 돌려서 재생 위치 변경\"><img id=\"spin\" src=\"@@VINYL@@\" alt=\"\"><img src=\"@@SHINE@@\" alt=\"\"></button>\n    <button id=\"flip\" aria-label=\"앨범 뒤집기\" aria-pressed=\"false\"><span id=\"faces\"><img src=\"@@COVER@@\" alt=\"@@TITLE@@\"><img src=\"@@LETTER@@\" alt=\"편지가 적힌 뒷면\">@@CLOUD@@</span></button>\n  </div>\n  <div class=\"player\">\n    <strong id=\"song\">@@SONG@@</strong>\n    <div id=\"tracks\">@@CHAPTERS@@</div>\n    <div class=\"seek\"><time id=\"now\">0:00</time><input id=\"seek\" aria-label=\"재생 위치\" type=\"range\" value=\"0\" min=\"0\" max=\"@@DURATION@@\" step=\"0.05\"><time id=\"len\">@@TIME@@</time></div>\n    <div class=\"row\">\n      <button class=\"toggle\">@@CONTROLS@@</button>\n      <button id=\"read\">@@MAIL@@편지 읽기</button>\n    </div>\n    <button id=\"watchShow\"><span>@@MOVIE@@</span>한 편의 영화로 보기</button>\n    <button id=\"lastVoice\" hidden><span>@@PULSE@@</span>마지막 목소리 듣기</button>\n    @@ROLLKEY@@\n    <button id=\"follow\" hidden>@@PULSE@@<span>노래에 맞춰 읽기</span></button>\n    <span id=\"hint\" class=\"hint\" role=\"status\">@@LISTENHINT@@</span>\n    <button id=\"repack\" hidden>봉투 다시 보기</button>\n  </div>\n</main>\n@@ROLL@@\n<dialog id=\"cinema\" aria-label=\"한 편의 영화로 보기\">\n  <div id=\"sceneGlow\"></div>\n  <header><b>Record Letter</b><span id=\"sceneCount\"></span><button id=\"exitShow\" aria-label=\"닫기\">@@CLOSE@@</button></header>\n  <div id=\"sceneStage\">\n    <div id=\"sceneArt\"><img id=\"sceneDisc\" alt=\"\"><img id=\"sceneCover\" alt=\"\"></div>\n    <div id=\"sceneText\"><small id=\"sceneLabel\"></small><p id=\"sceneLine\" aria-live=\"polite\" dir=\"auto\"></p></div>\n  </div>\n  <footer>\n    <div class=\"scene-rail\"></div>\n    <div class=\"scene-keys\"><button id=\"scenePrev\" aria-label=\"이전\">@@BACK@@</button><button id=\"scenePlay\" class=\"toggle\">@@CONTROLS@@</button><button id=\"sceneNext\" aria-label=\"다음\">@@NEXT@@</button></div>\n    <button id=\"endListen\" hidden><span>@@PULSE@@</span>마지막 목소리 듣기</button>\n  </footer>\n  <div hidden id=\"sceneWords\">@@WORDS@@</div>\n</dialog>\n<dialog id=\"lastPage\" aria-labelledby=\"lastLine\">\n  <small>HIDDEN TRACK</small><h2 id=\"lastLine\">마지막으로 꼭 해 주고 싶은 말.</h2>\n  <button id=\"lastListen\">@@PULSE@@<span>목소리 듣기</span></button>\n  <button id=\"lastClose\">닫기</button>\n</dialog>\n@@VOICE@@\n<dialog id=\"page\" aria-labelledby=\"address\">\n  <div class=\"read-tools\">\n    <button id=\"typeDown\" aria-label=\"글자 작게\">A−</button>\n    <button id=\"typeUp\" aria-label=\"글자 크게\">A+</button>\n    <button id=\"close\" aria-label=\"편지 닫기\">@@CLOSE@@</button>\n  </div>\n  <p class=\"address\" id=\"address\"><em>To.</em>@@TO@@</p>\n  <p id=\"body\">@@BODY@@</p>\n  @@STAMP@@\n  <p class=\"address end\"><em>From.</em>@@FROM@@</p>\n  <div class=\"meta\"><time>@@DATE@@</time><button class=\"toggle pill\">@@CONTROLS@@</button></div>\n</dialog>\n<dialog id=\"flowPage\" aria-label=\"노래에 맞춰 읽기\">\n  <div class=\"flow-top\"><strong id=\"flowTitle\">@@SONG@@</strong><button id=\"flowClose\" aria-label=\"편지 닫기\">@@CLOSE@@</button></div>\n  <div id=\"flowList\">@@CUES@@</div>\n  <div class=\"seek\"><time id=\"flowTime\">0:00</time><input id=\"flowSeek\" type=\"range\" min=\"0\" max=\"10000\" step=\"1\" value=\"0\" aria-label=\"재생 위치\"><time>@@TIME@@</time></div>\n  <footer><span class=\"hint\">줄을 누르면 그 위치부터 들어요.</span><button class=\"toggle pill\">@@CONTROLS@@</button></footer>\n</dialog>\n<audio id=\"audio\" preload=\"auto\" src=\"@@AUDIO@@\"></audio>\n<script>\n'use strict';\nconst get=id=>document.getElementById(id),audio=get('audio'),page=get('page'),seek=get('seek');\nconst chapters=Array.from(get('tracks').children),cross=@@FADE@@/2;\nfor(const [i,b] of chapters.entries())b.onclick=()=>{\n  audio.currentTime=+b.dataset.chapter+(i?cross:0);\n  if(audio.paused)toggle();\n  progress();\n};\n@@SCRUB@@\n@@FOLLOW@@\n@@WEATHER@@\n@@ROLLCODE@@\nconst flow=get('flowPage'),flowList=get('flowList');\nif(flowList.children.length){\n get('follow').hidden=false;\n get('follow').onclick=()=>{\n  flow.showModal();\n  get('flowClose').focus({preventScroll:true});\n  if(audio.paused)toggle();\n  followCues(flowList,audio.currentTime/Number(seek.max),true);\n  progress();\n };\n get('flowClose').onclick=()=>flow.close();\n for(const b of flowList.children)b.onclick=()=>{\n  if(audio.readyState)audio.currentTime=Number(b.dataset.beat)/10000*Number(seek.max);\n  if(audio.paused)toggle();\n  progress();\n };\n get('flowSeek').oninput=e=>{if(audio.readyState)audio.currentTime=Number(e.target.value)/10000*Number(seek.max);progress()};\n}\nconst time=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');\nfunction progress(){\n if(chapters.length){\n   const index=chapters.reduce((n,b,i)=>audio.currentTime>=Number(b.dataset.chapter)+cross?i:n,0);\n   if(chapters[index].getAttribute('aria-current')!=='true'){\n     chapters.forEach((b,i)=>b.setAttribute('aria-current',String(i===index)));\n     get('song').textContent=get('flowTitle').textContent=chapters[index].dataset.track;\n   }\n }\n const duration=Number.isFinite(audio.duration)&&audio.duration>0?audio.duration:Number(seek.max);\n seek.max=duration;seek.value=audio.currentTime||0;\n get('now').textContent=time(Number(seek.value));get('len').textContent=time(Math.round(duration));\n seek.style.setProperty('--p',(100*Number(seek.value)/duration)+'%');\n if(flow.open){\n   const ratio=(audio.currentTime||0)/duration;\n   followCues(flowList,ratio);\n   get('flowTime').textContent=time(audio.currentTime);\n   get('flowSeek').value=Math.round(ratio*10000);\n   get('flowSeek').style.setProperty('--p',ratio*100+'%');\n }\n}\nfunction status(){\n document.body.classList.toggle('playing',!audio.paused);\n document.querySelectorAll('.toggle').forEach(e=>e.setAttribute('aria-label',audio.paused?'재생':'일시 정지'));\n progress();\n}\nlet ticket=0;\nfunction unavailable(){get('hint').textContent='재생하려면 이 파일을 Chrome 또는 Edge로 열어 주세요.'}\nfunction toggle(){\n const attempt=++ticket;\n if(audio.paused){\n   if(audio.ended)audio.currentTime=0;\n   const timer=setTimeout(()=>{if(attempt===ticket&&!audio.paused&&audio.readyState<2){audio.pause();unavailable()}},5500);\n   audio.play().catch(e=>{if(e.name!=='AbortError')unavailable()}).finally(()=>clearTimeout(timer));\n }\n else audio.pause();\n}\naudio.volume=.8;\n// Scenes reference only the rendered artwork and text in this gift.\nconst cinema=get('cinema'),voice=get('voice'),last=get('lastPage');\nconst shots=[...document.querySelectorAll('#filmImage img')],face=get('faces').firstElementChild;\nconst words=[...get('sceneWords').children];\nconst who=get('address').lastChild.textContent,byline=document.querySelector('.address.end').lastChild.textContent;\nconst title=face.alt,frames=[{beat:0,line:who,tag:'TO',img:face}];\nif(!words.length)words.push({textContent:title,dataset:{beat:0}});\nconst start=shots.length ? .26 : .13;\nshots.forEach((img,i)=>frames.push({beat:.08+i*.18/shots.length,tag:'MEMORY  /  '+String(i+1).padStart(2,'0'),line:img.alt,img}));\nwords.forEach((w,i)=>frames.push({beat:start+(+w.dataset.beat)/10000*(.9-start),line:w.textContent,tag:'DEAR  /  '+who,img:shots[Math.floor(shots.length*i/words.length)]||face}));\nframes.push({beat:.9,line:byline,tag:'FROM',img:face});\nconst rail=cinema.querySelector('.scene-rail');\nlet scene=-1,drag=null;\nfor(let i=0;i<frames.length;i++){\n  const mark=document.createElement('i');rail.append(mark);\n}\nconst span=()=>Number.isFinite(audio.duration)&&audio.duration>0?audio.duration:Number(seek.max);\nfunction drawScene(){\n  if(!cinema.open)return;\n  const t=(audio.currentTime||0)/span();\n  let i=0;\n  while(i+1<frames.length&&t+.00001>=frames[i+1].beat)i++;\n  const f=frames[i],end=frames[i+1]?.beat||1;\n  if(i!==scene){\n    scene=i;\n    cinema.dataset.step=i===0?'intro':i===frames.length-1?'end':'middle';\n    const shot=get('sceneCover');\n    if(shot.src!==f.img.src){\n      shot.src=f.img.src;\n      get('sceneGlow').style.backgroundImage='url(\"'+shot.src+'\")';\n    }\n    get('sceneLabel').textContent=f.tag;\n    get('sceneLine').textContent=f.line;\n    get('sceneCount').textContent=String(i+1).padStart(2,'0')+'  /  '+String(frames.length).padStart(2,'0');\n    get('scenePrev').disabled=!i;\n    get('sceneNext').disabled=i===frames.length-1;\n    get('endListen').hidden=!voice||i!==frames.length-1;\n    if(!matchMedia('(prefers-reduced-motion:reduce)').matches)get('sceneText').animate?.([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:Math.min(620,(end-f.beat)*span()*330),easing:'ease-out'});\n    [...rail.children].forEach((bar,k)=>bar.style.setProperty('--fill',k<i?'100%':'0%'));\n  }\n  rail.children[i].style.setProperty('--fill',Math.min(100,Math.max(0,100*(t-f.beat)/(end-f.beat)))+'%');\n}\nfunction stepScene(dir){\n  const f=frames[scene+dir];if(!f)return;\n  if(audio.readyState){audio.currentTime=span()*f.beat;drawScene()}\n}\nfunction startCinema(resume=false){\n  get('sceneDisc').src=get('spin').src;\n  if(!resume&&audio.readyState)audio.currentTime=0;\n  cinema.showModal();scene=-1;drawScene();\n  if(audio.paused&&!resume)toggle();\n}\nget('watchShow').onclick=()=>startCinema();\nget('exitShow').onclick=()=>cinema.close();\nget('scenePrev').onclick=()=>stepScene(-1);get('sceneNext').onclick=()=>stepScene(1);\nget('sceneStage').onpointerdown=e=>{if(e.isPrimary){drag=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}};\nget('sceneStage').onpointerup=e=>{if(e.isPrimary&&drag!==null&&Math.abs(e.clientX-drag)>36)stepScene(e.clientX<drag?1:-1);drag=null};\nget('sceneStage').onpointercancel=()=>{drag=null};\ncinema.onkeydown=e=>{\n  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();stepScene(e.key==='ArrowRight'?1:-1)}\n};\nfor(const event of ['timeupdate','loadedmetadata','seeked','ended','play'])audio.addEventListener(event,drawScene);\nif(voice){\n  function reveal(){\n    if(last.open||document.hidden||get('recordPage').hidden)return;\n    audio.pause();voice.currentTime=0;\n    last.showModal();get('lastListen').focus({preventScroll:true});\n  }\n  get('lastVoice').hidden=false;\n  get('lastVoice').onclick=get('endListen').onclick=reveal;\n  audio.addEventListener('ended',reveal);\n  get('lastClose').onclick=()=>last.close();\n  last.addEventListener('close',()=>voice.pause());\n  document.addEventListener('visibilitychange',()=>{if(document.hidden)voice.pause()});\n  get('lastListen').onclick=()=>{\n    if(!voice.paused){voice.pause();return}\n    voice.play().catch(()=>{get('lastListen').lastChild.textContent='다시 시도'});\n  };\n  function vocal(){\n    get('lastListen').lastChild.textContent=voice.paused?(voice.ended?'다시 듣기':'목소리 듣기'):'일시 정지';\n    last.classList.toggle('speaking',!voice.paused);\n  }\n  for(const event of ['play','pause','ended'])voice.addEventListener(event,vocal);\n}\nif(get('firstLook')){\n  const paper=get('firstLook'),record=get('recordPage'),again=get('repack');\n  let opening=false;\n  function openParcel(sound){\n    if(opening)return;\n    opening=true;\n    if(sound&&audio.paused)toggle();\n    paper.classList.add('unfolded');\n    const show=()=>{\n      paper.hidden=true;record.hidden=false;again.hidden=false;\n      window.scrollTo(0,0);get('read').focus({preventScroll:true});\n      if(sound&&@@CINEMA@@&&!last.open)startCinema(true);\n      if(sound&&voice&&audio.ended)get('lastVoice').click();\n    };\n    if(matchMedia('(prefers-reduced-motion:reduce)').matches)show();\n    else setTimeout(show,1210);\n  }\n  get('openPlaying').onclick=()=>openParcel(true);\n  get('openQuiet').onclick=paper.querySelector('.envelope').onclick=()=>openParcel(false);\n  again.onclick=()=>{\n    audio.pause();if(audio.readyState)audio.currentTime=0;\n    record.hidden=true;paper.hidden=false;opening=false;\n    paper.classList.remove('unfolded');get('openPlaying').focus({preventScroll:true});window.scrollTo(0,0);\n  };\n}\ndocument.addEventListener('visibilitychange',()=>{if(document.hidden)audio.pause()});\ndiscGesture(get('disk'),get('spin'),audio,()=>{if(audio.paused)toggle()},progress);\naudio.addEventListener('error',unavailable);\nif(audio.error)unavailable();\nfor(const event of ['play','pause','ended','loadedmetadata','timeupdate','seeked'])audio.addEventListener(event,status);\ndocument.querySelectorAll('.toggle').forEach(e=>e.addEventListener('click',toggle));\nseek.oninput=()=>{if(audio.readyState)audio.currentTime=Number(seek.value);progress()};\nconst cover=get('flip');\nlet swipeStart=null,turned=false,adjust=0;\nfunction turnCover(){\n const back=get('deck').classList.toggle('reversed');\n get('flip').setAttribute('aria-pressed',String(back));\n get('hint').textContent=back?'편지 읽기를 누르면 크게 볼 수 있어요.':'앨범을 누르면 뒷면을 볼 수 있어요.';\n}\ncover.onpointerdown=e=>{\n turned=false;\n swipeStart=e.isPrimary&&e.pointerType!=='mouse'?{id:e.pointerId,x:e.clientX,y:e.clientY}:null;\n if(swipeStart)cover.setPointerCapture(e.pointerId);\n};\ncover.onpointercancel=()=>{swipeStart=null};\ncover.onpointerup=e=>{\n if(!swipeStart||swipeStart.id!==e.pointerId)return;\n const dx=e.clientX-swipeStart.x,dy=e.clientY-swipeStart.y;\n swipeStart=null;\n // A browser may omit the first synthetic click just after a horizontal drag.\n if(Math.hypot(dx,dy)<11||(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)*1.4)){turned=true;turnCover()}\n};\ncover.onclick=e=>{if(!turned||!e.detail)turnCover()};\nfunction resizeText(delta){\n adjust=Math.max(-2,Math.min(10,adjust+delta));\n get('body').style.setProperty('--adjust',adjust+'px');\n get('typeDown').disabled=adjust===-2;\n get('typeUp').disabled=adjust===10;\n}\nget('typeDown').onclick=()=>resizeText(-2);\nget('typeUp').onclick=()=>resizeText(2);\nget('read').onclick=()=>{page.showModal();page.scrollTop=0;get('close').focus({preventScroll:true})};\nget('close').onclick=()=>page.close();\npage.addEventListener('click',e=>{\n if(e.target!==page)return;\n const r=page.getBoundingClientRect();\n if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)page.close();\n});\nwindow.addEventListener('keydown',ev=>{\n if(get('filmPage')?.open||cinema.open||last.open)return;\n if(ev.key==='Escape'&&!page.open&&!flow.open&&parent!==window)parent.postMessage('recordletter:close','*');\n if(ev.code==='Space'&&!ev.target.closest('button,input')&&!get('recordPage').hidden){ev.preventDefault();if(!ev.repeat)toggle()}\n});\nstatus();\n</script>\n</body>\n</html>\n","<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\">\n<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; media-src data:; img-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; form-action 'none'\">\n<title>@@TITLE@@ · Record Letter</title>\n<link rel=\"icon\" href=\"@@MARK@@\">\n<style>\n@@WRAPSTYLE@@\n@@ROLLSTYLE@@\n:root{--paper:@@PAPER@@;--ink:@@INK@@;--accent:@@ACCENT@@;--desk:@@DESK@@;color-scheme:light;font:500 15px/1.4 \"Apple SD Gothic Neo\",\"Malgun Gothic\",sans-serif;letter-spacing:-.035em;color:#24221f}\n*{box-sizing:border-box}\n[hidden]{display:none!important}\nbody,p,h1{margin:0}\nbody{background:radial-gradient(ellipse at 65% 15%,#fff9,transparent 74%),linear-gradient(155deg,#f8f5ef,var(--desk));min-height:100vh;min-height:100dvh}\nbody:before{content:\"\";position:fixed;inset:0;pointer-events:none;opacity:.45;background:radial-gradient(#736b582f .65px,transparent .9px) 0 0/17px 17px}\nbutton{padding:0;display:inline-flex;align-items:center;justify-content:center;color:inherit;cursor:pointer;border:none;background:none;font:inherit;letter-spacing:inherit;touch-action:manipulation;-webkit-tap-highlight-color:transparent}\nbutton:focus-visible,input:focus-visible{outline:3px solid #cc4728;outline-offset:4px}\nbutton svg{width:20px;height:20px}\nmain{display:flex;align-items:center;justify-content:center;flex-direction:column;min-height:100vh;min-height:100svh;gap:clamp(20px,4.6vh,60px);padding:clamp(27px,5svh,56px) 0;position:relative}\n.brand{display:flex;gap:8px;align-items:center;font:italic bold 22px/1 Georgia,serif;letter-spacing:-1px}\n.brand img{width:27px;height:27px}\n.head{text-align:center;display:grid;gap:10px;justify-items:center;max-width:90vw}\nh1{font-size:clamp(18px,2.6vw,25px);font-weight:700;letter-spacing:-.055em;line-height:1.45;overflow-wrap:anywhere;word-break:keep-all}\nem{font-family:Georgia,serif;font-weight:bold;color:#df482e;font-size:1.2em;margin-right:6px}\n.discbox{position:relative;width:min(82vw,77svh,720px);min-width:min(82vw,330px);aspect-ratio:1.55;margin:6px 0 12px;perspective:1800px;isolation:isolate;animation:appear .8s ease}\n.discbox img,#faces{display:block;position:absolute;width:100%;height:100%;inset:0;user-select:none;-webkit-user-drag:none}\n#disk,#flip{position:absolute;aspect-ratio:1;transform-style:preserve-3d;transition:transform .85s cubic-bezier(.22,.8,.22,1)}\n#disk{right:0;top:1.5%;height:97%;border-radius:50%;box-shadow:1px 4px 4px #35230540,1px 15px 25px -9px #30200b61}\n#disk img{border-radius:50%}\n#spin{animation:turn 5.6s linear infinite;animation-play-state:paused}\n.playing #spin{animation-play-state:running}\n.playing #disk{transform:translateX(4%)}\n#flip{left:0;top:0;height:100%;z-index:1;touch-action:pan-y pinch-zoom;-webkit-user-select:none;user-select:none}\n#faces{transform-style:preserve-3d;border-radius:2px;transition:transform .75s cubic-bezier(.3,.14,.15,1);box-shadow:0 1px 3px #33200762,1px 5px 7px #372d1e29,0 22px 35px -10px #301e0447}\n#faces img{border-radius:2px;backface-visibility:hidden;-webkit-backface-visibility:hidden;transform:translateZ(.6px)}\n#faces canvas{display:block;position:absolute;inset:0;width:100%;height:100%;pointer-events:none;transform:translateZ(.8px);backface-visibility:hidden;-webkit-backface-visibility:hidden}\n#faces img+img{transform:rotateY(180deg) translateZ(.6px)}\n.reversed #faces{transform:rotateY(-180deg)}\n.reversed #flip{transform:translateX(19%)}\n.reversed #disk{transform:translateX(-15%)}\n@keyframes turn{to{transform:rotate(1turn)}}\n@keyframes appear{from{opacity:.1;transform:translateY(12px)}}\n.player{width:min(86vw,435px);text-align:center;display:grid;justify-items:center;gap:15px}\n#song{font:700 19px/1.3 Arial,\"Apple SD Gothic Neo\",\"Malgun Gothic\",sans-serif;letter-spacing:-.05em;max-width:min(86vw,410px);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.seek{display:flex;align-items:center;gap:10px;width:100%;font:500 12px/1 Arial,sans-serif;font-variant-numeric:tabular-nums;color:#6a665e;letter-spacing:0}\ninput{flex:1;min-width:0;-webkit-appearance:none;appearance:none;background:linear-gradient(to right,#ed5133 var(--p,0%),#29272128 var(--p,0%)) no-repeat center / 100% 4px;height:20px;margin:0;cursor:pointer}\ninput::-webkit-slider-thumb{appearance:none;width:12px;height:12px;border-radius:50%;background:#ed5133}\ninput::-moz-range-thumb{border:0;width:12px;height:12px;border-radius:50%;background:#ed5133}\n.row{display:flex;align-items:center;gap:10px;justify-content:center}\n.row button,.pill{font-weight:700;font-size:14px;gap:8px;min-height:47px;min-width:112px;padding:0 20px;border-radius:45px;background:#fffdf8;box-shadow:0 1px 4px #22200c14}\n.row .toggle{background:#242320;color:#fffdf8}\n.row button:hover,.pill:hover{transform:translateY(-2px)}\nlabel,small{font-size:13px;color:#706e68}\n.hint{font-size:13px;color:#6e6c64;word-break:keep-all}\n.playing .playIcon,body:not(.playing) .pauseIcon{display:none}\ndialog{position:fixed;max-width:94vw;max-height:90svh;overflow:auto;width:525px;padding:clamp(22px,5vw,42px);border:0;background:var(--paper);color:var(--ink);border-radius:12px;box-shadow:0 14px 58px #34231220}\ndialog[open]{animation:appear .32s ease}\ndialog::backdrop{background:#201b1260;backdrop-filter:blur(5px)}\n#page{padding-top:0;overscroll-behavior:contain;scroll-padding-top:74px}\n.read-tools{display:flex;align-items:center;gap:6px;position:sticky;top:0;z-index:2;background:var(--paper);border-bottom:1px solid #98877142;padding:12px 0 11px;margin-bottom:22px}\n.read-tools button{width:44px;height:44px;border-radius:50%;background:#8d81781e;color:inherit;font:600 17px/1 Georgia,serif;letter-spacing:0}\n.read-tools button:disabled{opacity:.38;cursor:default}\n.read-tools #typeDown{font-size:14px}\n.read-tools #close{margin-left:auto}\n#body{font:400 calc(clamp(16px,4.4vw,19px) + var(--adjust,0px))/1.86 Batang,\"AppleMyungjo\",serif;white-space:pre-wrap;overflow-wrap:anywhere;word-break:keep-all;letter-spacing:-.035em;margin:23px 0}\n.address{font:600 19px/1.45 Batang,\"AppleMyungjo\",serif;word-break:keep-all;overflow-wrap:anywhere;padding-right:20px}\n.address em{color:var(--accent)}\n.gift-stamp{display:block;margin:5px 0 13px auto;width:80px;height:80px;object-fit:cover;transform:rotate(6deg);border:5px solid #fffdf5;outline:4px dotted #fffdf5;box-shadow:0 2px 9px #37230026}\n.end{text-align:right;padding-right:0}\n.meta{margin-top:30px;display:flex;align-items:center;justify-content:space-between;gap:12px}\n.meta time{color:var(--accent);font:italic bold 16px Georgia,serif;letter-spacing:0}\n.meta .toggle{background:#282622;color:white;border:1px solid #ffffff60}\n@media(max-width:580px){\n  main{gap:clamp(24px,5.6svh,52px);padding:34px 0}\n  .discbox{width:87vw;min-width:0}\n  .reversed #flip{transform:translateX(27.5%) scale(1.25)}\n  .reversed #disk{transform:translateX(-27%)}\n  .player{width:82vw;gap:13px}\n  .row button{min-width:0;min-height:45px;font-size:14px}\n  .hint{font-size:12px}\n}\n#follow{border-radius:25px;gap:7px;font-weight:650;font-size:14px;padding:0 17px;min-height:45px;color:#382721;background:#fff9}\n#flowPage{background:radial-gradient(ellipse at 90% 0%,#384049,transparent 70%),#1d1e20;box-shadow:0 20px 60px #12121244;color:#fcf8f1;border-radius:24px;padding:19px 23px;max-height:96dvh;height:min(700px,96dvh);overscroll-behavior:contain}\n#flowPage[open]{display:flex;flex-direction:column;gap:12px}\n#flowPage .flow-top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex:none}\n#flowClose{width:44px;height:44px;background:#ffffff15;border-radius:50%;flex:none}\n#flowTitle{font-size:18px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#flowList{flex:1;min-height:105px;overflow:auto;overscroll-behavior:contain;scrollbar-width:none;mask-image:linear-gradient(transparent,#000 11%,#000 91%,transparent);padding:30px 0}\n#flowList button{min-height:48px;width:100%;display:flex;text-align:left;justify-content:flex-start;font:600 clamp(18px,5.6vw,25px)/1.55 Batang,\"AppleMyungjo\",serif;color:#bdbcb9;transition:color .15s;overflow-wrap:anywhere;word-break:keep-all;padding:9px 4px}\n#flowList button[aria-current=true]{color:#ffb498;text-shadow:0 1px 24px #ff90603d}\n#flowPage .toggle{background:#fffefa;color:#262420}\n#flowPage .seek{width:100%;color:#f1ede6;margin-bottom:5px}\n#flowPage time{color:#eeeae4}\n#flowPage input{width:100%;accent-color:#ff7148;background:linear-gradient(to right,#ff704c var(--p,0%),#ffffff45 var(--p,0%)) no-repeat center/100% 4px;height:42px}\n#flowPage .hint{color:#d0cecb}\n#flowPage footer{display:flex;gap:9px;align-items:center;justify-content:space-between}\n@media(max-width:550px){\n #flowPage{width:100%;height:100dvh;max-width:100%;max-height:100dvh;inset:0;margin:0;border-radius:0;padding:max(12px,env(safe-area-inset-top)) 21px max(20px,env(safe-area-inset-bottom))}\n}\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n#tracks{display:flex;max-width:min(90vw,414px);width:100%;gap:6px}\n#tracks:empty{display:none}\n#tracks button{flex:1 1 0%;min-width:0;flex-direction:column;gap:3px;padding:5px 4px;font-size:12px;background:#fffc;border:1px solid #281f1c21;border-radius:11px;min-height:48px}\n#tracks b{font:700 11px Arial,sans-serif;letter-spacing:.09em}\n#tracks span{max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#tracks [aria-current=true]{background:#242320;color:#fff}\n#tracks [aria-current=true] b{color:#ffa082}\n\n#watchShow,#lastVoice,#endListen{min-height:44px;gap:8px;border-radius:30px;padding:8px 16px;font-weight:700;background:#fff9;color:#55473f;font-size:14px;border:1px solid #69564020}\n#lastVoice{background:#622d36;color:#fff}\n#cinema{width:100%;max-width:none;max-height:none;height:100vh;height:100dvh;border-radius:0;padding:max(12px,env(safe-area-inset-top)) 5vw max(19px,env(safe-area-inset-bottom));background:#221c20;color:#fff9ed;overflow:hidden;isolation:isolate}\n#cinema[open]{display:flex;flex-direction:column;justify-content:space-between}\n#sceneGlow{position:absolute;inset:0;background-size:cover;background-position:center;filter:blur(55px);opacity:.31;z-index:-2}\n#cinema:before{content:\"\";position:absolute;inset:0;background:linear-gradient(170deg,#16110f50 30%,#130e1490 69%,#0e0c0cce);z-index:-1}\n#cinema header,#cinema footer{width:min(100%,540px);margin:auto;flex:none}\n#cinema header{display:flex;align-items:center;gap:16px}\n#cinema header b{font:italic 700 20px Georgia,serif;margin-right:auto}\n#sceneCount,#sceneLabel,#lastPage small{font:600 11px/1.5 system-ui;letter-spacing:.17em;color:#ffe2b6;overflow-wrap:anywhere}\n#cinema button{min-width:44px;min-height:44px;border-radius:30px}\n#exitShow,#cinema .scene-keys button{background:#ffffff19}\n#sceneStage{touch-action:pan-y;min-height:0;flex:1;width:min(100%,540px);display:grid;grid-template-rows:minmax(0,min(74vw,390px)) minmax(98px,auto);align-content:center;gap:clamp(15px,4vh,34px);margin:18px auto;user-select:none}\n#sceneArt{height:100%;max-height:min(74vw,390px);position:relative;aspect-ratio:1;align-self:end;justify-self:center}\n#sceneCover,#sceneDisc{position:absolute;width:100%;height:100%;inset:0;object-fit:contain;pointer-events:none;filter:drop-shadow(0 14px 18px #10090866);transition:transform .85s}\n#sceneDisc{border-radius:100%;transform:scale(.72);opacity:0}\n#cinema:not([data-step=middle]) #sceneDisc{opacity:1}\n#cinema:not([data-step=middle]) #sceneCover{transform:translateX(-17%) scale(.78) rotate(-5deg)}\n#cinema:not([data-step=middle]) #sceneDisc{transform:translateX(21%) scale(.77)}\n#sceneText{text-align:center;align-self:center;min-height:104px;max-height:31vh;overflow:auto;overflow-wrap:anywhere;padding:4px;word-break:keep-all}\n#sceneLine{font:600 clamp(18px,5.4vw,27px)/1.6 Batang,AppleMyungjo,Georgia,serif;margin-top:9px;text-wrap:balance}\n#cinema footer{text-align:center}\n.scene-rail{display:flex;gap:4px;margin-bottom:15px}\n.scene-rail i{height:3px;border-radius:4px;flex:1;background:linear-gradient(to right,#fff1d9 var(--fill),#ffffff30 0)}\n.scene-keys{display:flex;align-items:center;justify-content:center;gap:17px}\n#cinema #scenePlay{width:128px;background:#fff6e7;color:#342829;font-weight:700;gap:7px}\n#cinema button:disabled{opacity:.28}\n#endListen{margin-top:9px;background:#ffffff20;color:#fff}\n#lastPage{background:linear-gradient(140deg,#391c28,#612e38);color:#fff5e9;border-radius:24px;text-align:center;width:min(88vw,375px)}\n#lastPage h2{text-wrap:balance;font:600 23px/1.55 Batang,Georgia,serif;word-break:keep-all}\n#lastListen{min-height:54px;display:flex;margin:25px auto 12px;background:#fff8ed;color:#572632;gap:9px;padding:12px 26px;border-radius:45px;font-weight:700}\n#lastClose{min-height:44px;padding:0 18px}\n@media(prefers-reduced-motion:no-preference){#lastPage.speaking #lastListen{animation:halo 1.3s ease-out infinite}}\n@keyframes halo{from{box-shadow:0 0 0 0 #ffdbbd77}to{box-shadow:0 0 0 16px #ffdbbd00}}\n@media(max-height:480px){#sceneStage{grid-template-columns:42% 1fr;grid-template-rows:minmax(0,1fr);margin:8px auto}#sceneArt{max-height:min(28vw,165px);align-self:center}#sceneText{min-height:0;max-height:100%}#cinema footer{display:flex;flex-wrap:wrap;justify-content:center;gap:7px}.scene-rail{width:100%;flex:auto;margin:0}#endListen{margin:0}}\n@media(prefers-reduced-motion:reduce){#sceneCover,#sceneDisc{transition:none}}\n</style>\n</head>\n<body>\n@@OPENING@@\n<main id=\"recordPage\" @@HIDE@@>\n  <header class=\"head\">\n    <div class=\"brand\"><img src=\"@@MARK@@\" alt=\"\">Record Letter</div>\n    <h1><em>To.</em>@@TO@@</h1>\n  </header>\n  <div class=\"discbox\" id=\"deck\">\n    <button id=\"disk\" class=\"toggle\" aria-label=\"Play record\" title=\"Tap to play, spin to seek\"><img id=\"spin\" src=\"@@VINYL@@\" alt=\"\"><img src=\"@@SHINE@@\" alt=\"\"></button>\n    <button id=\"flip\" aria-label=\"Flip the record sleeve\" aria-pressed=\"false\"><span id=\"faces\"><img src=\"@@COVER@@\" alt=\"@@TITLE@@\"><img src=\"@@LETTER@@\" alt=\"Back with your letter\">@@CLOUD@@</span></button>\n  </div>\n  <div class=\"player\">\n    <strong id=\"song\">@@SONG@@</strong>\n    <div id=\"tracks\">@@CHAPTERS@@</div>\n    <div class=\"seek\"><time id=\"now\">0:00</time><input id=\"seek\" aria-label=\"Playback position\" type=\"range\" value=\"0\" min=\"0\" max=\"@@DURATION@@\" step=\"0.05\"><time id=\"len\">@@TIME@@</time></div>\n    <div class=\"row\">\n      <button class=\"toggle\">@@CONTROLS@@</button>\n      <button id=\"read\">@@MAIL@@Read letter</button>\n    </div>\n    <button id=\"watchShow\"><span>@@MOVIE@@</span>Watch as a film</button>\n    <button id=\"lastVoice\" hidden><span>@@PULSE@@</span>Hear the last words</button>\n    @@ROLLKEY@@\n    <button id=\"follow\" hidden>@@PULSE@@<span>Read in sync</span></button>\n    <span id=\"hint\" class=\"hint\" role=\"status\">@@LISTENHINT@@</span>\n    <button id=\"repack\" hidden>View envelope again</button>\n  </div>\n</main>\n@@ROLL@@\n<dialog id=\"cinema\" aria-label=\"Watch as a film\">\n  <div id=\"sceneGlow\"></div>\n  <header><b>Record Letter</b><span id=\"sceneCount\"></span><button id=\"exitShow\" aria-label=\"Close\">@@CLOSE@@</button></header>\n  <div id=\"sceneStage\">\n    <div id=\"sceneArt\"><img id=\"sceneDisc\" alt=\"\"><img id=\"sceneCover\" alt=\"\"></div>\n    <div id=\"sceneText\"><small id=\"sceneLabel\"></small><p id=\"sceneLine\" aria-live=\"polite\" dir=\"auto\"></p></div>\n  </div>\n  <footer>\n    <div class=\"scene-rail\"></div>\n    <div class=\"scene-keys\"><button id=\"scenePrev\" aria-label=\"Back\">@@BACK@@</button><button id=\"scenePlay\" class=\"toggle\">@@CONTROLS@@</button><button id=\"sceneNext\" aria-label=\"Next\">@@NEXT@@</button></div>\n    <button id=\"endListen\" hidden><span>@@PULSE@@</span>Hear the last words</button>\n  </footer>\n  <div hidden id=\"sceneWords\">@@WORDS@@</div>\n</dialog>\n<dialog id=\"lastPage\" aria-labelledby=\"lastLine\">\n  <small>HIDDEN TRACK</small><h2 id=\"lastLine\">One last thing I wanted to tell you.</h2>\n  <button id=\"lastListen\">@@PULSE@@<span>Play voice</span></button>\n  <button id=\"lastClose\">Close</button>\n</dialog>\n@@VOICE@@\n<dialog id=\"page\" aria-labelledby=\"address\">\n  <div class=\"read-tools\">\n    <button id=\"typeDown\" aria-label=\"Smaller text\">A−</button>\n    <button id=\"typeUp\" aria-label=\"Larger text\">A+</button>\n    <button id=\"close\" aria-label=\"Close letter\">@@CLOSE@@</button>\n  </div>\n  <p class=\"address\" id=\"address\"><em>To.</em>@@TO@@</p>\n  <p id=\"body\">@@BODY@@</p>\n  @@STAMP@@\n  <p class=\"address end\"><em>From.</em>@@FROM@@</p>\n  <div class=\"meta\"><time>@@DATE@@</time><button class=\"toggle pill\">@@CONTROLS@@</button></div>\n</dialog>\n<dialog id=\"flowPage\" aria-label=\"Read in sync\">\n  <div class=\"flow-top\"><strong id=\"flowTitle\">@@SONG@@</strong><button id=\"flowClose\" aria-label=\"Close letter\">@@CLOSE@@</button></div>\n  <div id=\"flowList\">@@CUES@@</div>\n  <div class=\"seek\"><time id=\"flowTime\">0:00</time><input id=\"flowSeek\" type=\"range\" min=\"0\" max=\"10000\" step=\"1\" value=\"0\" aria-label=\"Playback position\"><time>@@TIME@@</time></div>\n  <footer><span class=\"hint\">Tap a line to listen from there.</span><button class=\"toggle pill\">@@CONTROLS@@</button></footer>\n</dialog>\n<audio id=\"audio\" preload=\"auto\" src=\"@@AUDIO@@\"></audio>\n<script>\n'use strict';\nconst get=id=>document.getElementById(id),audio=get('audio'),page=get('page'),seek=get('seek');\nconst chapters=Array.from(get('tracks').children),cross=@@FADE@@/2;\nfor(const [i,b] of chapters.entries())b.onclick=()=>{\n  audio.currentTime=+b.dataset.chapter+(i?cross:0);\n  if(audio.paused)toggle();\n  progress();\n};\n@@SCRUB@@\n@@FOLLOW@@\n@@WEATHER@@\n@@ROLLCODE@@\nconst flow=get('flowPage'),flowList=get('flowList');\nif(flowList.children.length){\n get('follow').hidden=false;\n get('follow').onclick=()=>{\n  flow.showModal();\n  get('flowClose').focus({preventScroll:true});\n  if(audio.paused)toggle();\n  followCues(flowList,audio.currentTime/Number(seek.max),true);\n  progress();\n };\n get('flowClose').onclick=()=>flow.close();\n for(const b of flowList.children)b.onclick=()=>{\n  if(audio.readyState)audio.currentTime=Number(b.dataset.beat)/10000*Number(seek.max);\n  if(audio.paused)toggle();\n  progress();\n };\n get('flowSeek').oninput=e=>{if(audio.readyState)audio.currentTime=Number(e.target.value)/10000*Number(seek.max);progress()};\n}\nconst time=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');\nfunction progress(){\n if(chapters.length){\n   const index=chapters.reduce((n,b,i)=>audio.currentTime>=Number(b.dataset.chapter)+cross?i:n,0);\n   if(chapters[index].getAttribute('aria-current')!=='true'){\n     chapters.forEach((b,i)=>b.setAttribute('aria-current',String(i===index)));\n     get('song').textContent=get('flowTitle').textContent=chapters[index].dataset.track;\n   }\n }\n const duration=Number.isFinite(audio.duration)&&audio.duration>0?audio.duration:Number(seek.max);\n seek.max=duration;seek.value=audio.currentTime||0;\n get('now').textContent=time(Number(seek.value));get('len').textContent=time(Math.round(duration));\n seek.style.setProperty('--p',(100*Number(seek.value)/duration)+'%');\n if(flow.open){\n   const ratio=(audio.currentTime||0)/duration;\n   followCues(flowList,ratio);\n   get('flowTime').textContent=time(audio.currentTime);\n   get('flowSeek').value=Math.round(ratio*10000);\n   get('flowSeek').style.setProperty('--p',ratio*100+'%');\n }\n}\nfunction status(){\n document.body.classList.toggle('playing',!audio.paused);\n document.querySelectorAll('.toggle').forEach(e=>e.setAttribute('aria-label',audio.paused?\"Play\":\"Pause\"));\n progress();\n}\nlet ticket=0;\nfunction unavailable(){get('hint').textContent=\"Open this file in Chrome or Edge to play the audio.\"}\nfunction toggle(){\n const attempt=++ticket;\n if(audio.paused){\n   if(audio.ended)audio.currentTime=0;\n   const timer=setTimeout(()=>{if(attempt===ticket&&!audio.paused&&audio.readyState<2){audio.pause();unavailable()}},5500);\n   audio.play().catch(e=>{if(e.name!=='AbortError')unavailable()}).finally(()=>clearTimeout(timer));\n }\n else audio.pause();\n}\naudio.volume=.8;\n// Scenes reference only the rendered artwork and text in this gift.\nconst cinema=get('cinema'),voice=get('voice'),last=get('lastPage');\nconst shots=[...document.querySelectorAll('#filmImage img')],face=get('faces').firstElementChild;\nconst words=[...get('sceneWords').children];\nconst who=get('address').lastChild.textContent,byline=document.querySelector('.address.end').lastChild.textContent;\nconst title=face.alt,frames=[{beat:0,line:who,tag:'TO',img:face}];\nif(!words.length)words.push({textContent:title,dataset:{beat:0}});\nconst start=shots.length ? .26 : .13;\nshots.forEach((img,i)=>frames.push({beat:.08+i*.18/shots.length,tag:'MEMORY  /  '+String(i+1).padStart(2,'0'),line:img.alt,img}));\nwords.forEach((w,i)=>frames.push({beat:start+(+w.dataset.beat)/10000*(.9-start),line:w.textContent,tag:'DEAR  /  '+who,img:shots[Math.floor(shots.length*i/words.length)]||face}));\nframes.push({beat:.9,line:byline,tag:'FROM',img:face});\nconst rail=cinema.querySelector('.scene-rail');\nlet scene=-1,drag=null;\nfor(let i=0;i<frames.length;i++){\n  const mark=document.createElement('i');rail.append(mark);\n}\nconst span=()=>Number.isFinite(audio.duration)&&audio.duration>0?audio.duration:Number(seek.max);\nfunction drawScene(){\n  if(!cinema.open)return;\n  const t=(audio.currentTime||0)/span();\n  let i=0;\n  while(i+1<frames.length&&t+.00001>=frames[i+1].beat)i++;\n  const f=frames[i],end=frames[i+1]?.beat||1;\n  if(i!==scene){\n    scene=i;\n    cinema.dataset.step=i===0?'intro':i===frames.length-1?'end':'middle';\n    const shot=get('sceneCover');\n    if(shot.src!==f.img.src){\n      shot.src=f.img.src;\n      get('sceneGlow').style.backgroundImage='url(\"'+shot.src+'\")';\n    }\n    get('sceneLabel').textContent=f.tag;\n    get('sceneLine').textContent=f.line;\n    get('sceneCount').textContent=String(i+1).padStart(2,'0')+'  /  '+String(frames.length).padStart(2,'0');\n    get('scenePrev').disabled=!i;\n    get('sceneNext').disabled=i===frames.length-1;\n    get('endListen').hidden=!voice||i!==frames.length-1;\n    if(!matchMedia('(prefers-reduced-motion:reduce)').matches)get('sceneText').animate?.([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:Math.min(620,(end-f.beat)*span()*330),easing:'ease-out'});\n    [...rail.children].forEach((bar,k)=>bar.style.setProperty('--fill',k<i?'100%':'0%'));\n  }\n  rail.children[i].style.setProperty('--fill',Math.min(100,Math.max(0,100*(t-f.beat)/(end-f.beat)))+'%');\n}\nfunction stepScene(dir){\n  const f=frames[scene+dir];if(!f)return;\n  if(audio.readyState){audio.currentTime=span()*f.beat;drawScene()}\n}\nfunction startCinema(resume=false){\n  get('sceneDisc').src=get('spin').src;\n  if(!resume&&audio.readyState)audio.currentTime=0;\n  cinema.showModal();scene=-1;drawScene();\n  if(audio.paused&&!resume)toggle();\n}\nget('watchShow').onclick=()=>startCinema();\nget('exitShow').onclick=()=>cinema.close();\nget('scenePrev').onclick=()=>stepScene(-1);get('sceneNext').onclick=()=>stepScene(1);\nget('sceneStage').onpointerdown=e=>{if(e.isPrimary){drag=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}};\nget('sceneStage').onpointerup=e=>{if(e.isPrimary&&drag!==null&&Math.abs(e.clientX-drag)>36)stepScene(e.clientX<drag?1:-1);drag=null};\nget('sceneStage').onpointercancel=()=>{drag=null};\ncinema.onkeydown=e=>{\n  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();stepScene(e.key==='ArrowRight'?1:-1)}\n};\nfor(const event of ['timeupdate','loadedmetadata','seeked','ended','play'])audio.addEventListener(event,drawScene);\nif(voice){\n  function reveal(){\n    if(last.open||document.hidden||get('recordPage').hidden)return;\n    audio.pause();voice.currentTime=0;\n    last.showModal();get('lastListen').focus({preventScroll:true});\n  }\n  get('lastVoice').hidden=false;\n  get('lastVoice').onclick=get('endListen').onclick=reveal;\n  audio.addEventListener('ended',reveal);\n  get('lastClose').onclick=()=>last.close();\n  last.addEventListener('close',()=>voice.pause());\n  document.addEventListener('visibilitychange',()=>{if(document.hidden)voice.pause()});\n  get('lastListen').onclick=()=>{\n    if(!voice.paused){voice.pause();return}\n    voice.play().catch(()=>{get('lastListen').lastChild.textContent=\"Try again\"});\n  };\n  function vocal(){\n    get('lastListen').lastChild.textContent=voice.paused?(voice.ended?\"Play again\":\"Play voice\"):\"Pause\";\n    last.classList.toggle('speaking',!voice.paused);\n  }\n  for(const event of ['play','pause','ended'])voice.addEventListener(event,vocal);\n}\nif(get('firstLook')){\n  const paper=get('firstLook'),record=get('recordPage'),again=get('repack');\n  let opening=false;\n  function openParcel(sound){\n    if(opening)return;\n    opening=true;\n    if(sound&&audio.paused)toggle();\n    paper.classList.add('unfolded');\n    const show=()=>{\n      paper.hidden=true;record.hidden=false;again.hidden=false;\n      window.scrollTo(0,0);get('read').focus({preventScroll:true});\n      if(sound&&@@CINEMA@@&&!last.open)startCinema(true);\n      if(sound&&voice&&audio.ended)get('lastVoice').click();\n    };\n    if(matchMedia('(prefers-reduced-motion:reduce)').matches)show();\n    else setTimeout(show,1210);\n  }\n  get('openPlaying').onclick=()=>openParcel(true);\n  get('openQuiet').onclick=paper.querySelector('.envelope').onclick=()=>openParcel(false);\n  again.onclick=()=>{\n    audio.pause();if(audio.readyState)audio.currentTime=0;\n    record.hidden=true;paper.hidden=false;opening=false;\n    paper.classList.remove('unfolded');get('openPlaying').focus({preventScroll:true});window.scrollTo(0,0);\n  };\n}\ndocument.addEventListener('visibilitychange',()=>{if(document.hidden)audio.pause()});\ndiscGesture(get('disk'),get('spin'),audio,()=>{if(audio.paused)toggle()},progress);\naudio.addEventListener('error',unavailable);\nif(audio.error)unavailable();\nfor(const event of ['play','pause','ended','loadedmetadata','timeupdate','seeked'])audio.addEventListener(event,status);\ndocument.querySelectorAll('.toggle').forEach(e=>e.addEventListener('click',toggle));\nseek.oninput=()=>{if(audio.readyState)audio.currentTime=Number(seek.value);progress()};\nconst cover=get('flip');\nlet swipeStart=null,turned=false,adjust=0;\nfunction turnCover(){\n const back=get('deck').classList.toggle('reversed');\n get('flip').setAttribute('aria-pressed',String(back));\n get('hint').textContent=back?\"Tap Read letter for a larger view.\":\"Tap the cover to see the back.\";\n}\ncover.onpointerdown=e=>{\n turned=false;\n swipeStart=e.isPrimary&&e.pointerType!=='mouse'?{id:e.pointerId,x:e.clientX,y:e.clientY}:null;\n if(swipeStart)cover.setPointerCapture(e.pointerId);\n};\ncover.onpointercancel=()=>{swipeStart=null};\ncover.onpointerup=e=>{\n if(!swipeStart||swipeStart.id!==e.pointerId)return;\n const dx=e.clientX-swipeStart.x,dy=e.clientY-swipeStart.y;\n swipeStart=null;\n // A browser may omit the first synthetic click just after a horizontal drag.\n if(Math.hypot(dx,dy)<11||(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)*1.4)){turned=true;turnCover()}\n};\ncover.onclick=e=>{if(!turned||!e.detail)turnCover()};\nfunction resizeText(delta){\n adjust=Math.max(-2,Math.min(10,adjust+delta));\n get('body').style.setProperty('--adjust',adjust+'px');\n get('typeDown').disabled=adjust===-2;\n get('typeUp').disabled=adjust===10;\n}\nget('typeDown').onclick=()=>resizeText(-2);\nget('typeUp').onclick=()=>resizeText(2);\nget('read').onclick=()=>{page.showModal();page.scrollTop=0;get('close').focus({preventScroll:true})};\nget('close').onclick=()=>page.close();\npage.addEventListener('click',e=>{\n if(e.target!==page)return;\n const r=page.getBoundingClientRect();\n if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)page.close();\n});\nwindow.addEventListener('keydown',ev=>{\n if(get('filmPage')?.open||cinema.open||last.open)return;\n if(ev.key==='Escape'&&!page.open&&!flow.open&&parent!==window)parent.postMessage('recordletter:close','*');\n if(ev.code==='Space'&&!ev.target.closest('button,input')&&!get('recordPage').hidden){ev.preventDefault();if(!ev.repeat)toggle()}\n});\nstatus();\n</script>\n</body>\n</html>\n","<!doctype html>\n<html lang=\"ja\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\">\n<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; media-src data:; img-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; form-action 'none'\">\n<title>@@TITLE@@ · Record Letter</title>\n<link rel=\"icon\" href=\"@@MARK@@\">\n<style>\n@@WRAPSTYLE@@\n@@ROLLSTYLE@@\n:root{--paper:@@PAPER@@;--ink:@@INK@@;--accent:@@ACCENT@@;--desk:@@DESK@@;color-scheme:light;font:500 15px/1.4 \"Apple SD Gothic Neo\",\"Malgun Gothic\",sans-serif;letter-spacing:-.035em;color:#24221f}\n*{box-sizing:border-box}\n[hidden]{display:none!important}\nbody,p,h1{margin:0}\nbody{background:radial-gradient(ellipse at 65% 15%,#fff9,transparent 74%),linear-gradient(155deg,#f8f5ef,var(--desk));min-height:100vh;min-height:100dvh}\nbody:before{content:\"\";position:fixed;inset:0;pointer-events:none;opacity:.45;background:radial-gradient(#736b582f .65px,transparent .9px) 0 0/17px 17px}\nbutton{padding:0;display:inline-flex;align-items:center;justify-content:center;color:inherit;cursor:pointer;border:none;background:none;font:inherit;letter-spacing:inherit;touch-action:manipulation;-webkit-tap-highlight-color:transparent}\nbutton:focus-visible,input:focus-visible{outline:3px solid #cc4728;outline-offset:4px}\nbutton svg{width:20px;height:20px}\nmain{display:flex;align-items:center;justify-content:center;flex-direction:column;min-height:100vh;min-height:100svh;gap:clamp(20px,4.6vh,60px);padding:clamp(27px,5svh,56px) 0;position:relative}\n.brand{display:flex;gap:8px;align-items:center;font:italic bold 22px/1 Georgia,serif;letter-spacing:-1px}\n.brand img{width:27px;height:27px}\n.head{text-align:center;display:grid;gap:10px;justify-items:center;max-width:90vw}\nh1{font-size:clamp(18px,2.6vw,25px);font-weight:700;letter-spacing:-.055em;line-height:1.45;overflow-wrap:anywhere;word-break:keep-all}\nem{font-family:Georgia,serif;font-weight:bold;color:#df482e;font-size:1.2em;margin-right:6px}\n.discbox{position:relative;width:min(82vw,77svh,720px);min-width:min(82vw,330px);aspect-ratio:1.55;margin:6px 0 12px;perspective:1800px;isolation:isolate;animation:appear .8s ease}\n.discbox img,#faces{display:block;position:absolute;width:100%;height:100%;inset:0;user-select:none;-webkit-user-drag:none}\n#disk,#flip{position:absolute;aspect-ratio:1;transform-style:preserve-3d;transition:transform .85s cubic-bezier(.22,.8,.22,1)}\n#disk{right:0;top:1.5%;height:97%;border-radius:50%;box-shadow:1px 4px 4px #35230540,1px 15px 25px -9px #30200b61}\n#disk img{border-radius:50%}\n#spin{animation:turn 5.6s linear infinite;animation-play-state:paused}\n.playing #spin{animation-play-state:running}\n.playing #disk{transform:translateX(4%)}\n#flip{left:0;top:0;height:100%;z-index:1;touch-action:pan-y pinch-zoom;-webkit-user-select:none;user-select:none}\n#faces{transform-style:preserve-3d;border-radius:2px;transition:transform .75s cubic-bezier(.3,.14,.15,1);box-shadow:0 1px 3px #33200762,1px 5px 7px #372d1e29,0 22px 35px -10px #301e0447}\n#faces img{border-radius:2px;backface-visibility:hidden;-webkit-backface-visibility:hidden;transform:translateZ(.6px)}\n#faces canvas{display:block;position:absolute;inset:0;width:100%;height:100%;pointer-events:none;transform:translateZ(.8px);backface-visibility:hidden;-webkit-backface-visibility:hidden}\n#faces img+img{transform:rotateY(180deg) translateZ(.6px)}\n.reversed #faces{transform:rotateY(-180deg)}\n.reversed #flip{transform:translateX(19%)}\n.reversed #disk{transform:translateX(-15%)}\n@keyframes turn{to{transform:rotate(1turn)}}\n@keyframes appear{from{opacity:.1;transform:translateY(12px)}}\n.player{width:min(86vw,435px);text-align:center;display:grid;justify-items:center;gap:15px}\n#song{font:700 19px/1.3 Arial,\"Apple SD Gothic Neo\",\"Malgun Gothic\",sans-serif;letter-spacing:-.05em;max-width:min(86vw,410px);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.seek{display:flex;align-items:center;gap:10px;width:100%;font:500 12px/1 Arial,sans-serif;font-variant-numeric:tabular-nums;color:#6a665e;letter-spacing:0}\ninput{flex:1;min-width:0;-webkit-appearance:none;appearance:none;background:linear-gradient(to right,#ed5133 var(--p,0%),#29272128 var(--p,0%)) no-repeat center / 100% 4px;height:20px;margin:0;cursor:pointer}\ninput::-webkit-slider-thumb{appearance:none;width:12px;height:12px;border-radius:50%;background:#ed5133}\ninput::-moz-range-thumb{border:0;width:12px;height:12px;border-radius:50%;background:#ed5133}\n.row{display:flex;align-items:center;gap:10px;justify-content:center}\n.row button,.pill{font-weight:700;font-size:14px;gap:8px;min-height:47px;min-width:112px;padding:0 20px;border-radius:45px;background:#fffdf8;box-shadow:0 1px 4px #22200c14}\n.row .toggle{background:#242320;color:#fffdf8}\n.row button:hover,.pill:hover{transform:translateY(-2px)}\nlabel,small{font-size:13px;color:#706e68}\n.hint{font-size:13px;color:#6e6c64;word-break:keep-all}\n.playing .playIcon,body:not(.playing) .pauseIcon{display:none}\ndialog{position:fixed;max-width:94vw;max-height:90svh;overflow:auto;width:525px;padding:clamp(22px,5vw,42px);border:0;background:var(--paper);color:var(--ink);border-radius:12px;box-shadow:0 14px 58px #34231220}\ndialog[open]{animation:appear .32s ease}\ndialog::backdrop{background:#201b1260;backdrop-filter:blur(5px)}\n#page{padding-top:0;overscroll-behavior:contain;scroll-padding-top:74px}\n.read-tools{display:flex;align-items:center;gap:6px;position:sticky;top:0;z-index:2;background:var(--paper);border-bottom:1px solid #98877142;padding:12px 0 11px;margin-bottom:22px}\n.read-tools button{width:44px;height:44px;border-radius:50%;background:#8d81781e;color:inherit;font:600 17px/1 Georgia,serif;letter-spacing:0}\n.read-tools button:disabled{opacity:.38;cursor:default}\n.read-tools #typeDown{font-size:14px}\n.read-tools #close{margin-left:auto}\n#body{font:400 calc(clamp(16px,4.4vw,19px) + var(--adjust,0px))/1.86 Batang,\"AppleMyungjo\",serif;white-space:pre-wrap;overflow-wrap:anywhere;word-break:keep-all;letter-spacing:-.035em;margin:23px 0}\n.address{font:600 19px/1.45 Batang,\"AppleMyungjo\",serif;word-break:keep-all;overflow-wrap:anywhere;padding-right:20px}\n.address em{color:var(--accent)}\n.gift-stamp{display:block;margin:5px 0 13px auto;width:80px;height:80px;object-fit:cover;transform:rotate(6deg);border:5px solid #fffdf5;outline:4px dotted #fffdf5;box-shadow:0 2px 9px #37230026}\n.end{text-align:right;padding-right:0}\n.meta{margin-top:30px;display:flex;align-items:center;justify-content:space-between;gap:12px}\n.meta time{color:var(--accent);font:italic bold 16px Georgia,serif;letter-spacing:0}\n.meta .toggle{background:#282622;color:white;border:1px solid #ffffff60}\n@media(max-width:580px){\n  main{gap:clamp(24px,5.6svh,52px);padding:34px 0}\n  .discbox{width:87vw;min-width:0}\n  .reversed #flip{transform:translateX(27.5%) scale(1.25)}\n  .reversed #disk{transform:translateX(-27%)}\n  .player{width:82vw;gap:13px}\n  .row button{min-width:0;min-height:45px;font-size:14px}\n  .hint{font-size:12px}\n}\n#follow{border-radius:25px;gap:7px;font-weight:650;font-size:14px;padding:0 17px;min-height:45px;color:#382721;background:#fff9}\n#flowPage{background:radial-gradient(ellipse at 90% 0%,#384049,transparent 70%),#1d1e20;box-shadow:0 20px 60px #12121244;color:#fcf8f1;border-radius:24px;padding:19px 23px;max-height:96dvh;height:min(700px,96dvh);overscroll-behavior:contain}\n#flowPage[open]{display:flex;flex-direction:column;gap:12px}\n#flowPage .flow-top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex:none}\n#flowClose{width:44px;height:44px;background:#ffffff15;border-radius:50%;flex:none}\n#flowTitle{font-size:18px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#flowList{flex:1;min-height:105px;overflow:auto;overscroll-behavior:contain;scrollbar-width:none;mask-image:linear-gradient(transparent,#000 11%,#000 91%,transparent);padding:30px 0}\n#flowList button{min-height:48px;width:100%;display:flex;text-align:left;justify-content:flex-start;font:600 clamp(18px,5.6vw,25px)/1.55 Batang,\"AppleMyungjo\",serif;color:#bdbcb9;transition:color .15s;overflow-wrap:anywhere;word-break:keep-all;padding:9px 4px}\n#flowList button[aria-current=true]{color:#ffb498;text-shadow:0 1px 24px #ff90603d}\n#flowPage .toggle{background:#fffefa;color:#262420}\n#flowPage .seek{width:100%;color:#f1ede6;margin-bottom:5px}\n#flowPage time{color:#eeeae4}\n#flowPage input{width:100%;accent-color:#ff7148;background:linear-gradient(to right,#ff704c var(--p,0%),#ffffff45 var(--p,0%)) no-repeat center/100% 4px;height:42px}\n#flowPage .hint{color:#d0cecb}\n#flowPage footer{display:flex;gap:9px;align-items:center;justify-content:space-between}\n@media(max-width:550px){\n #flowPage{width:100%;height:100dvh;max-width:100%;max-height:100dvh;inset:0;margin:0;border-radius:0;padding:max(12px,env(safe-area-inset-top)) 21px max(20px,env(safe-area-inset-bottom))}\n}\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n#tracks{display:flex;max-width:min(90vw,414px);width:100%;gap:6px}\n#tracks:empty{display:none}\n#tracks button{flex:1 1 0%;min-width:0;flex-direction:column;gap:3px;padding:5px 4px;font-size:12px;background:#fffc;border:1px solid #281f1c21;border-radius:11px;min-height:48px}\n#tracks b{font:700 11px Arial,sans-serif;letter-spacing:.09em}\n#tracks span{max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#tracks [aria-current=true]{background:#242320;color:#fff}\n#tracks [aria-current=true] b{color:#ffa082}\n\n#watchShow,#lastVoice,#endListen{min-height:44px;gap:8px;border-radius:30px;padding:8px 16px;font-weight:700;background:#fff9;color:#55473f;font-size:14px;border:1px solid #69564020}\n#lastVoice{background:#622d36;color:#fff}\n#cinema{width:100%;max-width:none;max-height:none;height:100vh;height:100dvh;border-radius:0;padding:max(12px,env(safe-area-inset-top)) 5vw max(19px,env(safe-area-inset-bottom));background:#221c20;color:#fff9ed;overflow:hidden;isolation:isolate}\n#cinema[open]{display:flex;flex-direction:column;justify-content:space-between}\n#sceneGlow{position:absolute;inset:0;background-size:cover;background-position:center;filter:blur(55px);opacity:.31;z-index:-2}\n#cinema:before{content:\"\";position:absolute;inset:0;background:linear-gradient(170deg,#16110f50 30%,#130e1490 69%,#0e0c0cce);z-index:-1}\n#cinema header,#cinema footer{width:min(100%,540px);margin:auto;flex:none}\n#cinema header{display:flex;align-items:center;gap:16px}\n#cinema header b{font:italic 700 20px Georgia,serif;margin-right:auto}\n#sceneCount,#sceneLabel,#lastPage small{font:600 11px/1.5 system-ui;letter-spacing:.17em;color:#ffe2b6;overflow-wrap:anywhere}\n#cinema button{min-width:44px;min-height:44px;border-radius:30px}\n#exitShow,#cinema .scene-keys button{background:#ffffff19}\n#sceneStage{touch-action:pan-y;min-height:0;flex:1;width:min(100%,540px);display:grid;grid-template-rows:minmax(0,min(74vw,390px)) minmax(98px,auto);align-content:center;gap:clamp(15px,4vh,34px);margin:18px auto;user-select:none}\n#sceneArt{height:100%;max-height:min(74vw,390px);position:relative;aspect-ratio:1;align-self:end;justify-self:center}\n#sceneCover,#sceneDisc{position:absolute;width:100%;height:100%;inset:0;object-fit:contain;pointer-events:none;filter:drop-shadow(0 14px 18px #10090866);transition:transform .85s}\n#sceneDisc{border-radius:100%;transform:scale(.72);opacity:0}\n#cinema:not([data-step=middle]) #sceneDisc{opacity:1}\n#cinema:not([data-step=middle]) #sceneCover{transform:translateX(-17%) scale(.78) rotate(-5deg)}\n#cinema:not([data-step=middle]) #sceneDisc{transform:translateX(21%) scale(.77)}\n#sceneText{text-align:center;align-self:center;min-height:104px;max-height:31vh;overflow:auto;overflow-wrap:anywhere;padding:4px;word-break:keep-all}\n#sceneLine{font:600 clamp(18px,5.4vw,27px)/1.6 Batang,AppleMyungjo,Georgia,serif;margin-top:9px;text-wrap:balance}\n#cinema footer{text-align:center}\n.scene-rail{display:flex;gap:4px;margin-bottom:15px}\n.scene-rail i{height:3px;border-radius:4px;flex:1;background:linear-gradient(to right,#fff1d9 var(--fill),#ffffff30 0)}\n.scene-keys{display:flex;align-items:center;justify-content:center;gap:17px}\n#cinema #scenePlay{width:128px;background:#fff6e7;color:#342829;font-weight:700;gap:7px}\n#cinema button:disabled{opacity:.28}\n#endListen{margin-top:9px;background:#ffffff20;color:#fff}\n#lastPage{background:linear-gradient(140deg,#391c28,#612e38);color:#fff5e9;border-radius:24px;text-align:center;width:min(88vw,375px)}\n#lastPage h2{text-wrap:balance;font:600 23px/1.55 Batang,Georgia,serif;word-break:keep-all}\n#lastListen{min-height:54px;display:flex;margin:25px auto 12px;background:#fff8ed;color:#572632;gap:9px;padding:12px 26px;border-radius:45px;font-weight:700}\n#lastClose{min-height:44px;padding:0 18px}\n@media(prefers-reduced-motion:no-preference){#lastPage.speaking #lastListen{animation:halo 1.3s ease-out infinite}}\n@keyframes halo{from{box-shadow:0 0 0 0 #ffdbbd77}to{box-shadow:0 0 0 16px #ffdbbd00}}\n@media(max-height:480px){#sceneStage{grid-template-columns:42% 1fr;grid-template-rows:minmax(0,1fr);margin:8px auto}#sceneArt{max-height:min(28vw,165px);align-self:center}#sceneText{min-height:0;max-height:100%}#cinema footer{display:flex;flex-wrap:wrap;justify-content:center;gap:7px}.scene-rail{width:100%;flex:auto;margin:0}#endListen{margin:0}}\n@media(prefers-reduced-motion:reduce){#sceneCover,#sceneDisc{transition:none}}\n</style>\n</head>\n<body>\n@@OPENING@@\n<main id=\"recordPage\" @@HIDE@@>\n  <header class=\"head\">\n    <div class=\"brand\"><img src=\"@@MARK@@\" alt=\"\">Record Letter</div>\n    <h1><em>To.</em>@@TO@@</h1>\n  </header>\n  <div class=\"discbox\" id=\"deck\">\n    <button id=\"disk\" class=\"toggle\" aria-label=\"レコードを再生\" title=\"タップで再生、回して再生位置を変更\"><img id=\"spin\" src=\"@@VINYL@@\" alt=\"\"><img src=\"@@SHINE@@\" alt=\"\"></button>\n    <button id=\"flip\" aria-label=\"ジャケットを裏返す\" aria-pressed=\"false\"><span id=\"faces\"><img src=\"@@COVER@@\" alt=\"@@TITLE@@\"><img src=\"@@LETTER@@\" alt=\"手紙を書いた裏面\">@@CLOUD@@</span></button>\n  </div>\n  <div class=\"player\">\n    <strong id=\"song\">@@SONG@@</strong>\n    <div id=\"tracks\">@@CHAPTERS@@</div>\n    <div class=\"seek\"><time id=\"now\">0:00</time><input id=\"seek\" aria-label=\"再生位置\" type=\"range\" value=\"0\" min=\"0\" max=\"@@DURATION@@\" step=\"0.05\"><time id=\"len\">@@TIME@@</time></div>\n    <div class=\"row\">\n      <button class=\"toggle\">@@CONTROLS@@</button>\n      <button id=\"read\">@@MAIL@@手紙を読む</button>\n    </div>\n    <button id=\"watchShow\"><span>@@MOVIE@@</span>映画のように見る</button>\n    <button id=\"lastVoice\" hidden><span>@@PULSE@@</span>最後の声を聴く</button>\n    @@ROLLKEY@@\n    <button id=\"follow\" hidden>@@PULSE@@<span>曲に合わせて読む</span></button>\n    <span id=\"hint\" class=\"hint\" role=\"status\">@@LISTENHINT@@</span>\n    <button id=\"repack\" hidden>封筒をもう一度見る</button>\n  </div>\n</main>\n@@ROLL@@\n<dialog id=\"cinema\" aria-label=\"映画のように見る\">\n  <div id=\"sceneGlow\"></div>\n  <header><b>Record Letter</b><span id=\"sceneCount\"></span><button id=\"exitShow\" aria-label=\"閉じる\">@@CLOSE@@</button></header>\n  <div id=\"sceneStage\">\n    <div id=\"sceneArt\"><img id=\"sceneDisc\" alt=\"\"><img id=\"sceneCover\" alt=\"\"></div>\n    <div id=\"sceneText\"><small id=\"sceneLabel\"></small><p id=\"sceneLine\" aria-live=\"polite\" dir=\"auto\"></p></div>\n  </div>\n  <footer>\n    <div class=\"scene-rail\"></div>\n    <div class=\"scene-keys\"><button id=\"scenePrev\" aria-label=\"戻る\">@@BACK@@</button><button id=\"scenePlay\" class=\"toggle\">@@CONTROLS@@</button><button id=\"sceneNext\" aria-label=\"次へ\">@@NEXT@@</button></div>\n    <button id=\"endListen\" hidden><span>@@PULSE@@</span>最後の声を聴く</button>\n  </footer>\n  <div hidden id=\"sceneWords\">@@WORDS@@</div>\n</dialog>\n<dialog id=\"lastPage\" aria-labelledby=\"lastLine\">\n  <small>HIDDEN TRACK</small><h2 id=\"lastLine\">最後に、どうしても伝えたいこと。</h2>\n  <button id=\"lastListen\">@@PULSE@@<span>声を聴く</span></button>\n  <button id=\"lastClose\">閉じる</button>\n</dialog>\n@@VOICE@@\n<dialog id=\"page\" aria-labelledby=\"address\">\n  <div class=\"read-tools\">\n    <button id=\"typeDown\" aria-label=\"文字を小さく\">A−</button>\n    <button id=\"typeUp\" aria-label=\"文字を大きく\">A+</button>\n    <button id=\"close\" aria-label=\"手紙を閉じる\">@@CLOSE@@</button>\n  </div>\n  <p class=\"address\" id=\"address\"><em>To.</em>@@TO@@</p>\n  <p id=\"body\">@@BODY@@</p>\n  @@STAMP@@\n  <p class=\"address end\"><em>From.</em>@@FROM@@</p>\n  <div class=\"meta\"><time>@@DATE@@</time><button class=\"toggle pill\">@@CONTROLS@@</button></div>\n</dialog>\n<dialog id=\"flowPage\" aria-label=\"曲に合わせて読む\">\n  <div class=\"flow-top\"><strong id=\"flowTitle\">@@SONG@@</strong><button id=\"flowClose\" aria-label=\"手紙を閉じる\">@@CLOSE@@</button></div>\n  <div id=\"flowList\">@@CUES@@</div>\n  <div class=\"seek\"><time id=\"flowTime\">0:00</time><input id=\"flowSeek\" type=\"range\" min=\"0\" max=\"10000\" step=\"1\" value=\"0\" aria-label=\"再生位置\"><time>@@TIME@@</time></div>\n  <footer><span class=\"hint\">行を押すとその位置から聴けます。</span><button class=\"toggle pill\">@@CONTROLS@@</button></footer>\n</dialog>\n<audio id=\"audio\" preload=\"auto\" src=\"@@AUDIO@@\"></audio>\n<script>\n'use strict';\nconst get=id=>document.getElementById(id),audio=get('audio'),page=get('page'),seek=get('seek');\nconst chapters=Array.from(get('tracks').children),cross=@@FADE@@/2;\nfor(const [i,b] of chapters.entries())b.onclick=()=>{\n  audio.currentTime=+b.dataset.chapter+(i?cross:0);\n  if(audio.paused)toggle();\n  progress();\n};\n@@SCRUB@@\n@@FOLLOW@@\n@@WEATHER@@\n@@ROLLCODE@@\nconst flow=get('flowPage'),flowList=get('flowList');\nif(flowList.children.length){\n get('follow').hidden=false;\n get('follow').onclick=()=>{\n  flow.showModal();\n  get('flowClose').focus({preventScroll:true});\n  if(audio.paused)toggle();\n  followCues(flowList,audio.currentTime/Number(seek.max),true);\n  progress();\n };\n get('flowClose').onclick=()=>flow.close();\n for(const b of flowList.children)b.onclick=()=>{\n  if(audio.readyState)audio.currentTime=Number(b.dataset.beat)/10000*Number(seek.max);\n  if(audio.paused)toggle();\n  progress();\n };\n get('flowSeek').oninput=e=>{if(audio.readyState)audio.currentTime=Number(e.target.value)/10000*Number(seek.max);progress()};\n}\nconst time=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');\nfunction progress(){\n if(chapters.length){\n   const index=chapters.reduce((n,b,i)=>audio.currentTime>=Number(b.dataset.chapter)+cross?i:n,0);\n   if(chapters[index].getAttribute('aria-current')!=='true'){\n     chapters.forEach((b,i)=>b.setAttribute('aria-current',String(i===index)));\n     get('song').textContent=get('flowTitle').textContent=chapters[index].dataset.track;\n   }\n }\n const duration=Number.isFinite(audio.duration)&&audio.duration>0?audio.duration:Number(seek.max);\n seek.max=duration;seek.value=audio.currentTime||0;\n get('now').textContent=time(Number(seek.value));get('len').textContent=time(Math.round(duration));\n seek.style.setProperty('--p',(100*Number(seek.value)/duration)+'%');\n if(flow.open){\n   const ratio=(audio.currentTime||0)/duration;\n   followCues(flowList,ratio);\n   get('flowTime').textContent=time(audio.currentTime);\n   get('flowSeek').value=Math.round(ratio*10000);\n   get('flowSeek').style.setProperty('--p',ratio*100+'%');\n }\n}\nfunction status(){\n document.body.classList.toggle('playing',!audio.paused);\n document.querySelectorAll('.toggle').forEach(e=>e.setAttribute('aria-label',audio.paused?\"再生\":\"一時停止\"));\n progress();\n}\nlet ticket=0;\nfunction unavailable(){get('hint').textContent=\"再生できない場合は Chrome または Edge で開いてください。\"}\nfunction toggle(){\n const attempt=++ticket;\n if(audio.paused){\n   if(audio.ended)audio.currentTime=0;\n   const timer=setTimeout(()=>{if(attempt===ticket&&!audio.paused&&audio.readyState<2){audio.pause();unavailable()}},5500);\n   audio.play().catch(e=>{if(e.name!=='AbortError')unavailable()}).finally(()=>clearTimeout(timer));\n }\n else audio.pause();\n}\naudio.volume=.8;\n// Scenes reference only the rendered artwork and text in this gift.\nconst cinema=get('cinema'),voice=get('voice'),last=get('lastPage');\nconst shots=[...document.querySelectorAll('#filmImage img')],face=get('faces').firstElementChild;\nconst words=[...get('sceneWords').children];\nconst who=get('address').lastChild.textContent,byline=document.querySelector('.address.end').lastChild.textContent;\nconst title=face.alt,frames=[{beat:0,line:who,tag:'TO',img:face}];\nif(!words.length)words.push({textContent:title,dataset:{beat:0}});\nconst start=shots.length ? .26 : .13;\nshots.forEach((img,i)=>frames.push({beat:.08+i*.18/shots.length,tag:'MEMORY  /  '+String(i+1).padStart(2,'0'),line:img.alt,img}));\nwords.forEach((w,i)=>frames.push({beat:start+(+w.dataset.beat)/10000*(.9-start),line:w.textContent,tag:'DEAR  /  '+who,img:shots[Math.floor(shots.length*i/words.length)]||face}));\nframes.push({beat:.9,line:byline,tag:'FROM',img:face});\nconst rail=cinema.querySelector('.scene-rail');\nlet scene=-1,drag=null;\nfor(let i=0;i<frames.length;i++){\n  const mark=document.createElement('i');rail.append(mark);\n}\nconst span=()=>Number.isFinite(audio.duration)&&audio.duration>0?audio.duration:Number(seek.max);\nfunction drawScene(){\n  if(!cinema.open)return;\n  const t=(audio.currentTime||0)/span();\n  let i=0;\n  while(i+1<frames.length&&t+.00001>=frames[i+1].beat)i++;\n  const f=frames[i],end=frames[i+1]?.beat||1;\n  if(i!==scene){\n    scene=i;\n    cinema.dataset.step=i===0?'intro':i===frames.length-1?'end':'middle';\n    const shot=get('sceneCover');\n    if(shot.src!==f.img.src){\n      shot.src=f.img.src;\n      get('sceneGlow').style.backgroundImage='url(\"'+shot.src+'\")';\n    }\n    get('sceneLabel').textContent=f.tag;\n    get('sceneLine').textContent=f.line;\n    get('sceneCount').textContent=String(i+1).padStart(2,'0')+'  /  '+String(frames.length).padStart(2,'0');\n    get('scenePrev').disabled=!i;\n    get('sceneNext').disabled=i===frames.length-1;\n    get('endListen').hidden=!voice||i!==frames.length-1;\n    if(!matchMedia('(prefers-reduced-motion:reduce)').matches)get('sceneText').animate?.([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:Math.min(620,(end-f.beat)*span()*330),easing:'ease-out'});\n    [...rail.children].forEach((bar,k)=>bar.style.setProperty('--fill',k<i?'100%':'0%'));\n  }\n  rail.children[i].style.setProperty('--fill',Math.min(100,Math.max(0,100*(t-f.beat)/(end-f.beat)))+'%');\n}\nfunction stepScene(dir){\n  const f=frames[scene+dir];if(!f)return;\n  if(audio.readyState){audio.currentTime=span()*f.beat;drawScene()}\n}\nfunction startCinema(resume=false){\n  get('sceneDisc').src=get('spin').src;\n  if(!resume&&audio.readyState)audio.currentTime=0;\n  cinema.showModal();scene=-1;drawScene();\n  if(audio.paused&&!resume)toggle();\n}\nget('watchShow').onclick=()=>startCinema();\nget('exitShow').onclick=()=>cinema.close();\nget('scenePrev').onclick=()=>stepScene(-1);get('sceneNext').onclick=()=>stepScene(1);\nget('sceneStage').onpointerdown=e=>{if(e.isPrimary){drag=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}};\nget('sceneStage').onpointerup=e=>{if(e.isPrimary&&drag!==null&&Math.abs(e.clientX-drag)>36)stepScene(e.clientX<drag?1:-1);drag=null};\nget('sceneStage').onpointercancel=()=>{drag=null};\ncinema.onkeydown=e=>{\n  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();stepScene(e.key==='ArrowRight'?1:-1)}\n};\nfor(const event of ['timeupdate','loadedmetadata','seeked','ended','play'])audio.addEventListener(event,drawScene);\nif(voice){\n  function reveal(){\n    if(last.open||document.hidden||get('recordPage').hidden)return;\n    audio.pause();voice.currentTime=0;\n    last.showModal();get('lastListen').focus({preventScroll:true});\n  }\n  get('lastVoice').hidden=false;\n  get('lastVoice').onclick=get('endListen').onclick=reveal;\n  audio.addEventListener('ended',reveal);\n  get('lastClose').onclick=()=>last.close();\n  last.addEventListener('close',()=>voice.pause());\n  document.addEventListener('visibilitychange',()=>{if(document.hidden)voice.pause()});\n  get('lastListen').onclick=()=>{\n    if(!voice.paused){voice.pause();return}\n    voice.play().catch(()=>{get('lastListen').lastChild.textContent=\"再試行\"});\n  };\n  function vocal(){\n    get('lastListen').lastChild.textContent=voice.paused?(voice.ended?\"もう一度聴く\":\"声を聴く\"):\"一時停止\";\n    last.classList.toggle('speaking',!voice.paused);\n  }\n  for(const event of ['play','pause','ended'])voice.addEventListener(event,vocal);\n}\nif(get('firstLook')){\n  const paper=get('firstLook'),record=get('recordPage'),again=get('repack');\n  let opening=false;\n  function openParcel(sound){\n    if(opening)return;\n    opening=true;\n    if(sound&&audio.paused)toggle();\n    paper.classList.add('unfolded');\n    const show=()=>{\n      paper.hidden=true;record.hidden=false;again.hidden=false;\n      window.scrollTo(0,0);get('read').focus({preventScroll:true});\n      if(sound&&@@CINEMA@@&&!last.open)startCinema(true);\n      if(sound&&voice&&audio.ended)get('lastVoice').click();\n    };\n    if(matchMedia('(prefers-reduced-motion:reduce)').matches)show();\n    else setTimeout(show,1210);\n  }\n  get('openPlaying').onclick=()=>openParcel(true);\n  get('openQuiet').onclick=paper.querySelector('.envelope').onclick=()=>openParcel(false);\n  again.onclick=()=>{\n    audio.pause();if(audio.readyState)audio.currentTime=0;\n    record.hidden=true;paper.hidden=false;opening=false;\n    paper.classList.remove('unfolded');get('openPlaying').focus({preventScroll:true});window.scrollTo(0,0);\n  };\n}\ndocument.addEventListener('visibilitychange',()=>{if(document.hidden)audio.pause()});\ndiscGesture(get('disk'),get('spin'),audio,()=>{if(audio.paused)toggle()},progress);\naudio.addEventListener('error',unavailable);\nif(audio.error)unavailable();\nfor(const event of ['play','pause','ended','loadedmetadata','timeupdate','seeked'])audio.addEventListener(event,status);\ndocument.querySelectorAll('.toggle').forEach(e=>e.addEventListener('click',toggle));\nseek.oninput=()=>{if(audio.readyState)audio.currentTime=Number(seek.value);progress()};\nconst cover=get('flip');\nlet swipeStart=null,turned=false,adjust=0;\nfunction turnCover(){\n const back=get('deck').classList.toggle('reversed');\n get('flip').setAttribute('aria-pressed',String(back));\n get('hint').textContent=back?\"「手紙を読む」で大きく表示できます。\":\"カバーをタップすると裏面を見られます。\";\n}\ncover.onpointerdown=e=>{\n turned=false;\n swipeStart=e.isPrimary&&e.pointerType!=='mouse'?{id:e.pointerId,x:e.clientX,y:e.clientY}:null;\n if(swipeStart)cover.setPointerCapture(e.pointerId);\n};\ncover.onpointercancel=()=>{swipeStart=null};\ncover.onpointerup=e=>{\n if(!swipeStart||swipeStart.id!==e.pointerId)return;\n const dx=e.clientX-swipeStart.x,dy=e.clientY-swipeStart.y;\n swipeStart=null;\n // A browser may omit the first synthetic click just after a horizontal drag.\n if(Math.hypot(dx,dy)<11||(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)*1.4)){turned=true;turnCover()}\n};\ncover.onclick=e=>{if(!turned||!e.detail)turnCover()};\nfunction resizeText(delta){\n adjust=Math.max(-2,Math.min(10,adjust+delta));\n get('body').style.setProperty('--adjust',adjust+'px');\n get('typeDown').disabled=adjust===-2;\n get('typeUp').disabled=adjust===10;\n}\nget('typeDown').onclick=()=>resizeText(-2);\nget('typeUp').onclick=()=>resizeText(2);\nget('read').onclick=()=>{page.showModal();page.scrollTop=0;get('close').focus({preventScroll:true})};\nget('close').onclick=()=>page.close();\npage.addEventListener('click',e=>{\n if(e.target!==page)return;\n const r=page.getBoundingClientRect();\n if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)page.close();\n});\nwindow.addEventListener('keydown',ev=>{\n if(get('filmPage')?.open||cinema.open||last.open)return;\n if(ev.key==='Escape'&&!page.open&&!flow.open&&parent!==window)parent.postMessage('recordletter:close','*');\n if(ev.code==='Space'&&!ev.target.closest('button,input')&&!get('recordPage').hidden){ev.preventDefault();if(!ev.repeat)toggle()}\n});\nstatus();\n</script>\n</body>\n</html>\n","<!doctype html>\n<html lang=\"zh-CN\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\">\n<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; media-src data:; img-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; form-action 'none'\">\n<title>@@TITLE@@ · Record Letter</title>\n<link rel=\"icon\" href=\"@@MARK@@\">\n<style>\n@@WRAPSTYLE@@\n@@ROLLSTYLE@@\n:root{--paper:@@PAPER@@;--ink:@@INK@@;--accent:@@ACCENT@@;--desk:@@DESK@@;color-scheme:light;font:500 15px/1.4 \"Apple SD Gothic Neo\",\"Malgun Gothic\",sans-serif;letter-spacing:-.035em;color:#24221f}\n*{box-sizing:border-box}\n[hidden]{display:none!important}\nbody,p,h1{margin:0}\nbody{background:radial-gradient(ellipse at 65% 15%,#fff9,transparent 74%),linear-gradient(155deg,#f8f5ef,var(--desk));min-height:100vh;min-height:100dvh}\nbody:before{content:\"\";position:fixed;inset:0;pointer-events:none;opacity:.45;background:radial-gradient(#736b582f .65px,transparent .9px) 0 0/17px 17px}\nbutton{padding:0;display:inline-flex;align-items:center;justify-content:center;color:inherit;cursor:pointer;border:none;background:none;font:inherit;letter-spacing:inherit;touch-action:manipulation;-webkit-tap-highlight-color:transparent}\nbutton:focus-visible,input:focus-visible{outline:3px solid #cc4728;outline-offset:4px}\nbutton svg{width:20px;height:20px}\nmain{display:flex;align-items:center;justify-content:center;flex-direction:column;min-height:100vh;min-height:100svh;gap:clamp(20px,4.6vh,60px);padding:clamp(27px,5svh,56px) 0;position:relative}\n.brand{display:flex;gap:8px;align-items:center;font:italic bold 22px/1 Georgia,serif;letter-spacing:-1px}\n.brand img{width:27px;height:27px}\n.head{text-align:center;display:grid;gap:10px;justify-items:center;max-width:90vw}\nh1{font-size:clamp(18px,2.6vw,25px);font-weight:700;letter-spacing:-.055em;line-height:1.45;overflow-wrap:anywhere;word-break:keep-all}\nem{font-family:Georgia,serif;font-weight:bold;color:#df482e;font-size:1.2em;margin-right:6px}\n.discbox{position:relative;width:min(82vw,77svh,720px);min-width:min(82vw,330px);aspect-ratio:1.55;margin:6px 0 12px;perspective:1800px;isolation:isolate;animation:appear .8s ease}\n.discbox img,#faces{display:block;position:absolute;width:100%;height:100%;inset:0;user-select:none;-webkit-user-drag:none}\n#disk,#flip{position:absolute;aspect-ratio:1;transform-style:preserve-3d;transition:transform .85s cubic-bezier(.22,.8,.22,1)}\n#disk{right:0;top:1.5%;height:97%;border-radius:50%;box-shadow:1px 4px 4px #35230540,1px 15px 25px -9px #30200b61}\n#disk img{border-radius:50%}\n#spin{animation:turn 5.6s linear infinite;animation-play-state:paused}\n.playing #spin{animation-play-state:running}\n.playing #disk{transform:translateX(4%)}\n#flip{left:0;top:0;height:100%;z-index:1;touch-action:pan-y pinch-zoom;-webkit-user-select:none;user-select:none}\n#faces{transform-style:preserve-3d;border-radius:2px;transition:transform .75s cubic-bezier(.3,.14,.15,1);box-shadow:0 1px 3px #33200762,1px 5px 7px #372d1e29,0 22px 35px -10px #301e0447}\n#faces img{border-radius:2px;backface-visibility:hidden;-webkit-backface-visibility:hidden;transform:translateZ(.6px)}\n#faces canvas{display:block;position:absolute;inset:0;width:100%;height:100%;pointer-events:none;transform:translateZ(.8px);backface-visibility:hidden;-webkit-backface-visibility:hidden}\n#faces img+img{transform:rotateY(180deg) translateZ(.6px)}\n.reversed #faces{transform:rotateY(-180deg)}\n.reversed #flip{transform:translateX(19%)}\n.reversed #disk{transform:translateX(-15%)}\n@keyframes turn{to{transform:rotate(1turn)}}\n@keyframes appear{from{opacity:.1;transform:translateY(12px)}}\n.player{width:min(86vw,435px);text-align:center;display:grid;justify-items:center;gap:15px}\n#song{font:700 19px/1.3 Arial,\"Apple SD Gothic Neo\",\"Malgun Gothic\",sans-serif;letter-spacing:-.05em;max-width:min(86vw,410px);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.seek{display:flex;align-items:center;gap:10px;width:100%;font:500 12px/1 Arial,sans-serif;font-variant-numeric:tabular-nums;color:#6a665e;letter-spacing:0}\ninput{flex:1;min-width:0;-webkit-appearance:none;appearance:none;background:linear-gradient(to right,#ed5133 var(--p,0%),#29272128 var(--p,0%)) no-repeat center / 100% 4px;height:20px;margin:0;cursor:pointer}\ninput::-webkit-slider-thumb{appearance:none;width:12px;height:12px;border-radius:50%;background:#ed5133}\ninput::-moz-range-thumb{border:0;width:12px;height:12px;border-radius:50%;background:#ed5133}\n.row{display:flex;align-items:center;gap:10px;justify-content:center}\n.row button,.pill{font-weight:700;font-size:14px;gap:8px;min-height:47px;min-width:112px;padding:0 20px;border-radius:45px;background:#fffdf8;box-shadow:0 1px 4px #22200c14}\n.row .toggle{background:#242320;color:#fffdf8}\n.row button:hover,.pill:hover{transform:translateY(-2px)}\nlabel,small{font-size:13px;color:#706e68}\n.hint{font-size:13px;color:#6e6c64;word-break:keep-all}\n.playing .playIcon,body:not(.playing) .pauseIcon{display:none}\ndialog{position:fixed;max-width:94vw;max-height:90svh;overflow:auto;width:525px;padding:clamp(22px,5vw,42px);border:0;background:var(--paper);color:var(--ink);border-radius:12px;box-shadow:0 14px 58px #34231220}\ndialog[open]{animation:appear .32s ease}\ndialog::backdrop{background:#201b1260;backdrop-filter:blur(5px)}\n#page{padding-top:0;overscroll-behavior:contain;scroll-padding-top:74px}\n.read-tools{display:flex;align-items:center;gap:6px;position:sticky;top:0;z-index:2;background:var(--paper);border-bottom:1px solid #98877142;padding:12px 0 11px;margin-bottom:22px}\n.read-tools button{width:44px;height:44px;border-radius:50%;background:#8d81781e;color:inherit;font:600 17px/1 Georgia,serif;letter-spacing:0}\n.read-tools button:disabled{opacity:.38;cursor:default}\n.read-tools #typeDown{font-size:14px}\n.read-tools #close{margin-left:auto}\n#body{font:400 calc(clamp(16px,4.4vw,19px) + var(--adjust,0px))/1.86 Batang,\"AppleMyungjo\",serif;white-space:pre-wrap;overflow-wrap:anywhere;word-break:keep-all;letter-spacing:-.035em;margin:23px 0}\n.address{font:600 19px/1.45 Batang,\"AppleMyungjo\",serif;word-break:keep-all;overflow-wrap:anywhere;padding-right:20px}\n.address em{color:var(--accent)}\n.gift-stamp{display:block;margin:5px 0 13px auto;width:80px;height:80px;object-fit:cover;transform:rotate(6deg);border:5px solid #fffdf5;outline:4px dotted #fffdf5;box-shadow:0 2px 9px #37230026}\n.end{text-align:right;padding-right:0}\n.meta{margin-top:30px;display:flex;align-items:center;justify-content:space-between;gap:12px}\n.meta time{color:var(--accent);font:italic bold 16px Georgia,serif;letter-spacing:0}\n.meta .toggle{background:#282622;color:white;border:1px solid #ffffff60}\n@media(max-width:580px){\n  main{gap:clamp(24px,5.6svh,52px);padding:34px 0}\n  .discbox{width:87vw;min-width:0}\n  .reversed #flip{transform:translateX(27.5%) scale(1.25)}\n  .reversed #disk{transform:translateX(-27%)}\n  .player{width:82vw;gap:13px}\n  .row button{min-width:0;min-height:45px;font-size:14px}\n  .hint{font-size:12px}\n}\n#follow{border-radius:25px;gap:7px;font-weight:650;font-size:14px;padding:0 17px;min-height:45px;color:#382721;background:#fff9}\n#flowPage{background:radial-gradient(ellipse at 90% 0%,#384049,transparent 70%),#1d1e20;box-shadow:0 20px 60px #12121244;color:#fcf8f1;border-radius:24px;padding:19px 23px;max-height:96dvh;height:min(700px,96dvh);overscroll-behavior:contain}\n#flowPage[open]{display:flex;flex-direction:column;gap:12px}\n#flowPage .flow-top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex:none}\n#flowClose{width:44px;height:44px;background:#ffffff15;border-radius:50%;flex:none}\n#flowTitle{font-size:18px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#flowList{flex:1;min-height:105px;overflow:auto;overscroll-behavior:contain;scrollbar-width:none;mask-image:linear-gradient(transparent,#000 11%,#000 91%,transparent);padding:30px 0}\n#flowList button{min-height:48px;width:100%;display:flex;text-align:left;justify-content:flex-start;font:600 clamp(18px,5.6vw,25px)/1.55 Batang,\"AppleMyungjo\",serif;color:#bdbcb9;transition:color .15s;overflow-wrap:anywhere;word-break:keep-all;padding:9px 4px}\n#flowList button[aria-current=true]{color:#ffb498;text-shadow:0 1px 24px #ff90603d}\n#flowPage .toggle{background:#fffefa;color:#262420}\n#flowPage .seek{width:100%;color:#f1ede6;margin-bottom:5px}\n#flowPage time{color:#eeeae4}\n#flowPage input{width:100%;accent-color:#ff7148;background:linear-gradient(to right,#ff704c var(--p,0%),#ffffff45 var(--p,0%)) no-repeat center/100% 4px;height:42px}\n#flowPage .hint{color:#d0cecb}\n#flowPage footer{display:flex;gap:9px;align-items:center;justify-content:space-between}\n@media(max-width:550px){\n #flowPage{width:100%;height:100dvh;max-width:100%;max-height:100dvh;inset:0;margin:0;border-radius:0;padding:max(12px,env(safe-area-inset-top)) 21px max(20px,env(safe-area-inset-bottom))}\n}\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n#tracks{display:flex;max-width:min(90vw,414px);width:100%;gap:6px}\n#tracks:empty{display:none}\n#tracks button{flex:1 1 0%;min-width:0;flex-direction:column;gap:3px;padding:5px 4px;font-size:12px;background:#fffc;border:1px solid #281f1c21;border-radius:11px;min-height:48px}\n#tracks b{font:700 11px Arial,sans-serif;letter-spacing:.09em}\n#tracks span{max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#tracks [aria-current=true]{background:#242320;color:#fff}\n#tracks [aria-current=true] b{color:#ffa082}\n\n#watchShow,#lastVoice,#endListen{min-height:44px;gap:8px;border-radius:30px;padding:8px 16px;font-weight:700;background:#fff9;color:#55473f;font-size:14px;border:1px solid #69564020}\n#lastVoice{background:#622d36;color:#fff}\n#cinema{width:100%;max-width:none;max-height:none;height:100vh;height:100dvh;border-radius:0;padding:max(12px,env(safe-area-inset-top)) 5vw max(19px,env(safe-area-inset-bottom));background:#221c20;color:#fff9ed;overflow:hidden;isolation:isolate}\n#cinema[open]{display:flex;flex-direction:column;justify-content:space-between}\n#sceneGlow{position:absolute;inset:0;background-size:cover;background-position:center;filter:blur(55px);opacity:.31;z-index:-2}\n#cinema:before{content:\"\";position:absolute;inset:0;background:linear-gradient(170deg,#16110f50 30%,#130e1490 69%,#0e0c0cce);z-index:-1}\n#cinema header,#cinema footer{width:min(100%,540px);margin:auto;flex:none}\n#cinema header{display:flex;align-items:center;gap:16px}\n#cinema header b{font:italic 700 20px Georgia,serif;margin-right:auto}\n#sceneCount,#sceneLabel,#lastPage small{font:600 11px/1.5 system-ui;letter-spacing:.17em;color:#ffe2b6;overflow-wrap:anywhere}\n#cinema button{min-width:44px;min-height:44px;border-radius:30px}\n#exitShow,#cinema .scene-keys button{background:#ffffff19}\n#sceneStage{touch-action:pan-y;min-height:0;flex:1;width:min(100%,540px);display:grid;grid-template-rows:minmax(0,min(74vw,390px)) minmax(98px,auto);align-content:center;gap:clamp(15px,4vh,34px);margin:18px auto;user-select:none}\n#sceneArt{height:100%;max-height:min(74vw,390px);position:relative;aspect-ratio:1;align-self:end;justify-self:center}\n#sceneCover,#sceneDisc{position:absolute;width:100%;height:100%;inset:0;object-fit:contain;pointer-events:none;filter:drop-shadow(0 14px 18px #10090866);transition:transform .85s}\n#sceneDisc{border-radius:100%;transform:scale(.72);opacity:0}\n#cinema:not([data-step=middle]) #sceneDisc{opacity:1}\n#cinema:not([data-step=middle]) #sceneCover{transform:translateX(-17%) scale(.78) rotate(-5deg)}\n#cinema:not([data-step=middle]) #sceneDisc{transform:translateX(21%) scale(.77)}\n#sceneText{text-align:center;align-self:center;min-height:104px;max-height:31vh;overflow:auto;overflow-wrap:anywhere;padding:4px;word-break:keep-all}\n#sceneLine{font:600 clamp(18px,5.4vw,27px)/1.6 Batang,AppleMyungjo,Georgia,serif;margin-top:9px;text-wrap:balance}\n#cinema footer{text-align:center}\n.scene-rail{display:flex;gap:4px;margin-bottom:15px}\n.scene-rail i{height:3px;border-radius:4px;flex:1;background:linear-gradient(to right,#fff1d9 var(--fill),#ffffff30 0)}\n.scene-keys{display:flex;align-items:center;justify-content:center;gap:17px}\n#cinema #scenePlay{width:128px;background:#fff6e7;color:#342829;font-weight:700;gap:7px}\n#cinema button:disabled{opacity:.28}\n#endListen{margin-top:9px;background:#ffffff20;color:#fff}\n#lastPage{background:linear-gradient(140deg,#391c28,#612e38);color:#fff5e9;border-radius:24px;text-align:center;width:min(88vw,375px)}\n#lastPage h2{text-wrap:balance;font:600 23px/1.55 Batang,Georgia,serif;word-break:keep-all}\n#lastListen{min-height:54px;display:flex;margin:25px auto 12px;background:#fff8ed;color:#572632;gap:9px;padding:12px 26px;border-radius:45px;font-weight:700}\n#lastClose{min-height:44px;padding:0 18px}\n@media(prefers-reduced-motion:no-preference){#lastPage.speaking #lastListen{animation:halo 1.3s ease-out infinite}}\n@keyframes halo{from{box-shadow:0 0 0 0 #ffdbbd77}to{box-shadow:0 0 0 16px #ffdbbd00}}\n@media(max-height:480px){#sceneStage{grid-template-columns:42% 1fr;grid-template-rows:minmax(0,1fr);margin:8px auto}#sceneArt{max-height:min(28vw,165px);align-self:center}#sceneText{min-height:0;max-height:100%}#cinema footer{display:flex;flex-wrap:wrap;justify-content:center;gap:7px}.scene-rail{width:100%;flex:auto;margin:0}#endListen{margin:0}}\n@media(prefers-reduced-motion:reduce){#sceneCover,#sceneDisc{transition:none}}\n</style>\n</head>\n<body>\n@@OPENING@@\n<main id=\"recordPage\" @@HIDE@@>\n  <header class=\"head\">\n    <div class=\"brand\"><img src=\"@@MARK@@\" alt=\"\">Record Letter</div>\n    <h1><em>To.</em>@@TO@@</h1>\n  </header>\n  <div class=\"discbox\" id=\"deck\">\n    <button id=\"disk\" class=\"toggle\" aria-label=\"播放唱片\" title=\"轻点播放，转动调整播放位置\"><img id=\"spin\" src=\"@@VINYL@@\" alt=\"\"><img src=\"@@SHINE@@\" alt=\"\"></button>\n    <button id=\"flip\" aria-label=\"翻转唱片封套\" aria-pressed=\"false\"><span id=\"faces\"><img src=\"@@COVER@@\" alt=\"@@TITLE@@\"><img src=\"@@LETTER@@\" alt=\"写有信件的背面\">@@CLOUD@@</span></button>\n  </div>\n  <div class=\"player\">\n    <strong id=\"song\">@@SONG@@</strong>\n    <div id=\"tracks\">@@CHAPTERS@@</div>\n    <div class=\"seek\"><time id=\"now\">0:00</time><input id=\"seek\" aria-label=\"播放位置\" type=\"range\" value=\"0\" min=\"0\" max=\"@@DURATION@@\" step=\"0.05\"><time id=\"len\">@@TIME@@</time></div>\n    <div class=\"row\">\n      <button class=\"toggle\">@@CONTROLS@@</button>\n      <button id=\"read\">@@MAIL@@读信</button>\n    </div>\n    <button id=\"watchShow\"><span>@@MOVIE@@</span>像电影一样观看</button>\n    <button id=\"lastVoice\" hidden><span>@@PULSE@@</span>听片尾语音</button>\n    @@ROLLKEY@@\n    <button id=\"follow\" hidden>@@PULSE@@<span>随歌阅读</span></button>\n    <span id=\"hint\" class=\"hint\" role=\"status\">@@LISTENHINT@@</span>\n    <button id=\"repack\" hidden>再次查看信封</button>\n  </div>\n</main>\n@@ROLL@@\n<dialog id=\"cinema\" aria-label=\"像电影一样观看\">\n  <div id=\"sceneGlow\"></div>\n  <header><b>Record Letter</b><span id=\"sceneCount\"></span><button id=\"exitShow\" aria-label=\"关闭\">@@CLOSE@@</button></header>\n  <div id=\"sceneStage\">\n    <div id=\"sceneArt\"><img id=\"sceneDisc\" alt=\"\"><img id=\"sceneCover\" alt=\"\"></div>\n    <div id=\"sceneText\"><small id=\"sceneLabel\"></small><p id=\"sceneLine\" aria-live=\"polite\" dir=\"auto\"></p></div>\n  </div>\n  <footer>\n    <div class=\"scene-rail\"></div>\n    <div class=\"scene-keys\"><button id=\"scenePrev\" aria-label=\"返回\">@@BACK@@</button><button id=\"scenePlay\" class=\"toggle\">@@CONTROLS@@</button><button id=\"sceneNext\" aria-label=\"下一步\">@@NEXT@@</button></div>\n    <button id=\"endListen\" hidden><span>@@PULSE@@</span>听片尾语音</button>\n  </footer>\n  <div hidden id=\"sceneWords\">@@WORDS@@</div>\n</dialog>\n<dialog id=\"lastPage\" aria-labelledby=\"lastLine\">\n  <small>HIDDEN TRACK</small><h2 id=\"lastLine\">最后，还有一句话想对你说。</h2>\n  <button id=\"lastListen\">@@PULSE@@<span>听语音</span></button>\n  <button id=\"lastClose\">关闭</button>\n</dialog>\n@@VOICE@@\n<dialog id=\"page\" aria-labelledby=\"address\">\n  <div class=\"read-tools\">\n    <button id=\"typeDown\" aria-label=\"缩小文字\">A−</button>\n    <button id=\"typeUp\" aria-label=\"放大文字\">A+</button>\n    <button id=\"close\" aria-label=\"关闭信件\">@@CLOSE@@</button>\n  </div>\n  <p class=\"address\" id=\"address\"><em>To.</em>@@TO@@</p>\n  <p id=\"body\">@@BODY@@</p>\n  @@STAMP@@\n  <p class=\"address end\"><em>From.</em>@@FROM@@</p>\n  <div class=\"meta\"><time>@@DATE@@</time><button class=\"toggle pill\">@@CONTROLS@@</button></div>\n</dialog>\n<dialog id=\"flowPage\" aria-label=\"随歌阅读\">\n  <div class=\"flow-top\"><strong id=\"flowTitle\">@@SONG@@</strong><button id=\"flowClose\" aria-label=\"关闭信件\">@@CLOSE@@</button></div>\n  <div id=\"flowList\">@@CUES@@</div>\n  <div class=\"seek\"><time id=\"flowTime\">0:00</time><input id=\"flowSeek\" type=\"range\" min=\"0\" max=\"10000\" step=\"1\" value=\"0\" aria-label=\"播放位置\"><time>@@TIME@@</time></div>\n  <footer><span class=\"hint\">点按某行即可从此处开始播放。</span><button class=\"toggle pill\">@@CONTROLS@@</button></footer>\n</dialog>\n<audio id=\"audio\" preload=\"auto\" src=\"@@AUDIO@@\"></audio>\n<script>\n'use strict';\nconst get=id=>document.getElementById(id),audio=get('audio'),page=get('page'),seek=get('seek');\nconst chapters=Array.from(get('tracks').children),cross=@@FADE@@/2;\nfor(const [i,b] of chapters.entries())b.onclick=()=>{\n  audio.currentTime=+b.dataset.chapter+(i?cross:0);\n  if(audio.paused)toggle();\n  progress();\n};\n@@SCRUB@@\n@@FOLLOW@@\n@@WEATHER@@\n@@ROLLCODE@@\nconst flow=get('flowPage'),flowList=get('flowList');\nif(flowList.children.length){\n get('follow').hidden=false;\n get('follow').onclick=()=>{\n  flow.showModal();\n  get('flowClose').focus({preventScroll:true});\n  if(audio.paused)toggle();\n  followCues(flowList,audio.currentTime/Number(seek.max),true);\n  progress();\n };\n get('flowClose').onclick=()=>flow.close();\n for(const b of flowList.children)b.onclick=()=>{\n  if(audio.readyState)audio.currentTime=Number(b.dataset.beat)/10000*Number(seek.max);\n  if(audio.paused)toggle();\n  progress();\n };\n get('flowSeek').oninput=e=>{if(audio.readyState)audio.currentTime=Number(e.target.value)/10000*Number(seek.max);progress()};\n}\nconst time=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');\nfunction progress(){\n if(chapters.length){\n   const index=chapters.reduce((n,b,i)=>audio.currentTime>=Number(b.dataset.chapter)+cross?i:n,0);\n   if(chapters[index].getAttribute('aria-current')!=='true'){\n     chapters.forEach((b,i)=>b.setAttribute('aria-current',String(i===index)));\n     get('song').textContent=get('flowTitle').textContent=chapters[index].dataset.track;\n   }\n }\n const duration=Number.isFinite(audio.duration)&&audio.duration>0?audio.duration:Number(seek.max);\n seek.max=duration;seek.value=audio.currentTime||0;\n get('now').textContent=time(Number(seek.value));get('len').textContent=time(Math.round(duration));\n seek.style.setProperty('--p',(100*Number(seek.value)/duration)+'%');\n if(flow.open){\n   const ratio=(audio.currentTime||0)/duration;\n   followCues(flowList,ratio);\n   get('flowTime').textContent=time(audio.currentTime);\n   get('flowSeek').value=Math.round(ratio*10000);\n   get('flowSeek').style.setProperty('--p',ratio*100+'%');\n }\n}\nfunction status(){\n document.body.classList.toggle('playing',!audio.paused);\n document.querySelectorAll('.toggle').forEach(e=>e.setAttribute('aria-label',audio.paused?\"播放\":\"暂停\"));\n progress();\n}\nlet ticket=0;\nfunction unavailable(){get('hint').textContent=\"请用 Chrome 或 Edge 打开此文件播放。\"}\nfunction toggle(){\n const attempt=++ticket;\n if(audio.paused){\n   if(audio.ended)audio.currentTime=0;\n   const timer=setTimeout(()=>{if(attempt===ticket&&!audio.paused&&audio.readyState<2){audio.pause();unavailable()}},5500);\n   audio.play().catch(e=>{if(e.name!=='AbortError')unavailable()}).finally(()=>clearTimeout(timer));\n }\n else audio.pause();\n}\naudio.volume=.8;\n// Scenes reference only the rendered artwork and text in this gift.\nconst cinema=get('cinema'),voice=get('voice'),last=get('lastPage');\nconst shots=[...document.querySelectorAll('#filmImage img')],face=get('faces').firstElementChild;\nconst words=[...get('sceneWords').children];\nconst who=get('address').lastChild.textContent,byline=document.querySelector('.address.end').lastChild.textContent;\nconst title=face.alt,frames=[{beat:0,line:who,tag:'TO',img:face}];\nif(!words.length)words.push({textContent:title,dataset:{beat:0}});\nconst start=shots.length ? .26 : .13;\nshots.forEach((img,i)=>frames.push({beat:.08+i*.18/shots.length,tag:'MEMORY  /  '+String(i+1).padStart(2,'0'),line:img.alt,img}));\nwords.forEach((w,i)=>frames.push({beat:start+(+w.dataset.beat)/10000*(.9-start),line:w.textContent,tag:'DEAR  /  '+who,img:shots[Math.floor(shots.length*i/words.length)]||face}));\nframes.push({beat:.9,line:byline,tag:'FROM',img:face});\nconst rail=cinema.querySelector('.scene-rail');\nlet scene=-1,drag=null;\nfor(let i=0;i<frames.length;i++){\n  const mark=document.createElement('i');rail.append(mark);\n}\nconst span=()=>Number.isFinite(audio.duration)&&audio.duration>0?audio.duration:Number(seek.max);\nfunction drawScene(){\n  if(!cinema.open)return;\n  const t=(audio.currentTime||0)/span();\n  let i=0;\n  while(i+1<frames.length&&t+.00001>=frames[i+1].beat)i++;\n  const f=frames[i],end=frames[i+1]?.beat||1;\n  if(i!==scene){\n    scene=i;\n    cinema.dataset.step=i===0?'intro':i===frames.length-1?'end':'middle';\n    const shot=get('sceneCover');\n    if(shot.src!==f.img.src){\n      shot.src=f.img.src;\n      get('sceneGlow').style.backgroundImage='url(\"'+shot.src+'\")';\n    }\n    get('sceneLabel').textContent=f.tag;\n    get('sceneLine').textContent=f.line;\n    get('sceneCount').textContent=String(i+1).padStart(2,'0')+'  /  '+String(frames.length).padStart(2,'0');\n    get('scenePrev').disabled=!i;\n    get('sceneNext').disabled=i===frames.length-1;\n    get('endListen').hidden=!voice||i!==frames.length-1;\n    if(!matchMedia('(prefers-reduced-motion:reduce)').matches)get('sceneText').animate?.([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:Math.min(620,(end-f.beat)*span()*330),easing:'ease-out'});\n    [...rail.children].forEach((bar,k)=>bar.style.setProperty('--fill',k<i?'100%':'0%'));\n  }\n  rail.children[i].style.setProperty('--fill',Math.min(100,Math.max(0,100*(t-f.beat)/(end-f.beat)))+'%');\n}\nfunction stepScene(dir){\n  const f=frames[scene+dir];if(!f)return;\n  if(audio.readyState){audio.currentTime=span()*f.beat;drawScene()}\n}\nfunction startCinema(resume=false){\n  get('sceneDisc').src=get('spin').src;\n  if(!resume&&audio.readyState)audio.currentTime=0;\n  cinema.showModal();scene=-1;drawScene();\n  if(audio.paused&&!resume)toggle();\n}\nget('watchShow').onclick=()=>startCinema();\nget('exitShow').onclick=()=>cinema.close();\nget('scenePrev').onclick=()=>stepScene(-1);get('sceneNext').onclick=()=>stepScene(1);\nget('sceneStage').onpointerdown=e=>{if(e.isPrimary){drag=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}};\nget('sceneStage').onpointerup=e=>{if(e.isPrimary&&drag!==null&&Math.abs(e.clientX-drag)>36)stepScene(e.clientX<drag?1:-1);drag=null};\nget('sceneStage').onpointercancel=()=>{drag=null};\ncinema.onkeydown=e=>{\n  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();stepScene(e.key==='ArrowRight'?1:-1)}\n};\nfor(const event of ['timeupdate','loadedmetadata','seeked','ended','play'])audio.addEventListener(event,drawScene);\nif(voice){\n  function reveal(){\n    if(last.open||document.hidden||get('recordPage').hidden)return;\n    audio.pause();voice.currentTime=0;\n    last.showModal();get('lastListen').focus({preventScroll:true});\n  }\n  get('lastVoice').hidden=false;\n  get('lastVoice').onclick=get('endListen').onclick=reveal;\n  audio.addEventListener('ended',reveal);\n  get('lastClose').onclick=()=>last.close();\n  last.addEventListener('close',()=>voice.pause());\n  document.addEventListener('visibilitychange',()=>{if(document.hidden)voice.pause()});\n  get('lastListen').onclick=()=>{\n    if(!voice.paused){voice.pause();return}\n    voice.play().catch(()=>{get('lastListen').lastChild.textContent=\"重试\"});\n  };\n  function vocal(){\n    get('lastListen').lastChild.textContent=voice.paused?(voice.ended?\"再次播放\":\"听语音\"):\"暂停\";\n    last.classList.toggle('speaking',!voice.paused);\n  }\n  for(const event of ['play','pause','ended'])voice.addEventListener(event,vocal);\n}\nif(get('firstLook')){\n  const paper=get('firstLook'),record=get('recordPage'),again=get('repack');\n  let opening=false;\n  function openParcel(sound){\n    if(opening)return;\n    opening=true;\n    if(sound&&audio.paused)toggle();\n    paper.classList.add('unfolded');\n    const show=()=>{\n      paper.hidden=true;record.hidden=false;again.hidden=false;\n      window.scrollTo(0,0);get('read').focus({preventScroll:true});\n      if(sound&&@@CINEMA@@&&!last.open)startCinema(true);\n      if(sound&&voice&&audio.ended)get('lastVoice').click();\n    };\n    if(matchMedia('(prefers-reduced-motion:reduce)').matches)show();\n    else setTimeout(show,1210);\n  }\n  get('openPlaying').onclick=()=>openParcel(true);\n  get('openQuiet').onclick=paper.querySelector('.envelope').onclick=()=>openParcel(false);\n  again.onclick=()=>{\n    audio.pause();if(audio.readyState)audio.currentTime=0;\n    record.hidden=true;paper.hidden=false;opening=false;\n    paper.classList.remove('unfolded');get('openPlaying').focus({preventScroll:true});window.scrollTo(0,0);\n  };\n}\ndocument.addEventListener('visibilitychange',()=>{if(document.hidden)audio.pause()});\ndiscGesture(get('disk'),get('spin'),audio,()=>{if(audio.paused)toggle()},progress);\naudio.addEventListener('error',unavailable);\nif(audio.error)unavailable();\nfor(const event of ['play','pause','ended','loadedmetadata','timeupdate','seeked'])audio.addEventListener(event,status);\ndocument.querySelectorAll('.toggle').forEach(e=>e.addEventListener('click',toggle));\nseek.oninput=()=>{if(audio.readyState)audio.currentTime=Number(seek.value);progress()};\nconst cover=get('flip');\nlet swipeStart=null,turned=false,adjust=0;\nfunction turnCover(){\n const back=get('deck').classList.toggle('reversed');\n get('flip').setAttribute('aria-pressed',String(back));\n get('hint').textContent=back?\"轻点“读信”即可放大查看。\":\"轻点封面查看背面。\";\n}\ncover.onpointerdown=e=>{\n turned=false;\n swipeStart=e.isPrimary&&e.pointerType!=='mouse'?{id:e.pointerId,x:e.clientX,y:e.clientY}:null;\n if(swipeStart)cover.setPointerCapture(e.pointerId);\n};\ncover.onpointercancel=()=>{swipeStart=null};\ncover.onpointerup=e=>{\n if(!swipeStart||swipeStart.id!==e.pointerId)return;\n const dx=e.clientX-swipeStart.x,dy=e.clientY-swipeStart.y;\n swipeStart=null;\n // A browser may omit the first synthetic click just after a horizontal drag.\n if(Math.hypot(dx,dy)<11||(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)*1.4)){turned=true;turnCover()}\n};\ncover.onclick=e=>{if(!turned||!e.detail)turnCover()};\nfunction resizeText(delta){\n adjust=Math.max(-2,Math.min(10,adjust+delta));\n get('body').style.setProperty('--adjust',adjust+'px');\n get('typeDown').disabled=adjust===-2;\n get('typeUp').disabled=adjust===10;\n}\nget('typeDown').onclick=()=>resizeText(-2);\nget('typeUp').onclick=()=>resizeText(2);\nget('read').onclick=()=>{page.showModal();page.scrollTop=0;get('close').focus({preventScroll:true})};\nget('close').onclick=()=>page.close();\npage.addEventListener('click',e=>{\n if(e.target!==page)return;\n const r=page.getBoundingClientRect();\n if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)page.close();\n});\nwindow.addEventListener('keydown',ev=>{\n if(get('filmPage')?.open||cinema.open||last.open)return;\n if(ev.key==='Escape'&&!page.open&&!flow.open&&parent!==window)parent.postMessage('recordletter:close','*');\n if(ev.code==='Space'&&!ev.target.closest('button,input')&&!get('recordPage').hidden){ev.preventDefault();if(!ev.repeat)toggle()}\n});\nstatus();\n</script>\n</body>\n</html>\n"][uiLocales.indexOf(uiLang)];
const paths = {
  discCut:'<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="2.6"/><path d="M12 5.5a6.5 6.5 0 0 0-6.5 6.5M12 18.5a6.5 6.5 0 0 0 6.5-6.5"/>',
  toolkit:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/><path d="M17.5 2.6v7.8M13.6 6.5h7.8"/>',
  cassette:'<rect x="2" y="4" width="20" height="16" rx="3"/><circle cx="8" cy="10" r="2.3"/><circle cx="16" cy="10" r="2.3"/><path d="M8 7.7h8M8 12.3h8M6 20l1.7-4h8.6l1.7 4"/>',
  tiles:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5"/>',
  restore:'<path d="M3 10a9 9 0 1 1 1.5 7M3 4v6h6M12 7v6l3 2"/>',
  phones:'<path d="M3 14v-2a9 9 0 1 1 18 0v2"/><rect x="3" y="12" width="5" height="9" rx="2"/><rect x="16" y="12" width="5" height="9" rx="2"/>',
  backTen:'<path d="M4 9a9 9 0 1 1 .3 7M4 4v5h5"/><path d="M7.5 11.4l1.5-1v5.1M14 10.3a1.9 2.7 0 1 1 0 5.4 1.9 2.7 0 1 1 0-5.4Z"/>',
  aheadTen:'<path d="M20 9A9 9 0 1 0 19.7 16M20 4v5h-5"/><path d="M7.5 11.4l1.5-1v5.1M14 10.3a1.9 2.7 0 1 1 0 5.4 1.9 2.7 0 1 1 0-5.4Z"/>',
  grid:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M13 3v18M13 12h8"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/>',
  printer:'<path d="M6 8V3h12v5m0 9h2a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h2m0-4h12v8H6zm12-2h.01"/>',
  pulse:'<path d="M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4"/>',
  gift:'<path d="M4 10h16v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM12 7v14"/><rect x="2" y="7" width="20" height="4" rx="1"/><path d="M12 7C9-2 1 5 8 7zm0 0c3-9 11-2 4 0z"/>',
  reply:'<path d="m10 5-7 6 7 6v-4q9 0 11 6-1-10-11-10z"/>',
  pen:'<path d="m4 15 12-12a2 2 0 0 1 3 0l2 2a2 2 0 0 1 0 3L9 20l-6 1 1-6Zm10-9 5 5M4 15l5 5M13 21h8"/>',
  stamp:'<path d="M3 3h3a1.5 1.5 0 0 0 3 0h6a1.5 1.5 0 0 0 3 0h3v3a1.5 1.5 0 0 0 0 3v6a1.5 1.5 0 0 0 0 3v3h-3a1.5 1.5 0 0 0-3 0H9a1.5 1.5 0 0 0-3 0H3v-3a1.5 1.5 0 0 0 0-3V9a1.5 1.5 0 0 0 0-3Z"/><rect x="8" y="8" width="8" height="8" rx="1"/>',
  erase:'<path d="m4 13 9-10q1-1 2 0l6 6q1 1 0 2L12 21H8l-5-5q-1-1 1-3Zm3-3 9 8M12 21h9"/>',
  sticker:'<path d="M19.5 14h-3a3 3 0 0 0-3 3v3.4M21 12v-2a8 8 0 0 0-8-8h-2a9.5 9.5 0 1 0 3 18.5c2-.4 6.8-5.3 7-8.5ZM8.5 9v1M14.5 9v1M8 13q2 2.5 4 1.5"/>',
  topLayer:'<path d="m2.5 10 9.5-5 9.5 5-9.5 5L2.5 10Zm0 4 9.5 5 9.5-5M12 10V2m-3 3 3-3 3 3"/>',
  camera:'<path d="M4 6h3l1.5-2.5h7L17 6h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4.1"/>',
  qr:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zm7 0v2m-7 5h2m2-2h3v2M6.5 6.5h.1m10.9 0h.1m-11 11h.1"/>',
  scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.2 8.2 21 21M8.2 15.8 21 3"/>',
  type:'<path d="M4 8V4h16v4M12 5v15m-4 0h8"/>',
  move:'<path d="M12 2v20M2 12h20M9 5l3-3 3 3m-6 14 3 3 3-3M5 9l-3 3 3 3m14-6 3 3-3 3"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  arrowLeft:'<path d="M20 12H4m7-7-7 7 7 7"/>',
  exit:'<path d="M9 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4M11 13 21 3m-8 0h8v8"/>',
  device:'<path d="M8 21h8M12 18v3"/><rect x="2" y="3" width="20" height="15" rx="3"/><path d="m8 10.4 2.6 2.6L16 7.6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.2" ry="9.5"/><path d="M2.5 12h19"/>',
  heart:'<path d="M12 21C9 18.5 2 14 2 8a5.2 5.2 0 0 1 10-2 5.2 5.2 0 0 1 10 2c0 6-7 10.5-10 13Z"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1"/>',
  help:'<circle cx="12" cy="12" r="9.2"/><path d="M9.3 9a2.75 2.75 0 1 1 4.5 2.2C12.6 12 12 12.3 12 13.6M12 17h.01"/>',
  library:'<path d="M3 5v15M7.5 4v16M12.5 5.5l4-1 4 14.5-4 1z"/>',
  bookmark:'<path d="M5.5 5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v16L12 16.9 5.5 21z"/>',
  share:'<path d="M12 15V3m-4.5 4.5L12 3l4.5 4.5M5 11H4a1 1 0 0 0-1 1v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a1 1 0 0 0-1-1h-1"/>',
  undo:'<path d="M4 10h10.5a5.5 5.5 0 0 1 0 11H12M9 5l-5 5 5 5" transform="translate(0 -1)"/>',
  redo:'<path d="M20 10H9.5a5.5 5.5 0 0 0 0 11H12m3-16 5 5-5 5" transform="translate(0 -1)"/>',
  dice:'<g transform="rotate(-16 12 12)"><rect x="4" y="4" width="16" height="16" rx="3.5"/><path d="M8.2 8.2h.1m3.7 3.8h.1m3.7 3.8h.1" stroke-width="2.8"/></g>',
  expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
  chevronDown:'<path d="m6 9 6 6 6-6"/>',
  chevron:'<path d="m9 5 7 7-7 7"/>',
  repeat:'<path d="M3 11V9a3 3 0 0 1 3-3h14m-3-3 3 3-3 3M21 13v2a3 3 0 0 1-3 3H4m3-3-3 3 3 3"/>',
  prev:'<path fill="currentColor" stroke="none" d="M5.5 4.5A1.5 1.5 0 0 1 7 6v5l11.2-6.3Q21 3.3 21 6.2v11.6q0 2.9-2.8 1.5L7 13v5a1.5 1.5 0 0 1-3 0V6a1.5 1.5 0 0 1 1.5-1.5Z"/>',
  next:'<path fill="currentColor" stroke="none" d="M18.5 4.5A1.5 1.5 0 0 0 17 6v5L5.8 4.7Q3 3.3 3 6.2v11.6q0 2.9 2.8 1.5L17 13v5a1.5 1.5 0 0 0 3 0V6a1.5 1.5 0 0 0-1.5-1.5Z"/>',
  play:'<path fill="currentColor" stroke="none" d="M6 4.6Q6 1.8 8.6 3.3L21 10.7q2.2 1.3 0 2.6L8.6 20.7Q6 22.2 6 19.4Z"/>',
  pause:'<path fill="currentColor" stroke="none" d="M6 4h2a1.5 1.5 0 0 1 1.5 1.5v13A1.5 1.5 0 0 1 8 20H6a1.5 1.5 0 0 1-1.5-1.5v-13A1.5 1.5 0 0 1 6 4m10 0h2a1.5 1.5 0 0 1 1.5 1.5v13A1.5 1.5 0 0 1 18 20h-2a1.5 1.5 0 0 1-1.5-1.5v-13A1.5 1.5 0 0 1 16 4"/>',
  volume:'<path d="M11.5 4.5 6 9H3v6h3l5.5 4.5zm4 4a5 5 0 0 1 0 7M18.5 5a9.5 9.5 0 0 1 0 14"/>',
  muted:'<path d="M11.5 4.5 6 9H3v6h3l5.5 4.5zM16 10l5 5m0-5-5 5"/>',
  photo:'<rect x="3" y="3.5" width="18" height="17" rx="3"/><circle cx="9" cy="9" r="1.75"/><path d="m4 19 5-5 3 3 5-6 4 4"/>',
  music:'<path d="M9 17.5V6l11-2.5v11.7M9 9.5 20 7"/><ellipse cx="5.85" cy="17.5" rx="3.15" ry="2.7"/><ellipse cx="16.85" cy="15.2" rx="3.15" ry="2.7"/>',
  mail:'<rect x="2.5" y="4.5" width="19" height="15" rx="3"/><path d="m3 6 8 6a1.6 1.6 0 0 0 2 0l8-6"/>',
  sliders:'<path d="M3 7h3m5 0h10M3 17h10m5 0h3"/><circle cx="8.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>',
  imagePlus:'<path d="M20 11v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h7M19 2v6m-3-3h6M4 19l5-5 3 3 4-5 4 4"/><circle cx="8.5" cy="9.5" r="1.6"/>',
  layers:'<path d="m2.5 7 9.5-5 9.5 5-9.5 5zM3 12l9 5 9-5M3 17l9 5 9-5"/>',
  upload:'<path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3M12 15V3m-5 5 5-5 5 5"/>',
  download:'<path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3M12 3v12m-5-5 5 5 5-5"/>',
  mic:'<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 1 0 14 0m-7 7v3m-3 0h6"/>',
  sparkles:'<path d="M10 4q.7 8.5 8 9-7.3.5-8 9-.7-8.5-8-9 7.3-.5 8-9Zm9-3q.2 4 4 4-3.8 0-4 4-.2-4-4-4 3.8 0 4-4Z"/>',
  eye:'<path d="M2 12Q6 5.5 12 5.5T22 12q-4 6.5-10 6.5T2 12Z"/><circle cx="12" cy="12" r="3"/>',
  x:'<path d="m6 6 12 12M6 18 18 6"/>',
  check:'<path d="m5 12 4.5 4.5L19 7" stroke-width="2.5"/>',
  cloud:'<path d="M7.5 18H6a4.5 4.5 0 0 1-.5-9 6.5 6.5 0 0 1 12.8-.5A5 5 0 0 1 18 18h-1M9 14l2.5 2.5L16 12"/>',
  plus:'<path d="M12 4v16M4 12h16"/>',
  delete:'<path d="M3 6h18M9 6V3h6v3M5 6l1 13q0 2 2 2h8q2 0 2-2l1-13M10 10v7m4-7v7"/>',
  rotate:'<path d="M21 11a9 9 0 1 1-2-5l1 1m0-5v5h-5"/>',
  film:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 3v18M17 3v18M3 9h4m10 0h4M3 15h4m10 0h4M7 12h10"/>',
  flip:'<path d="m8 4-5 5 5 5M3 9h12a5 5 0 0 1 0 10h-4"/>',
  stop:'<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor" stroke="none"/>',
  link:'<path d="m10 13 4-4M8 9l-3.5 3.5a5 5 0 0 0 7 7L15 16m1-1 3.5-3.5a5 5 0 0 0-7-7L9 8"/>',
};
function icon(name) {
  return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[name]||'')+'</svg>';
}
function drawIcons(root=document) {
  root.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML=icon(el.dataset.icon) });
}


const $ = (id) => document.getElementById(id);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const two = n => String(n).padStart(2, '0');
const clock = s => Math.floor((s||0) / 60) + ':' + two(Math.floor((s||0) % 60));
const esc = txt => String(txt).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const filename = s => (s.trim().replace(/[\u0000-\u001f\\/:*?"<>|]+/g,'_').replace(/[. ]+$/,'') || uiString('나의 레코드')).slice(0,50);
const localDay = (d = new Date()) => [d.getFullYear(),two(d.getMonth()+1),two(d.getDate())].join('-');
const dateText = date => date?.replaceAll('-', '.') || '';
const animates = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const randomId = () => globalThis.crypto?.randomUUID?.() || Date.now().toString(36)+Math.random().toString(36).slice(2);
function graphemes(str) {
  if (typeof Intl.Segmenter !== 'function') return Array.from(str);
  const segmenter = graphemes.segmenter ??= new Intl.Segmenter('ko', {granularity:'grapheme'});
  return Array.from(segmenter.segment(str), x=>x.segment);
}
function canvasOf(width, height=width) {
  const c = document.createElement('canvas');
  c.width=width; c.height=height;
  return c;
}
const themes = translatedCatalog(()=>[
  {photo:'coast', name:uiString('한여름 바다'), title:'Summer Breeze', caption:uiString('그 여름, 우리가 좋아했던 바다'), font:'script', ink:'#fffaf0', disc:0, paper:0, song:'tide', track:'Blue Horizon', genre:'City Pop', accent:'#ee4a2d', bg:'#e4edf2'},
  {photo:'blossom', name:uiString('분홍 코스모스'), title:'In Bloom', caption:uiString('네가 웃으면 꽃이 피어'), font:'serif', ink:'#3a211f', disc:2, paper:1, song:'petals', track:'Petal Dance', genre:'Bossa Nova', accent:'#d84255', bg:'#f4e4e5'},
  {photo:'grove', name:uiString('초록 언덕'), title:'Sunday Drive', caption:uiString('우리, 길을 잃어도 좋아'), font:'bold', ink:'#ffec9c', disc:4, paper:3, song:'picnic', track:'Long Way Home', genre:'Acoustic Folk', accent:'#e8b62a', bg:'#e2e8d6'},
  {photo:'window', name:uiString('오후의 창가'), title:'Coffee Break', caption:uiString('잠깐 쉬어 가도 돼'), font:'serif', ink:'#fffaf0', disc:1, paper:0, song:'window', track:'Table for Two', genre:'Café Jazz', accent:'#dd6a36', bg:'#ede0cd'},
  {photo:'headlights', name:uiString('비 내린 서울'), title:'City Lights', caption:uiString('오늘 밤은 조금 더 천천히'), font:'note', ink:'#fffaf0', disc:5, paper:1, song:'headlights', track:'Seoul, 11:11', genre:'Dream Pop', accent:'#ce6595', bg:'#e8deef'},
  {photo:'snow', name:uiString('겨울 오두막'), title:'First Snow', caption:uiString('첫눈이 오면 만나자'), font:'script', ink:'#3a211f', disc:3, paper:2, song:'snow', track:'Quiet December', genre:'Piano & Cello', accent:'#758faa', bg:'#e0e9ed'},
]);
const fonts = translatedCatalog(()=>[
  ['script',uiString('브러시'),'Yellowtail'],['serif',uiString('세리프'),'Display'],['bold',uiString('볼드'),'Grotesk'],['note',uiString('손글씨'),'Caveat']
]);
const vinyls = translatedCatalog(()=>[
  [uiString('클래식 블랙'),'#1e1e20','#f64d2e'],[uiString('체리 레드'),'#ca3027','#ffe7ac'],
  [uiString('로즈 핑크'),'#ef9cb2','#ba314b'],[uiString('오션 블루'),'#4184cd','#ecf0c8'],
  [uiString('세이지 그린'),'#6fa893','#ffe896'],[uiString('라일락'),'#a794d3','#55356d'],
  [uiString('허니 앰버'),'#efa532','#932e22'],[uiString('크림 화이트'),'#f4eedb','#ef512b']
]);
const papers = translatedCatalog(()=>[
  [uiString('버터크림'),'#faf1db','#393129','#c45339'],[uiString('벚꽃'),'#f9e0e1','#4c2b32','#b7364a'],
  [uiString('파우더 블루'),'#e2eff7','#1f3a53','#225988'],[uiString('민트'),'#e2eee2','#233f38','#24634f'],
  [uiString('미드나이트'),'#212c3f','#f3eddf','#ffb47b']
]);
const inks = translatedCatalog(()=>[[uiString('아이보리'),'#fffaf0'],[uiString('먹색'),'#3a211f'],[uiString('레몬'),'#ffec9c']]);
const artwork = id => themes.find(t=>t.photo===id) || themes[0];
// Keep the six visual themes separate from the music catalogue.
const musicList=translatedCatalog(()=>[
  ...themes.map((t,i)=>({...t,mood:[2,1,2,1,3,0][i]})),
  ...media.album.map(([song,track,genre,cover,mood])=>({...themes[cover],song,track,genre,mood,extra:true}))
]);
const soundtrack=id=>musicList.find(t=>t.song===id)||musicList[0];
const usesAlbum=s=>soundtrack(s.song).extra||s.tape?.parts.some(([id])=>soundtrack(id).extra);
function sourceSong(s) {
  if(s.song==='mix'&&s.tape?.audio)return s.tape.audio;
  if (s.song==='custom' && s.customSound) return s.customSound;
  const t = soundtrack(s.song);
  return {name:t.track, genre:t.genre, url:media.music[t.song], ...media.waves[t.song]};
}
function selectedCut(s){return s.segment?.song===s.song?s.segment:null}
function rawSong(s){return selectedCut(s)?.audio||sourceSong(s)}
function currentSong(s){return s.tone?.audio||rawSong(s)}
async function audioBytes(url){
  if(url.startsWith('data:'))return dataBytes(url).buffer;
  if(!Object.values(media.music).includes(url))throw fail(uiString('음악 파일을 확인해 주세요.'));
  const response=await fetch(url,{credentials:'omit',mode:'same-origin'});
  if(!response.ok)throw fail(uiString('음악을 불러오지 못했어요. 연결을 확인해 주세요.'));
  return response.arrayBuffer();
}
async function embedAudio(url){
  if(url.startsWith('data:'))return url;
  return readData(new Blob([await audioBytes(url)],{type:'audio/mpeg'}));
}
function currentPhoto(s) {return (s.photo==='custom' && s.customPhoto) || media.photos[s.photo] || media.photos.coast}
const defaultCrop = () => ({zoom:1, x:0, y:0, turn:0, effect:'natural'});
const defaultLettering = () => ({x:0,y:0,scale:1,tilt:0,shade:0});
function defaults() {
  const {photo,title,caption,font,ink,disc,paper,song} = themes[0];
  return {
    photo,title,caption,font,ink,disc,paper,song,cinema:false,coda:null,collage:null,cues:null,envelope:null,press:null,tape:null,weather:null,reel:null,tone:null,
    layout:'full', position:'top', lettering:defaultLettering(), date:localDay(), showDate:true, decor:true,
    from:uiString('나'), to:uiString('여름을 좋아하는 너'),
    message:uiString('기억나? 바다를 보러 가던 날,\n버스를 잘못 타서 한참을 걸었잖아.\n\n이상하게 그날 제일 선명하게 남은 건\n파도 소리보다 길을 잃고 웃던 우리야.\n\n이번 여름에도 같이 헤매자.'),
    stamp:true, letterFont:'serif', crop:defaultCrop(), customPhoto:null, customSound:null, segment:null, stickers:[], stampArt:[]
  };
}
function applyTheme(s, t, switchSong=true) {
  const changes = {photo:t.photo, crop:defaultCrop(), lettering:defaultLettering(), disc:t.disc, paper:t.paper, ink:t.ink, font:t.font};
  if (switchSong){changes.song=t.song;changes.segment=null}
  if (themes.some(p=>p.title===s.title)) changes.title=t.title;
  if (themes.some(p=>p.caption===s.caption)) changes.caption=t.caption;
  return changes;
}
// Small immutable snapshots share large photo/audio strings instead of cloning them on each keystroke.
function createHistory(initial, now=()=>Date.now()) {
  const past=[], future=[];
  let state=initial, prevKey='', stamp=0;
  function move(from,to) {
    if (!from.length) return false;
    to.push(state);
    state=from.pop();
    prevKey='';
    return true;
  }
  function trim() {
    if (past.length>60) past.shift();
    let byteCount=0;
    const seen=new Set();
    for (let i=past.length-1; i>=0; i--) {
      for(const asset of [past[i].coda,past[i].customPhoto,past[i].customSound,past[i].segment?.audio,past[i].tape?.audio,past[i].tone?.audio,...(past[i].reel?.frames||[]).map(row=>row[0]),...(past[i].collage?.cells||[]).map(row=>row[0])]){
        if(asset && !seen.has(asset)){
          byteCount+=(asset.url||asset).length; seen.add(asset);
        }
      }
      if(byteCount>55*1024*1024 && i<past.length-1){past.splice(0,i+1);break}
    }
  }
  return {
    get state(){return state},
    get canUndo(){return !!past.length},
    get canRedo(){return !!future.length},
    update(changes, group='') {
      if (!Object.keys(changes).some(k=>state[k]!==changes[k])) return false;
      const ts=now();
      if (!group || group!==prevKey || ts-stamp>850) {
        past.push(state); trim();
      }
      state={...state, ...changes};
      future.length=0; stamp=ts; prevKey=group;
      return true;
    },
    undo:()=>move(past, future), redo:()=>move(future, past),
    reset(next){past.length=0; future.length=0; prevKey=''; state=next;}
  };
}
const model=createHistory(defaults());
const state=()=>model.state;
let toastTimer;
function toast(text, ms=2700) {
  const node=$('toast');
  clearTimeout(toastTimer);
  node.hidden=false; node.textContent=text;
  toastTimer=setTimeout(()=>{node.hidden=true},ms);
}
function onError(error) {
  console.error(error);
  const msg = error?.userMessage || uiString('처리하지 못했어요. 파일과 브라우저 설정을 확인해 주세요.');
  if ($('dialog').open) {
    const target=$('dialogBody'); let el=target.querySelector('.error');
    if(!el){el=document.createElement('p');el.className='error';el.role='alert';target.prepend(el)}
    el.textContent=msg; el.scrollIntoView({block:'nearest'});
  } else toast(msg, 4300);
}
function fail(message) { const e=new Error(message); e.userMessage=message; return e; }
function readData(file) {
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>resolve(reader.result);
    reader.onerror=()=>reject(fail(uiString('파일을 읽을 수 없어요. 다시 선택해 주세요.')));
    reader.readAsDataURL(file);
  });
}
function loadPhoto(url) {
  return new Promise((resolve,reject)=>{
    const img=new Image();
    img.onload=()=>resolve(img);
    img.onerror=()=>reject(fail(uiString('사진을 열지 못했어요. JPG 또는 PNG 사진을 골라 주세요.')));
    img.src=url;
  });
}
function blobCanvas(canvas, type='image/png', q=.95) {
  return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(fail(uiString('이미지를 만들 수 없어요.'))),type,q));
}
function download(blob, name) {
  const link=document.createElement('a');
  link.href=URL.createObjectURL(blob); link.download=name;
  document.body.append(link); link.click(); link.remove();
  setTimeout(()=>URL.revokeObjectURL(link.href),90000);
}


// All art is drawn in 1000-unit print coordinates, independent of screen DPI.
function printContext(canvas) {
  const g=canvas.getContext('2d');
  g.setTransform(canvas.width/1000,0,0,canvas.height/1000,0,0);
  g.clearRect(0,0,1000,1000);
  g.textBaseline='alphabetic'; g.textAlign='left';
  if ('letterSpacing' in g) g.letterSpacing='0px';
  g.imageSmoothingEnabled=true;
  g.imageSmoothingQuality='high';
  return g;
}
function rng(seed=4123) {
  return () => ((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
}
function grain() {
  if(grain.tile) return grain.tile;
  const c=canvasOf(160),g=c.getContext('2d'),data=g.createImageData(160,160);
  const rand=rng();
  for(let i=0;i<data.data.length;i+=4){
    const v=rand()*255;
    data.data.set([v,v,v,255],i);
  }
  g.putImageData(data,0,0);
  grain.tile=c;
  return c;
}
function texture(g, opacity=.07, mode='overlay') {
  g.save();
  g.globalCompositeOperation=mode;
  g.globalAlpha=opacity;
  g.fillStyle=g.createPattern(grain(),'repeat');
  g.fillRect(-500,-500,2000,2000);
  g.restore();
}
function ring(g,x,y,r,color,weight=0) {
  g.beginPath();g.arc(x,y,r,0,2*Math.PI);
  if(weight){g.lineWidth=weight;g.strokeStyle=color;g.stroke()}
  else {g.fillStyle=color;g.fill()}
}
function line(g,x,y,x2,y2,color,width=1) {
  g.beginPath(); g.moveTo(x,y);g.lineTo(x2,y2);g.strokeStyle=color;g.lineWidth=width;g.stroke();
}
function edgeType(g,text,r,mid,spread,bottom=false) {
  g.save();
  g.rotate(mid-spread/2*(bottom?-1:1));
  g.textAlign='center';g.textBaseline='middle';
  for (const char of text) {
    g.fillText(char,0,bottom?r:-r);
    g.rotate(spread/(text.length-1)*(bottom?-1:1));
  }
  g.restore();
}
function angular(g,stops,angle=0) {
  if(!g.createConicGradient) return 'transparent';
  const grad=g.createConicGradient(angle,0,0);
  for(const [step,col] of stops) grad.addColorStop(step,col);
  return grad;
}
function drawVinyl(disc, shine, s, photo=null) {
  const g=printContext(disc), h=printContext(shine);
  const [,body,label]=vinyls[s.disc], dark=s.disc===0;
  const rand=rng(3415);
  g.save(); g.translate(500,500);
  ring(g,0,0,499.8,dark?'#0a0a0a':body);
  ring(g,0,0,497.5,'#0006',2.5);
  ring(g,0,0,495,'#fff5',1.3);
  ring(g,0,0,492,body);
  ring(g,0,0,490,'#0003',1);
  ring(g,0,0,486,dark?'#101011':'#fff1');
  ring(g,0,0,482,body);
  ring(g,0,0,481,dark?'#0006':'#0001');
  if(s.press)paintResin(g,s.press[0],body,label);
  for (let r=478;r>206;r-=1.85+rand()*.85) {
    const intensity=rand()*.17+.025;
    ring(g,0,0,r,'rgba(255,255,255,'+intensity+')',.42+rand()*.46);
    ring(g,0,0,r-.94,'rgba(0,0,0,'+(rand()*.39+.11)+')',.54+rand()*.86);
  }
  // Wider bands between tracks give the grooves their characteristic changes in density.
  for(const r of [481,430,388,329,273,231,204,190,180]){
    ring(g,0,0,r,'#08070766',3.3);ring(g,0,0,r-2,'#fff3',.94);
    ring(g,0,0,r+2.25,'#0004',.72);
  }
  g.beginPath();g.arc(0,0,488,0,Math.PI*2);g.clip();
  g.fillStyle=angular(g,[[0,'#0000'],[.15,'#0002'],[.23,'#ffffff07'],[.29,'#0000'],[.48,'#0002'],[.65,'#fff1'],[.81,'#0001'],[1,'#0000']]);
  g.fillRect(-500,-500,1000,1000);
  for(let a=0;a<135;a++){
    const t=rand()*Math.PI*2,r=204+rand()*268;
    ring(g,Math.sin(t)*r,Math.cos(t)*r,.17+rand()*1.5,'rgba(248,246,238,'+rand()*.23+')');
  }
  ring(g,0,0,186,dark?'#101011':body);
  ring(g,0,0,177,'#0005',2);ring(g,0,0,175,'#fff2',1.1);
  ring(g,0,0,170,label);ring(g,0,0,168,'#0002',1.4);
  const lc=[1,3,4].includes(s.disc)?'#342317':'#fff1cf';
  ring(g,0,0,156,lc,1);ring(g,0,0,129,lc,1.3);
  g.save();g.fillStyle=lc;
  g.font='700 14px Grotesk, sans-serif';
  edgeType(g,'R E C O R D   L E T T E R',142,0,2.19);
  edgeType(g,'3 3   1 / 3   R P M    •    S T E R E O',142,0,2.42,true);
  g.textAlign='center';g.textBaseline='middle';
  g.font='800 italic 43px Brand, Georgia, serif';g.fillText('RL',0,-78);
  g.font='700 17px Grotesk,sans-serif';g.fillText('SIDE',-82,-6);g.fillText('A',-82,16);
  g.font='700 17px Grotesk,sans-serif';g.fillText('VOL.',82,-6);g.fillText('01',82,16);
  g.font='700 16px Grotesk,sans-serif';g.fillText('STEREO',0,84);
  for(const x of [-85,85]){line(g,x-25,-27,x+25,-27,lc,1.6);line(g,x-25,36,x+25,36,lc,1.6)}
  ring(g,-9,57,10,lc,2);ring(g,9,57,10,lc,2);
  g.restore();
  if(s.press?.[1])paintSeal(g,s,photo,label,lc);
  ring(g,0,0,41,'#ffffff40',2);ring(g,0,0,38,'#0001',2);
  ring(g,0,0,12,'#420c0733');ring(g,0,0,10,'#23201f');ring(g,.3,1.2,8.2,'#eee9df');
  texture(g,.1);
  g.restore();
  h.save(); h.translate(500,500);
  h.beginPath();h.arc(0,0,499.4,0,Math.PI*2);h.arc(0,0,170,0,Math.PI*2,true);h.clip('evenodd');
  const glare=[
    [0,'#0001'],[.035,'#0001'],[.101,'#ffffff08'],[.128,'#ffffff24'],[.142,'#ffffff0e'],[.176,'#0001'],
    [.19,'#ffffff05'],[.229,'#ffffff44'],[.252,'#ffffff17'],[.29,'#0002'],[.375,'#0003'],[.45,'#ffffff23'],
    [.5,'#0001'],[.545,'#0003'],[.61,'#ffffff0a'],[.66,'#ffffff35'],[.695,'#ffffff08'],
    [.725,'#ffffff06'],[.765,'#ffffff47'],[.789,'#ffffff25'],[.819,'#ffffff08'],[.855,'#0003'],[.923,'#0001'],[.968,'#ffffff1a'],[1,'#0001']
  ];
  h.fillStyle=angular(h,glare,-.69);
  h.fillRect(-500,-500,1000,1000);
  const edge=h.createRadialGradient(0,0,167,0,0,500);
  edge.addColorStop(0,'#0004');edge.addColorStop(.16,'#0000');edge.addColorStop(.92,'#fff0');edge.addColorStop(1,'#0004');
  h.fillStyle=edge;h.fillRect(-500,-500,1000,1000);
  h.restore();
}


// Original die-cut illustrations. Stable numeric IDs are part of the project and URL format.
const stickerNames=translatedCatalog(()=>[
  uiString('두근두근'),uiString('스마일 꽃'),uiString('카세트테이프'),uiString('유성'),uiString('체리 두 알'),uiString('인스턴트 카메라'),
  uiString('별이 빛나는 밤'),uiString('무지개'),uiString('파란 행성'),uiString('작은 레코드'),uiString('행운의 클로버'),uiString('행복한 태양')
]);
const stickerArt=new Map();
function drawDecal(c,id){
  const g=c.getContext('2d'),navy='#252638',milk='#fffcf1',red='#fc573f',pink='#ff96b5',yellow='#ffcf39',blue='#3078cd',green='#1a9065';
  const tau=Math.PI*2;
  g.setTransform(c.width/100,0,0,c.height/100,0,0);
  g.lineCap=g.lineJoin='round';
  function paint(path,fill,stroke,width=2.3){
    if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke(path)}
    if(fill){g.fillStyle=fill;g.fill(path)}
  }
  function path(d,fill=null,stroke=navy,w=2.4){paint(new Path2D(d),fill,stroke,w)}
  function oval(x,y,rx,ry,fill,stroke=null,w=2.4,r=0){
    const p=new Path2D();p.ellipse(x,y,rx,ry,r,0,tau);paint(p,fill,stroke,w);
  }
  const dot=(x,y,r,color,stroke=null,w=2.3)=>oval(x,y,r,r,color,stroke,w);
  function block(x,y,w,h,r,color,stroke=null,weight=2){
    const p=new Path2D();
    p.moveTo(x+r,y);p.arcTo(x+w,y,x+w,y+h,r);p.arcTo(x+w,y+h,x,y+h,r);
    p.arcTo(x,y+h,x,y,r);p.arcTo(x,y,x+w,y,r);p.closePath();paint(p,color,stroke,weight);
  }
  function smile(x,y,s){
    g.save();g.translate(x,y);g.scale(s,s);
    oval(-8,-5,2.4,4.6,navy);oval(8,-5,2.4,4.6,navy);
    path('M-13 4 C-9 15 9 15 13 4',null,navy,3.3);g.restore();
  }
  function burst(x,y,s,color){
    g.save();g.translate(x,y);g.scale(s,s);
    path('M0 -13 Q2 -2 10 0 Q2 1 0 13 Q-2 2 -10 0 Q-2 -1 0 -13Z',color,null);g.restore();
  }
  switch(id){
    case 0:{
      const d='M50 87 C31 72 10 59 10 36 C10 11 35 6 50 27 C64 5 90 13 90 36 C90 58 66 77 50 87Z';
      path(d,milk,milk,9);
      path(d,'#be3140',navy,3.4);
      path('M50 82 C27 63 13 54 13 35 C13 17 32 6 50 30 C66 7 86 18 86 35 C86 55 63 71 50 82Z',red,null);
      path('M20 35 Q23 22 33 24',null,milk,4.3);
      burst(68,40,.95,milk);burst(58,51,.38,milk);
      break;
    }
    case 1:{
      for(const r of [14.5,10.5]){
        for(let i=0;i<10;i++){
          const t=i*tau/10;
          oval(50+24*Math.cos(t),50+24*Math.sin(t),r+6,r,r>11?milk:pink,r>11?milk:navy,r>11?3:2.6,t);
        }
      }
      dot(50,50,20,yellow,navy,3);smile(50,51,1);break;
    }
    case 2:
      block(8,20,84,60,7,milk,milk,9);
      block(8,20,84,60,7,navy);
      block(11,23,78,43,4,'#88c5ea');
      block(16,27,68,12,3,milk);
      path('M20 34H59M66 34H79',null,red,1.8);
      block(18,43,64,18,9,navy);
      for(const x of [29,71]){dot(x,52,6,milk);dot(x,52,2.9,navy)}
      block(40,49,20,6,2,pink);
      path('M22 78 27 68H73L78 78Z','#dadbd2',null);
      for(const x of [32,68])dot(x,74,2,navy);
      break;
    case 3:{
      path('M9 70Q33 32 67 31L68 66Q37 63 18 84Z',red,milk,10);
      path('M12 70Q35 40 62 39',null,yellow,8);
      path('M16 76Q40 49 66 52',null,'#75bedf',7);
      const z='M63 12L72 31L92 34L77 50L80 71L61 61L42 69L47 47L33 31L54 29Z';
      path(z,milk,milk,8);path(z,yellow,navy,3);
      smile(62,43,.82);break;
    }
    case 4:{
      const branch='M28 63Q55 49 60 15Q70 28 73 59';
      path(branch,null,milk,13);path(branch,null,green,5.3);
      path('M59 18Q35 3 22 20Q43 36 59 18Z',green,milk,8);
      path('M33 20L55 18',null,'#a9d77c',2);
      for(const [x,y] of [[29,68],[71,63]]){
        dot(x,y,19,red,milk,9);dot(x,y,18.8,red,'#922740',2.8);
        path('M'+(x-12)+' '+(y-1)+'q1 -9 9 -10',null,milk,4);
      }
      break;
    }
    case 5:
      block(10,24,80,55,9,milk,milk,10);block(19,17,18,15,4,red,milk,8);
      block(10,23,80,56,8,navy);block(13,26,74,49,6,'#6ebcb5');
      block(13,37,74,11,0,milk);block(20,29,17,6,2,navy);
      dot(78,32,3.8,red);dot(50,53,22,milk,navy,2.5);dot(50,53,18,navy);
      dot(50,53,11,'#395b94');dot(44,47,4,milk);dot(56,58,2.5,'#a1e4f1');
      break;
    case 6:{
      const moon='M58 12A39 39 0 1 0 87 65A31 31 0 0 1 58 12Z';
      path(moon,milk,milk,10);path(moon,yellow,navy,2.5);
      path('M22 48Q27 55 34 48M35 63Q40 67 46 62',null,navy,3);
      burst(74,31,1.65,milk);burst(74,31,1.24,red);
      burst(56,44,.82,milk);burst(56,44,.57,blue);break;
    }
    case 7:
      for(const [i,color] of [milk,red,yellow,'#35a78b',blue].entries()){
        const r=38-i*6.2;
        const arc=new Path2D();arc.arc(50,62,r,Math.PI,tau);
        paint(arc,null,color,i===0?8:7);
      }
      for(const x of [22,78]){
        dot(x-8,68,9,milk);dot(x,63,11,milk);dot(x+8,68,9,milk);block(x-10,66,20,11,4,milk);
        smile(x,66,.47);
      }
      break;
    case 8:
      dot(50,50,30,blue,milk,9);dot(50,50,29,blue,navy);
      path('M32 37Q36 30 45 29',null,'#b0e1f6',5);
      path('M23 46C-10 80 24 77 54 63C87 48 110 12 77 32',null,milk,10);
      path('M23 46C-10 80 24 77 54 63C87 48 110 12 77 32',null,yellow,5);
      burst(18,23,1,milk);burst(82,78,.72,milk);break;
    case 9:
      dot(50,50,40,navy,milk,9);
      for(const r of [22,27,32,37]){const a=new Path2D();a.arc(50,50,r,3.4,4.55);a.moveTo(50+r*Math.cos(.25),50+r*Math.sin(.25));a.arc(50,50,r,.25,1.5);paint(a,null,'#68678a',1.7)}
      dot(50,50,18,red);dot(50,50,4,milk);burst(78,23,.95,yellow);break;
    case 10:
      path('M50 48Q51 80 69 89',null,milk,12);path('M50 48Q51 80 69 89',null,green,5);
      for(let i=0;i<4;i++){
        g.save();g.translate(50,46);g.rotate(i*Math.PI/2);
        path('M0 2C-30 -10 -22 -47 0 -33C22 -47 30 -10 0 2Z',i%2?'#39a96c':'#61be71',milk,6);
        path('M0 0V-21',null,'#167248',2);g.restore();
      }
      dot(50,46,5,yellow);break;
    case 11:{
      const rays=new Path2D();
      for(let i=0;i<24;i++){
        const r=i%2?31:43,t=i*tau/24;
        rays.lineTo(50+r*Math.cos(t),50+r*Math.sin(t));
      }
      rays.closePath();paint(rays,red,milk,8);
      dot(50,50,28,yellow);smile(50,50,1.25);break;
    }
  }
}
function stickerImage(id){
  if(!stickerArt.has(id)){
    const c=canvasOf(512);
    drawDecal(c,id);
    stickerArt.set(id,c);
  }
  return stickerArt.get(id);
}
function printStickers(g,stickers=[]){
  g.save();g.shadowColor='#130e1660';g.shadowBlur=5;g.shadowOffsetY=2;
  for(const [id,x,y,size,angle] of stickers){
    g.save();g.translate(x,y);g.rotate(angle*Math.PI/180);
    g.drawImage(stickerImage(id),-size/2,-size/2,size,size);g.restore();
  }
  g.restore();
}


const filters=translatedCatalog(()=>[['natural',uiString('원본')],['warm',uiString('노을')],['cool',uiString('새벽')],['fade',uiString('필름')],['mono',uiString('흑백')]]);
function cropGeometry(img, crop) {
  const sideways=crop.turn%2===1;
  const w=sideways?img.height:img.width, h=sideways?img.width:img.height;
  const scale=1000/Math.min(w,h)*crop.zoom;
  return {w:w*scale,h:h*scale,sw:img.width*scale,sh:img.height*scale};
}
function cropImage(canvas,img,crop) {
  const g=printContext(canvas);
  const {w,h,sw,sh}=cropGeometry(img,crop);
  g.save();
  g.fillStyle='#f9f5ec'; g.fillRect(0,0,1000,1000);
  g.translate(500+crop.x*(w-1000)/2,500+crop.y*(h-1000)/2);
  g.rotate(crop.turn*Math.PI/2);
  g.drawImage(img,-sw/2,-sh/2,sw,sh);
  g.restore();
  if(crop.effect==='natural')return;
  if(crop.effect==='mono') {
    g.save();
    g.globalCompositeOperation='saturation';
    g.fillStyle='#808080';g.fillRect(0,0,1000,1000);
    g.restore();
    return;
  }
  const tones={warm:['#ffbc68','#bd5422'],cool:['#7cceff','#253c7a'],fade:['#ffe2a9','#413535']};
  const [hi,lo]=tones[crop.effect];
  g.save();g.globalCompositeOperation='soft-light';g.globalAlpha=.36;g.fillStyle=hi;g.fillRect(0,0,1000,1000);
  g.globalCompositeOperation=crop.effect==='fade'?'screen':'multiply';
  g.globalAlpha=crop.effect==='fade'?.65:.13;g.fillStyle=lo;g.fillRect(0,0,1000,1000);
  g.restore();
}
function fillCrop(g,img,x,y,w,h) {
  const scale=Math.max(w/img.width,h/img.height);
  const sw=w/scale, sh=h/scale;
  g.drawImage(img,(img.width-sw)/2,(img.height-sh)/2,sw,sh,x,y,w,h);
}
function printFamily(family){
  const fallbacks=uiLang==='zh-CN'?'PressSC, PressJP':'PressJP, PressSC';
  return family.replace(/,\s*(serif|sans-serif|cursive)$/,(_,generic)=>', '+fallbacks+', '+generic);
}
function textFits(g,text,maxWidth,size,family,bold='500') {
  family=printFamily(family);
  g.font=bold+' '+size+'px '+family;
  let width=g.measureText(text).width;
  if(width>maxWidth){
    size=size*maxWidth/width;
    g.font=bold+' '+size+'px '+family;
  }
  return size;
}
function star(g,x,y,w,h,color) {
  g.save();g.translate(x,y);g.scale(w,h);g.fillStyle=color;
  g.beginPath();g.moveTo(0,-1);
  for(let i=0;i<4;i++) {
    g.quadraticCurveTo(.058,-.087,1,0);g.rotate(Math.PI/2);
  }
  g.closePath();g.fill();g.restore();
}
function coverHead(g,s,fg,offset=0) {
  if(!s.decor)return;
  g.save();g.translate(0,offset);g.fillStyle=fg;g.strokeStyle=fg;
  g.textAlign='left';g.textBaseline='middle';g.lineWidth=2;
  g.font='680 20px Grotesk, sans-serif';
  if('letterSpacing'in g)g.letterSpacing='2px';
  ring(g,61,60,14,fg,2.5);ring(g,79,60,14,fg,2.5);
  g.fillText('STEREO',106,61);
  g.textAlign='right';g.font='600 20px Grotesk, sans-serif';
  g.fillText('SIDE A',952,60);
  g.restore();
}
function titleLines(text) {
  if(!text) return [];
  const words=text.split(/\s+/);
  const units=graphemes(text);
  if(units.length<10)return [text];
  const half=Math.ceil(units.length/2);
  if(units.length>=13 && words.some(word=>graphemes(word).length>units.length*.78))
    return [units.slice(0,half).join('').trimEnd(),units.slice(half).join('').trimStart()];
  if(words.length<2)return [text];
  let best=1,cost=Infinity;
  for(let i=1;i<words.length;i++){
    const score=Math.abs(words.slice(0,i).join(' ').length-text.length/2);
    if(score<cost){best=i;cost=score}
  }
  return [words.slice(0,best).join(' '),words.slice(best).join(' ')];
}
function luminance(hex){
  return [.2126,.7152,.0722].reduce((sum,weight,i)=>{
    let n=parseInt(hex.slice(i*2+1,i*2+3),16)/255;
    return sum+weight*(n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4));
  },0);
}
function titleY(position){return {top:285,middle:485,bottom:646}[position]}
function paintTitle(g,s,ink,instant=false) {
  const title=s.title.trim();
  if(!title)return {x:500,y:titleY(s.position),scale:1};
  const script=s.font==='script', small=instant, style=s.lettering||defaultLettering();
  g.save();
  const isHangul=/[가-힣ㄱ-ㅎㅏ-ㅣ\u3040-\u30ff\u3400-\u9fff]/.test(title);
  const lines=small?[title]:titleLines(title);
  const family={
    script:'Yellowtail, Pen, SerifKR, serif',serif:'Display, SerifKR, serif',
    bold:'Grotesk, Pretendard, sans-serif',note:'Caveat, Pen, SerifKR, cursive'
  }[s.font];
  const weight={script:'400',serif:'400',bold:'750',note:'600'}[s.font];
  const angle=small?0:(script?-.112:s.font==='note'?-.058:0)+style.tilt*Math.PI/180;
  const maxWidth=small?814:lines.length===2?755:839;
  let size=small?96:(isHangul?160:script?207:s.font==='note'?215:165);
  for(const l of lines) size=textFits(g,l,maxWidth,size,family,weight);
  g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle=ink;
  g.shadowColor=small?'transparent':'#15140740';g.shadowOffsetY=2;g.shadowBlur=6;
  const leading= isHangul?size*1.08:script?.796*size:.957*size;
  let widest=0;
  const spans=lines.map((ln,i)=>{
    const x=script && lines.length===2?(i===0?-76:4):0;
    const b=g.measureText(ln);
    const y=(i-(lines.length-1)/2)*leading+(b.actualBoundingBoxAscent-b.actualBoundingBoxDescent)/2;
    widest=Math.max(widest,b.width);
    return {ln,x,y,x0:x-b.actualBoundingBoxLeft,x1:x+b.actualBoundingBoxRight,y0:y-b.actualBoundingBoxAscent,y1:y+b.actualBoundingBoxDescent};
  });
  // Include the brush underline and stars in the print-safe bounds.
  const reach=clamp(widest/2+58,200,388);
  const bounds=spans.slice();
  if(!small && s.decor && script){
    bounds.push({x0:-reach-17,x1:reach+38,y0:-leading*.43-44,y1:leading*.31+25});
    const d=(lines.length-1)*leading/2+size*.5, w=285*Math.min(1,widest/520);
    bounds.push({x0:-w,x1:w,y0:d-19,y1:d+36});
  }
  let x0=0,x1=0,y0=0,y1=0;
  for(const b of bounds){
    for(const xx of [b.x0,b.x1])for(const yy of [b.y0,b.y1]){
      const u=xx*Math.cos(angle)-yy*Math.sin(angle),v=xx*Math.sin(angle)+yy*Math.cos(angle);
      x0=Math.min(x0,u);x1=Math.max(x1,u);y0=Math.min(y0,v);y1=Math.max(y1,v);
    }
  }
  const top=small?748:s.decor?84:34, bottom=small?884:s.caption||s.showDate?897:966;
  const scale=Math.min(small?Math.min(style.scale,1.26):style.scale,928/(x1-x0||1),(bottom-top)/(y1-y0||1));
  const x=clamp(500+(small?0:style.x),36-x0*scale,964-x1*scale);
  const y=clamp(small?818:titleY(s.position)+style.y,top-y0*scale,bottom-y1*scale);
  g.translate(x,y);g.rotate(angle);g.scale(scale,scale);
  spans.forEach(({ln,x,y})=>g.fillText(ln,x,y));
  g.shadowColor='transparent';
  if(!small && s.decor && script){
    const x=0, d=(lines.length-1)*leading/2+size*.50;
    g.save();g.translate(x,d);g.scale(Math.min(1,widest/520),.85);
    g.beginPath();
    g.moveTo(-265,25);
    g.bezierCurveTo(-176,-10,92,-31,259,-6);
    g.bezierCurveTo(282,-2,290,8,267,7);
    g.bezierCurveTo(98,-8,-65,-4,-249,36);
    g.bezierCurveTo(-278,49,-287,31,-265,25);
    g.fill();
    g.beginPath();g.moveTo(-140,31);g.quadraticCurveTo(15,3,133,10);g.quadraticCurveTo(15,13,-140,38);g.fill();
    g.restore();
    star(g,reach,-leading*.43,22,32,ink);
    star(g,reach+30,-leading*.43-31,8,13,ink);
    star(g,-reach,leading*.31,17,25,ink);
  }
  g.restore();
  return {x,y,scale};
}
function paintCover(canvas,crop,s) {
  const g=printContext(canvas);
  const instant=s.layout==='instant', framed=s.layout==='frame';
  const [,,ink]=papers[s.paper];
  const border=lookInset(s.layout);
  g.save();g.fillStyle=papers[s.paper][1];g.fillRect(0,0,1000,1000);
  if(s.layout==='film'||s.layout==='post')printBorder(g,s);
  if(instant){
    fillCrop(g,crop,40,40,920,683);
    coverHead(g,s,s.ink,25);
  }else{
    g.save();
    g.translate(border,border);g.scale(1-border/500,1-border/500);
    printView(g,crop,s);
    if(s.caption||s.showDate||s.title) {
      const shade=g.createLinearGradient(0,0,0,1000), dark=luminance(s.ink)<.24;
      shade.addColorStop(0,dark?'#fff3':'#0001');
      shade.addColorStop(.52,'#0000');
      shade.addColorStop(.7,'#0000');
      shade.addColorStop(1,dark?'#fff7':'#0007');
      g.fillStyle=shade;g.fillRect(0,0,1000,1000);
    }
    if(s.lettering?.shade){
      g.save();g.globalAlpha=s.lettering.shade;
      g.fillStyle=luminance(s.ink)<.24?'#fffcf4':'#120f0c';g.fillRect(0,0,1000,1000);
      g.restore();
    }
    coverHead(g,s,s.ink);
  }
  const fg=instant?ink:s.ink;
  const placed=paintTitle(g,s,fg,instant);
  g.fillStyle=fg;
  g.textBaseline='middle';
  if(s.showDate){
    g.textAlign='right';g.font='600 23px Grotesk, sans-serif';
    if('letterSpacing'in g)g.letterSpacing='1.3px';
    g.fillText(dateText(s.date),948,934);
  }
  if(s.caption.trim()){
    g.textAlign=s.showDate?'left':'center';
    if('letterSpacing'in g)g.letterSpacing='1px';
    textFits(g,s.caption,s.showDate?676:892,30,'Pretendard, sans-serif','600');
    g.fillText(s.caption,s.showDate?52:500,934,s.showDate?678:894);
  }
  if (!instant)g.restore();
  texture(g,.092);
  printStickers(g,s.stickers);
  g.restore();
  return placed;
}


function wrap(g,text,width) {
  const lines=[];
  for(const para of text.split('\n')) {
    let line='';
    for (const glyph of graphemes(para)) {
      if (line && g.measureText(line+glyph).width>width) {
        const space=line.lastIndexOf(' ');
        if(space>line.length*.64 && glyph!==' '){
          lines.push(line.slice(0,space).trimEnd());
          line=line.slice(space+1);
        } else {
          lines.push(line.trimEnd());
          line='';
        }
      }
      if (line || glyph!==' ') line+=glyph;
    }
    lines.push(line.trimEnd());
  }
  return lines;
}
function fitLetter(g,s) {
  const hand=s.letterFont==='pen';
  const family=printFamily(hand?'Pen, SerifKR, serif':s.letterFont==='serif'?'SerifKR,serif':'Pretendard,sans-serif');
  const maxSize=hand?56:39, gap=hand?1.13:1.5;
  const input=s.message.trim().replaceAll('\t','  ');
  const condensed=input.replace(/\n{3,}/g,'\n\n');
  for(const [pass,body] of [input,condensed,condensed.replace(/\n/g,' ')].entries()){
    for (let size=maxSize;size>=14;size--) {
      g.font='400 '+size+'px '+family;
      const lines=wrap(g,body,835);
      const height=Math.min(78,558/lines.length);
      if (size*gap<=height && (size>=21 || pass===2))
        return {lines,size,height,pass};
    }
  }
  return {lines:[],size:14,height:16,pass:2};
}
function stampPhoto(g,img,accent) {
  g.save();g.translate(840,142);g.rotate(.113);
  g.shadowColor='#23140822';g.shadowBlur=7;g.shadowOffsetY=4;
  g.fillStyle='#fffdf6';g.fillRect(-78,-93,156,186);
  g.shadowColor='transparent';
  for(let i=0;i<=10;i++)for (const y of [-93,93])ring(g,-75+15*i,y,5,'#fffdf6');
  for(let i=0;i<=12;i++)for (const x of [-78,78])ring(g,x,-90+15*i,5,'#fffdf6');
  g.drawImage(img,-67,-82,134,134);
  g.fillStyle=accent;g.font='700 14px Grotesk,sans-serif';g.textBaseline='middle';g.textAlign='center';g.fillText('AIR MAIL    01',0,72);
  g.restore();
  g.save();g.translate(723,150);g.rotate(-.22);g.globalAlpha=.67;
  ring(g,0,0,58,accent,2.6);ring(g,0,0,45,accent,1.7);
  g.fillStyle=accent;g.font='700 11px Grotesk,sans-serif';
  edgeType(g,'RECORD  LETTER',51,0,2.66);
  edgeType(g,'POST',51,0,1,true);
  g.font='800 italic 28px Brand,serif';g.textAlign='center';g.textBaseline='middle';g.fillText('RL',0,0);
  for(let i=-1;i<=1;i++){
    g.strokeStyle=accent;g.lineWidth=2.6;g.beginPath();g.moveTo(57,i*12);
    g.bezierCurveTo(113,i*12-18,141,i*12+27,190,i*12+1);g.stroke();
  }
  g.restore();
}
function paintLetter(canvas,crop,s) {
  const g=printContext(canvas);
  const [,bg,ink,accent]=papers[s.paper];
  g.save();g.fillStyle=bg;g.fillRect(0,0,1000,1000);
  texture(g,.044,'multiply');
  if(s.stamp) stampPhoto(g,s.stampArt?.length?stampSquare(s.stampArt):crop,accent);
  else{
    g.fillStyle=accent;g.font='600 21px Grotesk,sans-serif';g.textAlign='right';
    g.fillText('SIDE B    /    33 RPM',925,94);
  }
  g.fillStyle=accent;g.font='400 67px Yellowtail,serif';g.textAlign='left';g.fillText('To.',73,171);
  g.fillStyle=ink;
  textFits(g,s.to,473,45,'SerifKR,serif','500');g.fillText(s.to,175,166);
  const {lines,height,size,pass}=fitLetter(g,s);
  g.textBaseline='middle';g.textAlign='left';g.fillStyle=ink;
  const count=Math.floor(558/height+.01);
  for(let i=0;i<count;i++){
    const y=251+height*(i+1);
    line(g,76,y,924,y,ink+'33',1.35);
    if (i<lines.length) g.fillText(lines[i],82,y-height*.42,835);
  }
  g.textBaseline='alphabetic';g.fillStyle=accent;
  g.font='400 52px Yellowtail,serif';
  const sender=textFits(g,s.from,440,37,'SerifKR,serif');
  const nameW=g.measureText(s.from).width;
  g.textAlign='right';
  g.font='400 54px Yellowtail,serif';
  g.fillText('From.',904-nameW,908);
  g.font='500 '+sender+'px '+printFamily('SerifKR,serif');g.fillStyle=ink;
  g.fillText(s.from,923,905);
  g.textAlign='left';g.fillStyle=accent;
  g.font='600 23px Grotesk,sans-serif';
  g.fillText(dateText(s.date),77,907);
  g.restore();
  return {pass, size, count, length:lines.length};
}
let activeImage=null, cachedCrop=null, drawnState=null, artRequest=0;
let artReady=Promise.resolve();
const allImages = new Map();
function picture(s){
  if(s.photo==='collage')return composeCollage(s.collage);
  const src=currentPhoto(s);
  if(s.photo==='custom')return loadPhoto(src);
  if(!allImages.has(s.photo))allImages.set(s.photo,loadPhoto(src).catch(e=>{allImages.delete(s.photo);throw e}));
  return allImages.get(s.photo);
}
function samePhoto(s,last){
  return !!last && s.photo===last.photo && s.customPhoto===last.customPhoto && (s.photo!=='collage'||s.collage===last.collage);
}
function repaint(force=false) {
  const s=state(), token=++artRequest, last=force?null:drawnState;
  const changed=(...keys)=>!last || keys.some(k=>last[k]!==s[k]);
  const paint=img=>{
    if(token!==artRequest)return;
    const redraw=!samePhoto(s,last)||changed('crop');
    if(redraw) {
      activeImage=img;
      cachedCrop??=canvasOf(1400);
      cropImage(cachedCrop,img,s.crop);
      tintDesk(cachedCrop);
    }
    if(redraw||changed('title','caption','ink','font','layout','position','lettering','decor','showDate','date','paper','stickers'))
      paintCover($('cover'),cachedCrop,s);
    if(redraw||changed('message','to','from','stamp','stampArt','letterFont','date','paper')) {
      const summary=paintLetter($('letter'),cachedCrop,s);
      const hint=$('longLetter');
      hint.hidden=!summary.pass && summary.size>=25;
      hint.textContent=summary.pass?uiString('인쇄할 때 줄바꿈을 줄여서 본문을 모두 담았어요. 원문은 음악 엽서에서 읽을 수 있어요.'):uiString('글이 길어 인쇄 글씨가 작아졌어요. 음악 엽서에서는 원문을 크게 읽을 수 있어요.');
    }
    if(changed('disc','press')||(redraw&&s.press?.[1]===1)){
      drawVinyl($('disc'),$('shine'),s,cachedCrop);
      const sample=$('pressSample').getContext('2d');
      sample.clearRect(0,0,80,80);sample.drawImage($('disc'),0,0,80,80);sample.drawImage($('shine'),0,0,80,80);
    }
    if(changed('weather'))weatherCover(s);
    drawnState=s;
    $('lookSample').getContext('2d').drawImage($('cover'),0,0,96,96);
    miniature();
  };
  if (activeImage&&samePhoto(s,last)) {
    paint(activeImage);artReady=Promise.resolve();
  } else {
    artReady=picture(s).then(paint);
    artReady.catch(onError);
  }
  return artReady;
}
async function rendered(){
  await ensurePrintFonts(state());
  while(drawnState!==state()){
    const current=artReady;
    await current;
    if(current===artReady&&drawnState!==state())await repaint(true);
  }
}


// Used in the studio and in the self-contained recipient document.
function discGesture(button,face,audio,play,refresh) {
  let drag=null,ignoreUntil=0;
  const tau=Math.PI*2;
  const position=t=>Math.max(0,Math.min(audio.duration-.001,t));
  const indicator=document.createElement('span');
  indicator.style.cssText='position:absolute;z-index:2;top:50%;right:8%;transform:translateY(-50%);padding:6px 10px;color:#fff;background:#12110fed;border-radius:22px;font:600 13px/1.3 Arial,sans-serif;box-shadow:0 2px 8px #0002;pointer-events:none';
  indicator.hidden=true;
  button.append(indicator);
  button.style.touchAction='none';
  button.addEventListener('pointerdown',event=>{
    if(!event.isPrimary||event.button!==0||!Number.isFinite(audio.duration)||audio.duration<=0)return;
    const r=button.getBoundingClientRect();
    const x=r.left+r.width/2,y=r.top+r.height/2;
    const a=Math.atan2(event.clientY-y,event.clientX-x);
    drag={x,y,a,id:event.pointerId,sx:event.clientX,sy:event.clientY,moved:false};
    button.setPointerCapture(event.pointerId);
  });
  button.addEventListener('pointermove',event=>{
    if(!drag||event.pointerId!==drag.id)return;
    const {x,y,sx,sy}=drag;
    if(!drag.moved){
      if(Math.hypot(event.clientX-sx,event.clientY-sy)<7)return;
      drag.moved=true;drag.resume=!audio.paused;drag.total=0;
      drag.base=audio.currentTime;
      button.style.transform=getComputedStyle(button).transform;
      button.style.cursor='grabbing';
      audio.pause();
      drag.rot=face.getAnimations?.().find(a=>a.animationName==='spin'||a.animationName==='turn');
      drag.frame=Number(drag.rot?.currentTime)||0;
      indicator.hidden=false;
    }
    const angle=Math.atan2(event.clientY-y,event.clientX-x);
    let delta=angle-drag.a;
    if(delta>Math.PI)delta-=tau;
    if(delta< -Math.PI)delta+=tau;
    drag.a=angle;
    const rate=Math.min(30,audio.duration)/tau;
    const at=position(drag.base+(drag.total+delta)*rate);
    drag.total=(at-drag.base)/rate;
    audio.currentTime=at;
    if(drag.rot)drag.rot.currentTime=((drag.frame+drag.total/tau*5600)%5600+5600)%5600;
    indicator.textContent=Math.floor(at/60)+':'+String(Math.floor(at%60)).padStart(2,'0');
    refresh();
  });
  function release(event){
    if(!drag||event.pointerId!==drag.id)return;
    const {moved,resume}=drag;drag=null;
    if(!moved)return;
    button.style.transform='';button.style.cursor='';
    indicator.hidden=true;ignoreUntil=performance.now()+320;
    if(resume&&!document.hidden)play();
  }
  for(const type of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(type,release);
  button.addEventListener('click',event=>{
    if(event.detail>0&&performance.now()<ignoreUntil){
      event.preventDefault();event.stopImmediatePropagation();ignoreUntil=0;
    }
  },true);
  button.addEventListener('keydown',event=>{
    if(!['ArrowLeft','ArrowRight'].includes(event.key)||!Number.isFinite(audio.duration))return;
    event.preventDefault();audio.currentTime=position(audio.currentTime+(event.key==='ArrowLeft'?-5:5));refresh();
  });
}


const player=$('player');
let loadedTape=null,loadedTone=null;
let loadedSong='', loadedCustom=null, loadedCut=null, songInfo=null, playFrame=0, lastPaint=0, playTicket=0;
function drawWave(){
  if(!songInfo)return;
  const c=$('waveform'), g=c.getContext('2d'),time=player.currentTime||0, duration=trackDuration();
  const rect=c.getBoundingClientRect(), dpr=Math.min(3,window.devicePixelRatio||1);
  const w=Math.round(rect.width*dpr), h=Math.round(rect.height*dpr);
  if(w<=0||h<=0)return;
  if(c.width!==w||c.height!==h){c.width=w;c.height=h}
  g.clearRect(0,0,w,h);
  const peaks=songInfo.peaks, count=Math.max(12,Math.floor(rect.width/4.25)), step=w/count, bw=step*.55;
  for(let i=0;i<count;i++){
    const index=Math.floor(i*peaks.length/count);
    const amp=(peaks[index]||4)*.01;
    const bh=Math.max(2*dpr,amp*(h-dpr*2));
    const x=(i+.5)*step;
    g.beginPath();
    g.lineWidth=bw;g.lineCap='round';
    g.strokeStyle=x/w<=time/duration?'#f44f2f':'#aaa8a0';
    g.moveTo(x,h/2-Math.max(.1,(bh-bw)*.5));g.lineTo(x,h/2+Math.max(.1,(bh-bw)*.5));g.stroke();
  }
}
function trackDuration(){
  return Number.isFinite(player.duration)&&player.duration>0?player.duration:songInfo?.duration||1;
}
function syncTime(){
  const now=player.currentTime||0,dur=trackDuration();
  $('elapsed').textContent=clock(now);
  $('duration').textContent=clock(Math.round(dur));
  $('seek').max=String(dur);
  $('seek').value=String(now);
  $('seek').setAttribute('aria-valuetext',clock(now)+' / '+clock(dur));
  roomSync?.(now,dur);
  if(loadedTape)syncTape(loadedTape,now);
  drawWave();
}
function playerTick(stamp){
  if(player.paused)return;
  if(stamp-lastPaint>50){syncTime();lastPaint=stamp}
  playFrame=requestAnimationFrame(playerTick);
}
function reflectPlayback(){
  const live=!player.paused&&!player.ended;
  $('deck').classList.toggle('playing',live);
  const label=live?uiString('일시 정지'):uiString('재생');
  $('play').innerHTML=icon(live?'pause':'play');
  $('play').setAttribute('aria-label',label);$('play').title=label+' (Space)';
  $('miniPlay').innerHTML=icon(live?'pause':'play');$('miniPlay').setAttribute('aria-label',label);
  $('vinyl').setAttribute('aria-label',uiString('레코드 ')+label);
  for(const row of $$('.track-row')){
    const match=row.dataset.song===state().song;
    row.classList.toggle('selected',match);
    row.setAttribute('aria-pressed',String(match));
    row.querySelector('i').innerHTML=icon(live&&match?'pause':'play');
  }
  cancelAnimationFrame(playFrame);
  if(live)playFrame=requestAnimationFrame(playerTick);
  syncTime();
}
function loadTrack(){
  const s=state();
  if(loadedSong===s.song && loadedCut===selectedCut(s) && (s.song!=='custom'||loadedCustom===s.customSound)&&loadedTape===s.tape&&loadedTone===(s.tone||null))return false;
  const keepPosition=loadedSong===s.song&&loadedCut===selectedCut(s)&&loadedTape===s.tape&&loadedTone!==s.tone&&
    (s.song!=='custom'||loadedCustom===s.customSound)?player.currentTime:0;
  playTicket++;
  player.pause();
  loadedSong=s.song;
  loadedTape=s.tape||null;loadedTone=s.tone||null;
  loadedCustom=s.song==='custom'?s.customSound:null;
  loadedCut=selectedCut(s);
  songInfo=currentSong(s);
  syncTrackDisplay();
  player.src=songInfo.url;
  if(keepPosition>0)player.currentTime=Math.min(keepPosition,songInfo.duration);
  reflectPlayback();
  return true;
}
function syncTrackDisplay(){
  $('trackName').querySelector('span').textContent=songInfo.name;
  $('genre').textContent=translateKnown(songInfo.genre);
  $('trimStatus').textContent=loadedCut?preciseTime(loadedCut.start)+' – '+preciseTime(loadedCut.end):uiString('전체 곡');
  $('trimSong').textContent=songInfo.name;
  $('trimStrip').classList.toggle('has-clip',!!loadedCut);
  $('clearTrim').hidden=!loadedCut;
  tapeStrip();toneEntry();
  if(loadedTape)syncTape(loadedTape,player.currentTime||0);
}
async function startPlay() {
  const ticket=++playTicket;
  const message=uiString('음악을 재생하지 못했어요. 이 파일을 Chrome이나 Edge에서 열어 보세요.');
  const handle=setTimeout(()=>{
    if(ticket===playTicket&&!player.paused&&player.readyState<2){
      player.pause();toast(message,5200);
    }
  },5500);
  try {
    if(player.ended)player.currentTime=0;
    await player.play();
  } catch(e) {
    if(e.name!=='AbortError'&&ticket===playTicket)toast(message,5200);
  }finally{clearTimeout(handle)}
}
function togglePlay(){
  if (player.paused) startPlay(); else player.pause();
}
function chooseSong(song,play=true) {
  if(song===state().song){if(play)togglePlay();return}
  change({song});
  if(play)startPlay();
}
function navigateTrack(step){
  if(loadedTape){
    const i=tapeAt(loadedTape,player.currentTime),n=(i+step+loadedTape.parts.length)%loadedTape.parts.length;
    if(player.readyState){player.currentTime=tapeMark(loadedTape,n)+(n?loadedTape.fade/2:0);syncTime()}
    return;
  }
  const keys=visibleSongs().map(t=>t.song);
  if(!keys.length)keys.push(...musicList.map(t=>t.song));
  if(state().customSound)keys.push('custom');
  const i=keys.indexOf(state().song);
  chooseSong(keys[i<0?(step>0?0:keys.length-1):(i+step+keys.length)%keys.length],!player.paused);
}
function trackRow(key,name,genre,duration,img) {
  const btn=document.createElement('button');
  btn.className='track-row'; btn.dataset.song=key;
  btn.innerHTML='<span class="track-image">'+(img?'<img alt="">':'')+'<i></i></span><span class="track-meta"><strong>'+esc(name)+'</strong><small>'+esc(genre)+'</small></span><time>'+clock(Math.round(duration))+'</time>';
  if(img)btn.querySelector('img').src=img;
  return btn;
}
const genreTags=translatedCatalog(()=>({
  tide:uiString('시티팝'),
  petals:uiString('보사노바'),
  picnic:uiString('어쿠스틱 기타 포크'),
  window:uiString('카페 재즈'),
  headlights:uiString('드림팝'),
  snow:uiString('피아노 첼로'),
  moonjar:uiString('퓨전 국악 전통'),
  porch:uiString('핑거스타일 통기타'),
  lamp:uiString('로파이 힙합'),
  hush:uiString('펠트 피아노'),
  sail:uiString('칼림바'),
  cloud:uiString('앰비언트 명상'),
  rose:uiString('왈츠'),
  velvet:uiString('네오 소울'),
  blush:uiString('챔버 팝'),
  ferry:uiString('볼레로'),
  satin:uiString('슬로우 재즈'),
  vow:uiString('스트링 현악'),
  confetti:uiString('디스코 펑크'),
  lime:uiString('트로피컬 하우스'),
  kites:uiString('인디 록 락'),
  sundae:uiString('스윙 재즈'),
  rocket:uiString('칩튠 게임'),
  citrus:uiString('우쿨렐레 팝'),
  subway:uiString('신스웨이브 레트로'),
  autumn:uiString('첼로 독주'),
  tokyo:uiString('포스트 록 락'),
  ginger:uiString('오르골 뮤직박스'),
  dawn:uiString('영화 음악 OST'),
  orbit:uiString('다운템포')
}));
const songSearchKey=text=>text.toLowerCase().replace(/[\s-]+/g,'');
let musicFilter=-1;
function moodLabels(){return [uiString('휴식'),uiString('설렘'),uiString('신나는'),uiString('그리움')]}
function visibleSongs(){
  const term=songSearchKey($('musicQuery').value),labels=moodLabels();
  return musicList.filter(t=>(musicFilter===-1||t.mood===musicFilter)&&
    (!term||[t.track,t.genre,labels[t.mood],t.name,genreTags[t.song]].some(field=>field&&songSearchKey(field).includes(term))));
}
function filterTracks(){
  const songs=visibleSongs();
  const ids=new Set(songs.map(t=>t.song));
  for(const el of $$('#tracks .track-row'))el.hidden=!ids.has(el.dataset.song);
  for(const b of $$('[data-mood-key]'))b.setAttribute('aria-pressed',String(+b.dataset.moodKey===musicFilter));
  $('songCount').textContent=(ids.size===musicList.length?'':ids.size+' / ')+musicList.length+(uiLang==='en'?' ':'')+uiString('곡');
  $('noMusic').hidden=!!ids.size;
}
function renderTracks() {
  $('musicMoods').innerHTML=[uiString('전체'),...moodLabels()].map((x,i)=>'<button data-mood-key="'+(i-1)+'">'+x+'</button>').join('');
  for(const b of $$('[data-mood-key]'))b.onclick=()=>{musicFilter=+b.dataset.moodKey;filterTracks()};
  $('musicQuery').oninput=filterTracks;
  $('tracks').replaceChildren(...musicList.map(t=>{
    const b=trackRow(t.song,t.track,t.genre,media.waves[t.song].duration,(media.thumbs||media.photos)[t.photo]);
    b.dataset.vibe=t.mood;
    return b;
  }));
  filterTracks();renderCustom();
}
let playedCustom;
function renderCustom(){
  const sound=state().customSound, area=$('customTrack');
  if(playedCustom===sound)return;
  playedCustom=sound;
  area.hidden=!sound;
  area.replaceChildren(...(sound?[trackRow('custom',sound.name,translateKnown(sound.genre),sound.duration)]:[]));
  reflectPlayback();
}
function volumeIcon(){
  const isMuted=player.muted||player.volume===0;
  $('mute').innerHTML=icon(isMuted?'muted':'volume');
  $('mute').title=isMuted?uiString('음소거 해제'):uiString('음소거');
  $('mute').setAttribute('aria-label',$('mute').title);
  $('volume').value=String(player.volume);
}
function setMute(){
  if(!player.volume)player.volume=.75;
  player.muted=!player.muted;
  volumeIcon();
}
function initAudio(){
  player.volume=.75;
  if(media.thumbs)player.preload='metadata';
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){
      player.pause();
      if($('micBtn')?.dataset.action==='stop')$('micBtn').click();
      $('voicePreview')?.pause();
    }
  });
  discGesture($('vinyl'),$('disc'),player,startPlay,syncTime);
  for(const ev of ['play','pause','ended','loadedmetadata'])player.addEventListener(ev,reflectPlayback);
  for(const ev of ['seeked','durationchange','timeupdate'])player.addEventListener(ev,syncTime);
  $('seek').addEventListener('input',ev=>{
    if(!player.readyState)return;
    player.currentTime=Number(ev.target.value);syncTime();
  });
  $('volume').addEventListener('input',ev=>{
    player.volume=Number(ev.target.value);player.muted=player.volume===0;volumeIcon();
  });
  player.addEventListener('volumechange',volumeIcon);
  new ResizeObserver(drawWave).observe($('waveform'));
  if(!window.OfflineAudioContext&&!window.webkitOfflineAudioContext){
    for(const b of $$('#panel-music .duo button'))b.disabled=true;
    $('trimStrip').hidden=true;
    document.querySelector('#panel-music .duo + .note').textContent=uiString('이 브라우저에서는 내 음악과 녹음을 처리할 수 없어요. Chrome이나 Edge로 열어 주세요.');
  }
  renderTracks();loadTrack();
}


let db=null, recordId=null, draftTimer=0, revision=0, dirty=false, metadata=[], savingRecord=false;
const noSave=()=>uiString('이 브라우저에서는 저장이 제한돼요. 닫기 전에 엽서를 내보내세요.');
function storeRequest(store, method, ...args) {
  return new Promise((resolve,reject)=>{
    if(!db){reject(fail(noSave()));return}
    const tx=db.transaction(store,['get','getAll','count'].includes(method)?'readonly':'readwrite');
    const req=tx.objectStore(store)[method](...args);
    tx.oncomplete=()=>resolve(req.result);
    tx.onabort=()=>reject(fail(uiString('보관함에 저장하지 못했어요. 기기의 여유 공간을 확인하거나 엽서를 내보내세요.')));
  });
}
function updateCount(){
  const count=metadata.filter(row=>!row.trashAt).length;
  $('recordCount').hidden=!count;
  $('recordCount').textContent=count;
}
function saveStatus(message,ok=false){
  const saving=message===uiString('저장 중…');
  $('autosave').dataset.mode=ok?'saved':saving?'saving':'error';
  $('autosave').innerHTML=icon(ok?'device':saving?'clock':'help')+'<span>'+esc(message)+'</span>';
  $('autosave').title=message;
}
async function openStorage(){
  try{
    db=await new Promise((resolve,reject)=>{
      const request=indexedDB.open('recordletter.studio.1',1);
      request.onupgradeneeded=()=>{
        for(const name of ['draft','covers','albums'])request.result.createObjectStore(name);
      };
      request.onsuccess=()=>resolve(request.result);
      request.onerror=request.onblocked=reject;
    });
    db.onversionchange=()=>{db.close();db=null;saveStatus(uiString('자동 저장 꺼짐'))};
    const [draft,items]=await Promise.all([storeRequest('draft','get','active'),storeRequest('covers','getAll')]);
    metadata=items;updateCount();
    document.addEventListener('visibilitychange',()=>{if(document.hidden&&draftTimer)flushDraft()});
    window.addEventListener('pagehide',()=>{if(draftTimer)flushDraft()});
    if(draft?.data){
      recordId=items.some(m=>m.id===draft.id&&!m.trashAt)?draft.id:null;
      dirty=draft.dirty;
      saveStatus(uiString('이 기기에 자동 저장됨'),true);
      return {...defaults(),...draft.data};
    }
    saveStatus(uiString('이 기기에 자동 저장'),true);
  }catch{
    db=null;saveStatus(uiString('자동 저장 꺼짐'));
  }
  return null;
}
async function flushDraft(){
  clearTimeout(draftTimer);draftTimer=0;
  const capture=revision;
  if(!db){saveStatus(uiString('자동 저장 꺼짐'));return}
  try{
    await storeRequest('draft','put',{data:state(),id:recordId,dirty},'active');
    if(revision===capture)saveStatus(uiString('이 기기에 자동 저장됨'),true);
    return revision===capture;
  }catch{saveStatus(uiString('저장 실패 · 내보내기 권장'))}
}
function queueDraft(){
  revision++;dirty=true;
  clearTimeout(draftTimer);
  if(!db)return;
  saveStatus(uiString('저장 중…'));
  draftTimer=setTimeout(flushDraft,360);
}
async function saveRecord(copy=false){
  if(!db){toast(noSave(),4800);return}
  if(savingRecord)return;
  savingRecord=true;
  try{
    await rendered();
    const data=state(),savedRevision=revision;
    const id=copy||!recordId?randomId():recordId;
    const thumb=canvasOf(320);
    thumb.getContext('2d').drawImage($('cover'),0,0,320,320);
    const item={id,to:data.to,from:data.from,title:data.title||uiString('제목 없는 레코드'),track:currentSong(data).name,thumb:thumb.toDataURL('image/jpeg',.85),updated:Date.now()};
    await new Promise((resolve,reject)=>{
      const tx=db.transaction(['covers','albums'],'readwrite');
      const covers=tx.objectStore('covers');
      const existing=covers.get(id);
      existing.onsuccess=()=>{
        const current=existing.result;
        if(current?.trashAt){tx.abort();return}
        item.favorite=!!current?.favorite;
        covers.put(item,id);
        tx.objectStore('albums').put(data,id);
      };
      tx.oncomplete=resolve;tx.onabort=()=>reject(fail(uiString('저장 공간이 부족하거나 쓰기가 차단됐어요. 내보내기로 파일을 보관해 주세요.')));
    });
    metadata=[item,...metadata.filter(m=>m.id!==id)];
    updateCount();recordId=id;
    if(revision===savedRevision)dirty=false;
    await flushDraft();
    toast(copy?uiString('새 레코드로 복사했어요.'):uiString('내 레코드에 저장했어요.'));
  }finally{savingRecord=false}
}
async function loadRecord(id){
  const data=id?await storeRequest('albums','get',id):defaults();
  if(!data)throw fail(uiString('이 레코드를 찾지 못했어요.'));
  player.pause();player.currentTime=0;
  recordId=id;model.reset({...defaults(),...data});revision++;dirty=false;
  closeDialog();switchTab('cover');refresh();await flushDraft();
  window.scrollTo({top:0,behavior:'instant'});
}
function askLoad(id) {
  if(!dirty)return loadRecord(id);
  showDialog(uiString('지금 작업을 남겨 둘까요?'), uiString('<p class="copy">다른 레코드를 열면 자동 저장된 작업이 바뀌어요. 지금 작업을 보관함에 먼저 저장할 수 있어요.</p><div class="button-row"><button class="light" data-action="skip">저장 없이 열기</button><button class="primary" data-action="save">저장하고 열기</button></div>'),
    'compact',async action=>{if(action==='save')await saveRecord();await loadRecord(id)});
}


// Backups are data only. Exports never contain a previous, unselected personal photo or song.
function projectData(s) {
  const data={...s,tone:toneRecipe(s.tone)};
  data.tape=s.song==='mix'?tapeRecipe(s.tape):null;
  // Keep the original media in the local edit session. A portable copy of a
  // personal sound contains only the chosen interval, even after re-import.
  const part=selectedCut(s);
  data.segment=null;
  if(part){
    const {song,start,end,fade}=part;
    if(song==='custom')data.customSound=part.audio;
    else data.segment={song,start,end,fade};
  }
  if(data.photo!=='custom')data.customPhoto=null;
  if(data.photo!=='collage')data.collage=null;
  if(!data.stamp)data.stampArt=[];
  if(data.song!=='custom')data.customSound=null;
  if(data.customSound){
    const {name,genre,url}=data.customSound;
    data.customSound={name,genre,url};
  }
  return {format:'record-letter',version:1,savedAt:new Date().toISOString(),data};
}
function saveProject(){
  const s=state();
  const file=new Blob([JSON.stringify(projectData(s))],{type:'application/json'});
  download(file,filename(s.title)+'.recordletter.json');
}
function dataBytes(url){
  const data=atob(url.slice(url.indexOf(',')+1));
  const raw=new Uint8Array(data.length);
  for(let i=0;i<data.length;i++)raw[i]=data.charCodeAt(i);
  return raw;
}
function parseProject(input) {
  const invalid=()=>{throw fail(uiString('작업 파일의 형식이 올바르지 않아요. 레코드레터에서 저장한 JSON 파일을 열어 주세요.'))};
  if(input?.format!=='record-letter'||input?.version!==1||!input?.data)invalid();
  const p=input.data, s=defaults();
  if(p.cinema!=null){
    if(typeof p.cinema!=='boolean')invalid();
    s.cinema=p.cinema;
  }
  if(p.coda!=null){
    const url=p.coda.url;
    if(typeof url!=='string'||url.length>961000||!/^data:audio\/wav;base64,[a-zA-Z0-9+/]+={0,2}$/.test(url))invalid();
    try{s.coda=readCoda(url)}catch{invalid()}
  }
  if(p.tone!=null){
    if(!validTone(p.tone))invalid();
    s.tone={kind:p.tone[0],amount:p.tone[1]};
  }
  if(p.reel!=null){
    if(!validFilm(p.reel,true))invalid();
    s.reel=copyFilm(p.reel);
  }
  if(p.weather!=null){
    if(!weatherOK(p.weather))invalid();
    s.weather=p.weather.slice();
  }
  if(p.press!=null){
    if(!Array.isArray(p.press)||p.press.length!==3)invalid();
    const [fx,label,word]=p.press;
    if(![0,1,2,3,4].includes(fx)||![0,1,2].includes(label)||typeof word!=='string'||word.length>10||label!==2&&word)invalid();
    s.press=p.press.slice();
  }
  if(p.stampArt!==undefined){
    if(!validStamp(p.stampArt))invalid();
    s.stampArt=p.stampArt.map(row=>row.slice());
  }
  if(p.stickers!==undefined){
    if(!Array.isArray(p.stickers)||p.stickers.length>8)invalid();
    s.stickers=p.stickers.map(st=>{
      if(!Array.isArray(st)||st.length!==5||!st.every(Number.isInteger))invalid();
      const [id,x,y,size,angle]=st;
      if(id<0||id>=stickerNames.length||size<105||size>425||x<0||x>1000||y<0||y>1000||Math.abs(angle)>180)invalid();
      return st.slice();
    });
  }
  const choices={
    photo:[...themes.map(t=>t.photo),'custom','collage'],song:[...musicList.map(t=>t.song),'custom','mix'],
    font:fonts.map(t=>t[0]),disc:vinyls.map((_,i)=>i),paper:papers.map((_,i)=>i),
    layout:coverLooks().map(l=>l[0]),position:['top','middle','bottom'],letterFont:['pen','sans','serif'],
    stamp:[true,false],decor:[true,false],showDate:[true,false]
  };
  for(const [key,valid] of Object.entries(choices)){
    if(!valid.includes(p[key]))invalid();
    s[key]=p[key];
  }
  if(typeof p.ink!=='string'||!/^#[0-9a-fA-F]{6}$/.test(p.ink))invalid();
  s.ink=p.ink.toLowerCase();
  if(p.lettering!==undefined){
    for(const [key,min,max] of [['x',-500,500],['y',-800,800],['scale',.45,1.6],['tilt',-25,25],['shade',0,.85]]){
      const value=p.lettering?.[key];
      if(!Number.isFinite(value)||value<min||value>max)invalid();
      s.lettering[key]=value;
    }
  }
  for(const [key,n] of Object.entries({to:20,from:20,message:360,title:36,caption:48})){
    if(typeof p[key]!=='string'||p[key].length>n)invalid();
    s[key]=p[key];
  }
  if(p.envelope!=null){
    const {color,seal,note}=p.envelope;
    if(![color,seal].every(v=>Number.isInteger(v)&&v>=0&&v<4)||typeof note!=='string'||note.length>42)invalid();
    s.envelope={color,seal,note};
  }
  if(p.cues!=null){
    if(!validCues(p.cues,s.message))invalid();
    s.cues=p.cues.slice();
  }
  if(typeof p.date!=='string'||!/^[1-9]\d{3}-\d\d-\d\d$/.test(p.date))invalid();
  const d=new Date(p.date+'T12:00:00');
  if(localDay(d)!==p.date)invalid();
  s.date=p.date;
  const crop=p.crop||{};
  for(const [key,a,b] of [['zoom',1,4],['x',-1,1],['y',-1,1]]){
    if(!Number.isFinite(crop[key])||crop[key]<a||crop[key]>b)invalid();
    s.crop[key]=crop[key];
  }
  if(![0,1,2,3].includes(crop.turn)||!filters.some(t=>t[0]===crop.effect))invalid();
  s.crop.turn=crop.turn;s.crop.effect=crop.effect;
  if(s.photo==='collage'){
    if(!validCollage(p.collage,true))invalid();
    const {layout,gap,mat,cells}=p.collage;
    s.collage={layout,gap,mat,cells:cells.map(row=>row.slice())};
  }
  if(s.photo==='custom'){
    if(typeof p.customPhoto!=='string'||p.customPhoto.length>16e6||
        !/^data:image\/jpeg;base64,\/9j\/[a-zA-Z0-9+/]+={0,2}$/.test(p.customPhoto))invalid();
    s.customPhoto=p.customPhoto;
  }
  if(s.song==='custom'){
    const {name,url,genre}=p.customSound||{};
    if(typeof name!=='string'||name.length>512||graphemes(name).length>70||
       typeof url!=='string'||url.length>26e6||!/^data:audio\/[a-zA-Z0-9.+-]+;base64,[a-zA-Z0-9+/]+={0,2}$/.test(url))invalid();
    s.customSound={name,url,genre:translateKnown(genre)===uiString('음성 편지')?uiString('음성 편지'):uiString('내 음악')};
  }
  if(s.song==='mix'){
    if(!validTape(p.tape)||p.segment!=null)invalid();
    s.tape=tapeRecipe(p.tape);
  }
  if(p.segment!=null){
    const {song,start,end,fade}=p.segment;
    if(s.song==='custom'||song!==s.song||![start,end,fade].every(Number.isFinite)||
       start<0||end-start<.45||end-start>90.001||end>media.waves[s.song].duration+.25||fade<0||fade>3)invalid();
    s.segment={song,start,end,fade};
  }
  return s;
}
async function prepareSegment(s){
  if(s.tape)s.tape.audio=await pressTape(s.tape);
  if(s.segment){
    const track=sourceSong(s), decoded=await readTrack(track);
    s.segment.audio=await makeCut(track,decoded,s.segment);
  }
  if(s.tone&&s.song!=='custom')s.tone=await bakeTone(rawSong(s),s.tone.kind,s.tone.amount);
  return s;
}
async function openProject(file) {
  if(file.size>56*1024*1024)throw fail(uiString('56MB 이하의 작업 파일을 열어 주세요.'));
  let s;
  try{
    s=parseProject(JSON.parse(await file.text()));
    await prepareSegment(s);
    if(s.collage)await collageImages(s.collage);
    if(s.reel)for(const [src] of s.reel.frames)await loadCell(src);
    if(s.customPhoto){
      const img=await loadPhoto(s.customPhoto);
      if(img.width*img.height>5.1e6||Math.max(img.width,img.height)>3000)throw fail(uiString('백업 사진의 크기를 확인해 주세요.'));
    }
    if(s.customSound){
      const track=await decodeAudio(dataBytes(s.customSound.url).buffer);
      if(!track.duration||track.duration>600.1)throw fail(uiString('작업 파일에 들어 있는 음악의 길이를 확인해 주세요.'));
      s.customSound={...s.customSound,duration:track.duration,peaks:samplePeaks(track)};
      if(s.tone)s.tone=await bakeTone(s.customSound,s.tone.kind,s.tone.amount);
    }
  }catch(error){throw error.userMessage?error:fail(uiString('작업 파일을 읽을 수 없어요. 레코드레터 작업 파일인지 확인해 주세요.'))}
  const enter=()=>{
    player.pause();player.currentTime=0;
    closeDialog();recordId=null;model.reset(s);switchTab('cover');edited();
    window.scrollTo({top:0,behavior:'instant'});
    toast(uiString('작업 파일을 열었어요. 저장하면 새 레코드가 됩니다.'));
  };
  if(dirty){
    const save=db?uiString('<button class="primary" data-action="store">저장하고 열기</button>'):'';
    showDialog(uiString('작업 파일을 열까요?'), '<p class="copy">‘'+esc(s.title||uiString('제목 없는 레코드'))+uiString('’을 열면 현재 임시 작업이 바뀌어요. 보관함에 저장한 레코드는 그대로 남습니다.</p><div class="button-row"><button class="light" data-action="skip">저장 없이 열기</button>')+save+'</div>', 'compact', async action=>{
      if(action==='store')await saveRecord();
      enter();
    });
  }else enter();
}
function projectTools(){
  return '<details class="project-tools"><summary>'+icon('layers')+uiString('작업 파일로 보관하거나 옮기기<span class="end">')+icon('chevronDown')+'</span></summary>'+
    uiString('<p class="note">지금 편집 중인 레코드 한 장을 JSON으로 저장해요. 선택한 사진 원본 영역과 음성, 편지가 들어 있으니 개인적으로 보관하세요.</p>')+
    '<div class="duo"><button class="light" data-do="project-save">'+icon('download')+uiString('작업 파일 저장</button><button class="light" data-do="project-open">')+icon('upload')+uiString('작업 파일 열기</button></div></details>');
}


function initFiles(){
  const picking=(id,fn)=>$(id).addEventListener('change',async event=>{
    const field=event.target,file=field.files?.[0];
    field.value='';
    if(!file)return;
    try{await fn(file)}catch(e){onError(e)}
  });
  picking('uploadPhoto',file=>uploadPhoto(file));
  picking('cameraPhoto',file=>uploadPhoto(file));
  picking('uploadMusic',file=>uploadAudio(file));
  picking('projectFile',file=>openProject(file));
  let drag=0;
  window.addEventListener('dragenter',e=>{
    if(!e.dataTransfer?.types.includes('Files')||modal.open)return;
    drag++;$('drop').hidden=false;
  });
  window.addEventListener('dragleave',()=>{drag=Math.max(0,drag-1);if(!drag)$('drop').hidden=true});
  window.addEventListener('dragover',e=>{if(e.dataTransfer?.types.includes('Files'))e.preventDefault()});
  window.addEventListener('drop',e=>{
    e.preventDefault();drag=0;$('drop').hidden=true;
    const f=e.dataTransfer?.files[0];
    if(!f||modal.open)return;
    if(f.type.startsWith('image/')) uploadPhoto(f).catch(onError);
    else if(f.type.startsWith('audio/'))uploadAudio(f).catch(onError);
    else toast(uiString('이미지 또는 오디오 파일을 놓아 주세요.'));
  });
  document.addEventListener('paste',e=>{
    if(modal.open||e.target.matches('input,textarea'))return;
    const f=Array.from(e.clipboardData?.files||[]).find(f=>f.type.startsWith('image/'));
    if(f){e.preventDefault();uploadPhoto(f).catch(onError)}
  });
}


let photoTicket=0;
async function normalizedPhoto(file,limit=3000) {
  if(file.size>30*1024*1024)throw fail(uiString('30MB 이하의 사진을 골라 주세요.'));
  if(!/^image\/(png|jpeg|webp|gif|avif|bmp)$/i.test(file.type))throw fail(uiString('JPG, PNG, WebP, GIF, AVIF, BMP 사진을 사용할 수 있어요.'));
  const url=URL.createObjectURL(file);
  try{
    const src=await loadPhoto(url);
    if(src.width*src.height>72e6)throw fail(uiString('사진 해상도가 너무 커요. 7,200만 화소 이하의 사진을 골라 주세요.'));
    const ratio=Math.min(1,limit/Math.max(src.width,src.height),Math.sqrt(5e6/(src.width*src.height)));
    const c=canvasOf(Math.max(1,Math.round(ratio*src.width)),Math.max(1,Math.round(ratio*src.height)));
    const g=c.getContext('2d');g.imageSmoothingQuality='high';
    g.fillStyle='#faf6ec';g.fillRect(0,0,c.width,c.height);
    g.drawImage(src,0,0,c.width,c.height);
    // Store only pixels, removing EXIF location and source filenames.
    return await readData(await blobCanvas(c,'image/jpeg',limit<2000?.87:.94));
  }finally{URL.revokeObjectURL(url)}
}
async function uploadPhoto(file){
  const ticket=++photoTicket;
  const picked=await normalizedPhoto(file);
  if(ticket!==photoTicket||modal.open)return;
  await adjust(picked);
}
async function adjust(picked=null){
  const s=state(), img=picked?await loadPhoto(picked):await picture(s);
  let crop=picked?defaultCrop():{...s.crop};
  const names=filters.map(([id,name])=>'<button data-action="effect" data-filter="'+id+'">'+name+'</button>').join('');
  const body=uiString('<div class="adjust-body"><div class="seg adjust-mode"><button data-action="photoView" aria-pressed="false">사진만</button><button data-action="coverView" aria-pressed="true">커버로 보기</button></div><div class="image-port"><canvas width="720" height="720" id="adjustCanvas" tabindex="0" role="application" aria-label="사진 위치를 방향키나 드래그로 조절하세요"></canvas><div class="thirds"></div></div>')+
    uiString('<p class="note center">사진을 드래그해 보이는 위치를 맞추세요.</p>')+
    uiString('<div class="zoom-line"><button class="plain circle" data-action="turn" aria-label="오른쪽으로 90도 회전" title="오른쪽으로 90도 회전">')+icon('rotate')+uiString('</button><input type="range" id="zoom" min="1" max="4" step=".01" aria-label="사진 확대"><output id="zoomText"></output></div>')+
    '<div class="seg filter-row">'+names+uiString('</div><div class="button-row"><button class="light" data-action="reset">초기화</button><button class="primary" data-action="apply">사진 적용</button></div></div>');
  showDialog(uiString('사진 조정'),body,'adjust',action);
  const viewport=$('adjustCanvas'),zoom=$('zoom'), points=new Map();
  const cropView=canvasOf(720);
  let anchor=null, frame=0, withTitle=true;
  function draw(){
    const dims=cropGeometry(img,crop);
    if(dims.w<1000.01)crop.x=0;
    if(dims.h<1000.01)crop.y=0;
    zoom.value=String(crop.zoom);$('zoomText').value=Math.round(crop.zoom*100)+'%';
    $$('[data-filter]',modalBody).forEach(b=>b.setAttribute('aria-pressed',String(crop.effect===b.dataset.filter)));
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(()=>{
      if(withTitle){
        cropImage(cropView,img,crop);
        paintCover(viewport,cropView,s);
      }else cropImage(viewport,img,crop);
    });
  }
  function action(key,el){
    if(key==='photoView'||key==='coverView'){
      withTitle=key==='coverView';
      $$('.adjust-mode button',modalBody).forEach(b=>b.setAttribute('aria-pressed',String(b===el)));
    }
    if(key==='reset')crop=defaultCrop();
    if(key==='turn'){crop.turn=(crop.turn+1)%4;[crop.x,crop.y]=[-crop.y,crop.x]}
    if(key==='effect')crop.effect=el.dataset.filter;
    if(key==='apply'){
      if(picked)change({photo:'custom',customPhoto:picked,crop});
      else change({crop});
      closeDialog();switchTab('cover');
      if(picked)window.scrollTo({top:0,behavior:animates()?'smooth':'instant'});
      return;
    }
    draw();
  }
  function measure(){
    const [a,b]=points.values();
    if(!a)return null;
    return b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)}:{...a,d:0};
  }
  function pan(dx,dy){
    const dims=cropGeometry(img,crop);
    crop.x=clamp(crop.x+2*dx/Math.max(1,dims.w-1000),-1,1);
    crop.y=clamp(crop.y+2*dy/Math.max(1,dims.h-1000),-1,1);
    draw();
  }
  viewport.onpointerdown=e=>{
    viewport.setPointerCapture(e.pointerId);
    points.set(e.pointerId,{x:e.clientX,y:e.clientY});anchor=measure();
    viewport.parentNode.classList.add('dragging');
  };
  viewport.onpointermove=e=>{
    if(!points.has(e.pointerId)||!anchor)return;
    points.set(e.pointerId,{x:e.clientX,y:e.clientY});
    const inset=!withTitle?1:s.layout==='instant'?.92:s.layout==='frame'?.936:1;
    const point=measure(), k=1000/(inset*viewport.getBoundingClientRect().width);
    if(point.d&&anchor.d)crop.zoom=clamp(crop.zoom*point.d/anchor.d,1,4);
    pan((point.x-anchor.x)*k,(point.y-anchor.y)*k);anchor=point;
  };
  viewport.onlostpointercapture=viewport.onpointerup=viewport.onpointercancel=e=>{
    points.delete(e.pointerId);anchor=measure();
    if(!anchor)viewport.parentNode.classList.remove('dragging');
  };
  viewport.onkeydown=e=>{
    const key={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowRight:[1,0],ArrowLeft:[-1,0]}[e.key];
    if(key){e.preventDefault();pan(key[0]*20,key[1]*20)}
  };
  viewport.onwheel=e=>{e.preventDefault();crop.zoom=clamp(crop.zoom*Math.exp(-e.deltaY*.0015),1,4);draw()};
  zoom.oninput=()=>{crop.zoom=Number(zoom.value);draw()};
  draw();
}


// Changes in the title lab form a single history entry, even after a long drag.
async function designTitle(){
  await rendered();
  const current=state();
  const working={...current,lettering:{...defaultLettering(),...current.lettering}};
  let t=working.lettering,anchor=null,placed,raf=0;
  const crop=cachedCrop;
  const layoutOptions=coverLooks().filter(([key])=>key===current.layout||['full','frame','instant'].includes(key)).map(([id,name])=>
    '<button data-action="layout" data-layout="'+id+'">'+name+'</button>').join('');
  const range=(id,name,min,max,step)=>'<label class="point-range"><span>'+name+'</span><input type="range" id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'"><output for="'+id+'" id="'+id+'Value"></output></label>';
  const body=uiString('<div class="type-layout"><section class="type-preview"><div class="image-port"><canvas id="typeCanvas" width="828" height="828" tabindex="0" role="application" aria-label="제목 위치를 방향키나 드래그로 조절하세요"></canvas><div class="thirds"></div></div>')+
    '<p id="typeHint" class="note center"></p></section><section class="type-tools">'+
    uiString('<label class="type-entry"><span class="label-row">앨범 제목</span><input type="text" maxlength="36" id="typeTitle" autocomplete="off" placeholder="기억하고 싶은 순간"></label>')+
    uiString('<div class="seg" aria-label="커버 레이아웃">')+layoutOptions+'</div>'+
    '<div class="point-ranges">'+range('typeSize',uiString('크기'),45,160,1)+range('typeTilt',uiString('기울기'),-25,25,1)+range('typeShade',uiString('배경 농도'),0,85,1)+'</div>'+
    uiString('<div class="ink-adjust"><label>글자 색<input type="color" id="typeColor" aria-label="커버 글자 색"></label>')+
    '<button class="textbtn" data-action="contrast">'+icon('sparkles')+uiString('어울리는 색 찾기</button></div>')+
    uiString('<label class="toggle">스테레오 마크와 장식<input type="checkbox" id="typeDecor" role="switch"></label></section></div>')+
    uiString('<div class="button-row"><button class="light" data-action="reset">초기화</button><button class="primary" data-action="apply">제목 적용</button></div>');
  showDialog(uiString('제목 꾸미기'),body,'title-lab',action,()=>cancelAnimationFrame(raf));
  const canvas=$('typeCanvas'),frame=canvas.parentNode, field=$('typeTitle');
  field.value=working.title;
  function draw(){
    cancelAnimationFrame(raf);
    placed=paintCover(canvas,crop,working);
    if(working.layout!=='instant'&&working.title.trim()){
      t.x=placed.x-500;t.y=placed.y-titleY(working.position);
    }
    const actual=Math.round(placed.scale*100);
    $('typeSizeValue').value=actual+'%';
    $('typeSize').setAttribute('aria-valuetext',actual+'%');
  }
  function update(){
    const fixed=working.layout==='instant';
    frame.classList.toggle('fixed-title',fixed);
    canvas.tabIndex=fixed?-1:0;
    $('typeHint').innerHTML=fixed?uiString('즉석사진은 제목을 아래 여백에 맞춰요.'):icon('move')+uiString('드래그하거나 방향키로 제목을 옮기세요.');
    $$('[data-layout]',modalBody).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.layout===working.layout)));
    $('typeSize').value=Math.round(t.scale*100);
    $('typeTilt').value=t.tilt;$('typeTiltValue').value=t.tilt+'°';
    $('typeShade').value=Math.round(t.shade*100);$('typeShadeValue').value=Math.round(t.shade*100)+'%';
    $('typeColor').value=working.ink;
    $('typeDecor').checked=working.decor;
    for(const el of [$('typeTilt').parentNode,$('typeShade').parentNode,$('typeColor').parentNode.parentNode])el.hidden=fixed;
    draw();
  }
  function move(x,y){
    const snapping=!anchor||anchor.precise?0:11;
    t.x=clamp(Math.abs(x-500)<snapping?0:x-500,-500,500);
    t.y=clamp((Math.abs(y-500)<snapping?500:y)-titleY(working.position),-800,800);
    cancelAnimationFrame(raf);raf=requestAnimationFrame(draw);
  }
  function matchInk(){
    const c=canvasOf(48),ctx=c.getContext('2d',{willReadFrequently:true});
    ctx.drawImage(crop,0,0,48,48);
    const x=clamp(Math.floor(placed.x*.048)-15,0,18),y=clamp(Math.floor(placed.y*.048)-7,0,34);
    const sample=ctx.getImageData(x,y,30,14).data;
    let sum=0;
    for(let i=0;i<sample.length;i+=4)sum+=.299*sample[i]+.587*sample[i+1]+.114*sample[i+2];
    const light=sum/(sample.length/4);
    working.ink=light>147?'#3a211f':'#fffaf0';
    t.shade=light>95&&light<193?.26:.08;
  }
  function action(key,b){
    if(key==='reset'){
      t=working.lettering=defaultLettering();
      working.position='top';working.ink=current.ink;working.decor=current.decor;
      working.layout=current.layout;
    }
    if(key==='layout')working.layout=b.dataset.layout;
    if(key==='contrast')matchInk();
    if(key==='apply'){
      draw();
      const {title,ink,decor,position,layout,lettering}=working;
      change({title,ink,decor,position,layout,lettering:{...lettering}});
      closeDialog();showSide('a');return;
    }
    update();
  }
  canvas.onpointerdown=e=>{
    if(e.button!==0||working.layout==='instant'||anchor)return;
    canvas.setPointerCapture(e.pointerId);
    anchor={id:e.pointerId,x:e.clientX,y:e.clientY,point:placed,precise:e.altKey};
    frame.classList.add('dragging');
  };
  canvas.onpointermove=e=>{
    if(!anchor||e.pointerId!==anchor.id)return;
    const ratio=1000/(canvas.getBoundingClientRect().width*(1-lookInset(working.layout)/500));
    move(anchor.point.x+(e.clientX-anchor.x)*ratio,anchor.point.y+(e.clientY-anchor.y)*ratio);
  };
  canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=e=>{
    if(anchor?.id===e.pointerId){anchor=null;frame.classList.remove('dragging');draw()}
  };
  canvas.onkeydown=e=>{
    const dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowRight:[1,0],ArrowLeft:[-1,0]}[e.key];
    if(!dir||working.layout==='instant')return;
    e.preventDefault();
    const step=e.shiftKey?30:5;
    move(placed.x+step*dir[0],placed.y+step*dir[1]);draw();
  };
  field.oninput=()=>{working.title=field.value;draw()};
  for(const [id,key,divisor] of [['typeSize','scale',100],['typeTilt','tilt',1],['typeShade','shade',100]]){
    $(id).oninput=e=>{t[key]=+e.target.value/divisor;update()};
  }
  $('typeColor').oninput=e=>{working.ink=e.target.value;draw()};
  $('typeDecor').onchange=e=>{working.decor=e.target.checked;draw()};
  update();
}


let soundTicket=0;
function decodeAudio(data,rate=24000) {
  const Decoder=window.OfflineAudioContext||window.webkitOfflineAudioContext;
  if(!Decoder) throw fail(uiString('이 브라우저에서는 음악 파일을 분석할 수 없어요.'));
  const ctx=new Decoder(2,1,rate);
  return ctx.decodeAudioData(data);
}
function samplePeaks(buffer,n=192) {
  const pcm=buffer.getChannelData(0);
  const values=Array.from({length:n},(_,i)=>{
    const start=Math.floor(i*pcm.length/n),end=Math.floor((i+1)*pcm.length/n);
    let sum=0;
    for(let j=start;j<end;j+=4)sum+=pcm[j]*pcm[j];
    return Math.sqrt(sum/Math.max(1,(end-start)/4));
  });
  const ref=Math.max(.0002,[...values].sort((a,b)=>b-a)[Math.floor(n*.025)]);
  return values.map(x=>clamp(Math.round(x/ref*100),3,100));
}
function mixVoice(voice,music,{level=1,backing=.30,duck=true}={}){
  const rate=voice.sampleRate, samples=voice.getChannelData(0);
  const lead=music?Math.round(rate*.6):0, tail=music?Math.round(rate*1.2):0;
  const mix=new AudioBuffer({length:voice.length+lead+tail,sampleRate:rate,numberOfChannels:music?2:1});
  let peak=.0001;
  for(const value of samples)peak=Math.max(peak,Math.abs(value));
  if(peak<.0005)throw fail(uiString('소리가 거의 들리지 않아요. 마이크를 확인한 뒤 다시 녹음하세요.'));
  const voiceGain=clamp(.79/peak,.75,4)*level;
  const ramp=Math.round(rate*.009);
  const envelope=new Float32Array(samples.length);
  if(music&&duck){
    // Follow spoken syllables with a quick attack and gradual release.
    let level=0;
    const rise=1/(rate*.012),fall=1/(rate*.22);
    for(let i=0;i<samples.length;i++){
      const detected=clamp(Math.abs(samples[i])*voiceGain*9,0,1);
      level+=(detected-level)*(detected>level?rise:fall);
      envelope[i]=clamp(level*1.7,0,1);
    }
  }
  for(let channel=0;channel<mix.numberOfChannels;channel++){
    const dst=mix.getChannelData(channel);
    if(music){
      const src=music.getChannelData(Math.min(channel,music.numberOfChannels-1));
      const overlap=Math.min(Math.round(rate*1.4),Math.floor(src.length*.15));
      const period=src.length-overlap;
      for(let i=0;i<dst.length;i++){
        const pos=i%period;
        let v=src[pos];
        if(i>=period && pos<overlap){
          const blend=smooth(pos/overlap);
          v=src[period+pos]*(1-blend)+v*blend;
        }
        const edge=smooth(Math.min(i/(lead*.6),(dst.length-i-1)/(tail*.9)));
        const speech=i<lead?0:envelope[Math.min(i-lead,samples.length-1)];
        const release=i<lead+samples.length?1:1-smooth((i-lead-samples.length)/(tail*.4));
        dst[i]=v*edge*backing*(1-.66*speech*release);
      }
    }
    for(let i=0;i<samples.length;i++){
      const gain=voiceGain*Math.min(1,i/ramp,(samples.length-i-1)/ramp);
      dst[lead+i]+=samples[i]*gain;
    }
  }
  // Apply one common limiter gain to preserve the stereo image at high levels.
  let max=.985;
  for(let ch=0;ch<mix.numberOfChannels;ch++){
    const row=mix.getChannelData(ch);
    for(let i=0;i<row.length;i++)max=Math.max(max,Math.abs(row[i]));
  }
  if(max>.985)for(let ch=0;ch<mix.numberOfChannels;ch++){
    const row=mix.getChannelData(ch);
    for(let i=0;i<row.length;i++)row[i]*=.985/max;
  }
  return mix;
}
function wavFromMic(buffer){
  const size=buffer.length,channels=buffer.numberOfChannels,bytes=size*channels*2;
  const data=new ArrayBuffer(44+bytes), view=new DataView(data);
  const word=(offset,str)=>Array.from(str).forEach((ch,i)=>view.setUint8(offset+i,ch.charCodeAt(0)));
  word(0,'RIFF');view.setUint32(4,bytes+36,true);word(8,'WAVE');word(12,'fmt ');
  view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,channels,true);
  view.setUint32(24,buffer.sampleRate,true);view.setUint32(28,buffer.sampleRate*channels*2,true);
  view.setUint16(32,channels*2,true);view.setUint16(34,16,true);word(36,'data');view.setUint32(40,bytes,true);
  for(let ch=0;ch<channels;ch++){
    const samples=buffer.getChannelData(ch);
    for(let i=0;i<size;i++)view.setInt16(44+(i*channels+ch)*2,clamp(samples[i],-1,1)*32767,true);
  }
  return new Blob([data],{type:'audio/wav'});
}
async function uploadAudio(file){
  if(file.size>18*1024*1024)throw fail(uiString('18MB 이하의 음악 파일을 골라 주세요.'));
  if(!file.type.startsWith('audio/')&&!/\.(m4a|mp3|wav|aac|ogg|opus|webm|flac)$/i.test(file.name))
    throw fail(uiString('오디오 파일을 선택해 주세요.'));
  const ticket=++soundTicket;
  toast(uiString('음악을 읽고 있어요…'),5000);
  let decoded;
  try {decoded=await decodeAudio(await file.arrayBuffer())}
  catch{throw fail(uiString('이 브라우저가 읽을 수 없는 파일이에요. MP3 또는 WAV로 시도해 보세요.'))}
  if(!decoded.duration||decoded.duration<.5||decoded.duration>600)throw fail(uiString('0.5초 이상, 10분 이하의 음악을 선택해 주세요.'));
  const ext=file.name.toLowerCase().split('.').pop();
  const mime={mp3:'audio/mpeg',wav:'audio/wav',m4a:'audio/mp4',aac:'audio/aac',flac:'audio/flac',webm:'audio/webm',ogg:'audio/ogg',opus:'audio/ogg'}[ext]||file.type;
  if(!/^audio\/[\w.+-]+$/.test(mime))throw fail(uiString('오디오 형식을 확인해 주세요.'));
  const url=await readData(new Blob([file],{type:mime}));
  const probe=new Audio();
  const valid=await new Promise(resolve=>{
    const timeout=setTimeout(()=>resolve(false),8000);
    const finish=result=>{clearTimeout(timeout);resolve(result)};
    probe.oncanplay=()=>finish(true);probe.onerror=()=>finish(false);probe.src=url;probe.load();
  });
  probe.removeAttribute('src');probe.load();
  if(ticket!==soundTicket||modal.open)return;
  if(!valid)throw fail(uiString('파일을 재생할 수 없어요. 호환성이 좋은 MP3나 WAV 파일을 선택해 주세요.'));
  const name=graphemes(file.name.replace(/\.[^.]+$/,'')).slice(0,56).join('')||uiString('나의 음악');
  change({song:'custom',segment:null,customSound:{name,genre:uiString('내 음악'),duration:decoded.duration,peaks:samplePeaks(decoded),url}});
  switchTab('music');toast(uiString('내 음악을 레코드에 담았어요.'));
  $('customTrack').scrollIntoView({block:'nearest'});
}


// Keep the raw voice and original music separate until the user applies the take.
function recordVoice(secret=false){
  const limit=secret?15:90;
  player.pause();
  const original=state(),canRecord=!!(navigator.mediaDevices?.getUserMedia&&window.MediaRecorder);
  const canPause=canRecord&&!!MediaRecorder.prototype.pause&&!!MediaRecorder.prototype.resume;
  const selected=original.tape?.parts[0][0]||(original.song==='custom'?themes[0].song:original.song);
  let mode='ready',closed=false,active=null,rec=null,timer=0,started=0,taken=0,serial=0;
  let raw=null,latest=null,settings=null,music=null,musicURL=null,meter=null,ear=null,frame=0;
  const select=musicList.map(t=>'<option value="'+t.song+'" '+(selected===t.song?'selected':'')+'>'+esc(t.track+(original.song===t.song&&selectedCut(original)?' · '+clock(Math.round(currentSong(original).duration)):''))+'</option>').join('');
  const slider=(id,label,value,min,max)=>'<label class="booth-slider">'+label+'<input type="range" id="'+id+'" min="'+min+'" max="'+max+'" value="'+value+'" step="5"><output for="'+id+'">'+value+'%</output></label>';
  const html='<div class="booth-card" id="boothCard">'+
    '<div><span class="booth-state" id="boothState" role="status"></span><span id="boothTime"><strong id="micTime">0:00</strong><span id="limitTime"> / 1:30</span></span></div>'+
    '<canvas id="meter" width="860" height="152" aria-hidden="true"></canvas>'+
    '<div class="limit-line"><i id="recordProgress"></i></div></div>'+
    '<audio id="voicePreview" preload="auto" controls hidden></audio>'+
    '<div id="captureOptions"><button id="importVoice" class="textbtn" data-action="file">'+icon('upload')+uiString('녹음 파일 고르기</button>')+
    '<input id="voiceFile" accept="audio/*,.m4a,.mp3,.wav,.webm" type="file" hidden>'+
    (canRecord?uiString('<label><input id="countIn" type="checkbox">3초 후 시작</label>'):'')+'</div>'+
    '<p class="note" id="boothNote">'+(canRecord?uiString('최대 90초까지 녹음하고 들어본 뒤 적용하세요.'):uiString('이 환경에서는 마이크를 쓸 수 없어요. 휴대폰이나 PC에서 녹음한 파일을 올려 주세요.'))+'</p>'+
    '<div class="booth-mixer" id="boothMixer">'+slider('voiceLevel',uiString('목소리'),100,20,150)+
    '<label class="toggle voice-mix"><span>'+icon('music')+uiString('배경 음악</span><input type="checkbox" role="switch" id="mixMusic"></label>')+
    uiString('<div id="backing" hidden><select aria-label="배경 음악 선택" id="voiceBed">')+select+'</select>'+
    slider('bedLevel',uiString('음악 크기'),30,5,75)+
    uiString('<label class="toggle"><span>말할 때 음악 줄이기</span><input type="checkbox" role="switch" id="autoDuck" checked></label></div></div>')+
    '<div class="booth-actions"><button id="micBtn" class="light" data-action="start"></button>'+
    '<button class="dark" id="holdRecording" data-action="hold" hidden></button>'+
    uiString('<button class="primary" data-action="use" id="useVoice" disabled>이 녹음 사용</button></div>');
  const note=secret?uiString('<div class="heart-head"><small>HIDDEN TRACK &nbsp; / &nbsp; 00:15</small><h3>마지막으로 꼭 해 주고 싶은 말.</h3></div>'):'';
  const remove=secret&&original.coda?uiString('<button class="plain wide" id="removeCoda" data-action="removeCoda">비밀 트랙 지우기</button>'):'';
  showDialog(secret?uiString('비밀 트랙'):uiString('목소리 녹음'),note+html+remove,secret?'booth secret-booth':'booth',action,cleanup);
  if(secret){
    $('limitTime').textContent=' / 0:15';
    $('boothNote').textContent=uiString('노래는 그대로 두고, 끝에 목소리를 15초까지 남겨요. 받는 사람이 눌러서 들어요.');
    $('useVoice').textContent=uiString('비밀 트랙 담기');
    $('mixMusic').closest('label').hidden=true;
    if(original.coda){
      latest=original.coda;
      $('voicePreview').src=latest.url;
      $('boothMixer').hidden=true;
    }
  }
  const preview=$('voicePreview'),mic=$('micBtn'),hold=$('holdRecording'),use=$('useVoice');
  const canvas=$('meter'),g=canvas.getContext('2d'),bars=Array(66).fill(.03);
  function getSettings(){
    return {level:+$('voiceLevel').value/100,backing:+$('bedLevel').value/100,duck:$('autoDuck').checked,bed:$('voiceBed').value,enabled:$('mixMusic').checked};
  }
  function restore(){
    if(!settings)return;
    $('voiceLevel').value=Math.round(settings.level*100);$('bedLevel').value=Math.round(settings.backing*100);
    $('autoDuck').checked=settings.duck;$('voiceBed').value=settings.bed;$('mixMusic').checked=settings.enabled;
    updateValues();
  }
  function updateValues(){
    for(const id of ['voiceLevel','bedLevel'])$(id).nextElementSibling.textContent=$(id).value+'%';
    $('backing').hidden=!$('mixMusic').checked;
  }
  function paintMeter(fraction=0,live=false){
    g.clearRect(0,0,canvas.width,canvas.height);
    g.lineCap='round';g.lineWidth=6.7;
    const peaks=latest?.peaks;
    for(let i=0;i<bars.length;i++){
      const u=i/(bars.length-1);
      const v=!live&&peaks?peaks[Math.round(u*(peaks.length-1))]/100:bars[i];
      const h=Math.max(2,Math.min(69,v*67));
      g.strokeStyle=live?(v>.84?'#ffb366':v<.06?'#766c66':'#ff6748'):!peaks?'#746d63':u<fraction?'#ff6947':'#eadfce';
      g.beginPath();g.moveTo(9+842*u,76-h);g.lineTo(9+842*u,76+h);g.stroke();
    }
    $('recordProgress').style.width=clamp(fraction,0,1)*100+'%';
  }
  function render(next){
    if(closed)return;
    mode=next;
    const ready=mode==='ready',running=mode==='record'||mode==='pause',pending=['request','count'].includes(mode);
    $('boothCard').dataset.mode=mode;
    $('boothState').textContent=ready?(latest?uiString('녹음 확인'):uiString('녹음 대기')):mode==='record'?uiString('녹음 중'):mode==='pause'?uiString('일시 정지'):mode==='count'?uiString('잠시 후 녹음'):uiString('준비 중…');
    mic.disabled=mode==='mix';
    mic.hidden=!canRecord;
    mic.classList.toggle('recording',running);
    mic.dataset.action=running?'stop':pending?'cancel':'start';
    mic.innerHTML=icon(running?'stop':pending?'x':'mic')+
      (running?uiString('녹음 끝내기'):pending?uiString('취소'):mode==='mix'?uiString('준비 중…'):latest?uiString('다시 녹음'):uiString('녹음 시작'));
    hold.hidden=!running||!canPause;
    hold.innerHTML=mode==='pause'?icon('play')+uiString('이어 녹음'):icon('pause')+uiString('일시 정지');
    use.disabled=!ready||!latest;
    use.hidden=running||pending;
    $('captureOptions').hidden=running||pending;
    $('boothMixer').hidden=running||pending||secret&&!raw;
    if($('removeCoda'))$('removeCoda').hidden=!ready;
    for(const input of $$('#boothMixer input,#boothMixer select,#captureOptions button,#captureOptions input'))input.disabled=!ready;
    preview.hidden=!latest||!ready;
    $('limitTime').hidden=ready&&!!latest;
    if(ready){
      $('micTime').textContent=clock(Math.round(latest?.duration||0));bars.fill(.03);
      paintMeter();
    }
  }
  function release(){
    clearInterval(timer);cancelAnimationFrame(frame);
    active?.getTracks().forEach(t=>t.stop());
    active=null;
    if(ear){ear.close().catch(()=>{});ear=null}
    meter=null;
  }
  function cleanup(){
    closed=true;serial++;
    document.removeEventListener('visibilitychange',onHide);
    window.removeEventListener('pagehide',onHide);
    if(rec&&rec.state!=='inactive')try{rec.stop()}catch{}
    preview.pause();preview.removeAttribute('src');release();
    raw=music=latest=null;
  }
  function clearWarning(){modalBody.querySelector('.error')?.remove()}
  function showProblem(err){
    if(closed)return;
    restore();render('ready');
    onError(err?.userMessage?err:fail(uiString('녹음을 읽지 못했어요. 다시 녹음하거나 파일을 올려 주세요.')));
  }
  function setUpMeter(){
    try{
      const Live=window.AudioContext||window.webkitAudioContext;
      if(!Live)return;
      ear=new Live();
      meter=ear.createAnalyser();meter.fftSize=1024;
      ear.createMediaStreamSource(active).connect(meter);
      ear.resume().catch(()=>{});
      const signal=new Uint8Array(meter.fftSize);
      let last=0;
      function tick(t){
        if(closed||!meter)return;
        if(mode==='record'&&t-last>=41){
          meter.getByteTimeDomainData(signal);
          let sum=0;
          for(const v of signal)sum+=((v-128)/128)**2;
          bars.shift();bars.push(Math.min(1,Math.sqrt(sum/signal.length)*5.4));
          paintMeter(elapsed()/limit,true);
          last=t;
        }
        frame=requestAnimationFrame(tick);
      }
      frame=requestAnimationFrame(tick);
    }catch{}
  }
  const elapsed=()=>taken+(mode==='record'?(performance.now()-started)/1000:0);
  function onHide(e){
    if(e.type!=='pagehide'&&!document.hidden)return;
    preview.pause();
    if(mode==='record'||mode==='pause')stopCapture();
    else if(mode==='count'||mode==='request')cancelRequest();
  }
  function cancelRequest(){
    serial++;release();render('ready');
  }
  function stopCapture(){
    if(!rec||rec.state==='inactive'){release();return}
    render('mix');
    try{rec.stop()}catch(err){showProblem(err)}
    finally{release()}
  }
  function begin(token){
    if(closed||token!==serial)return;
    clearInterval(timer);
    try{
      const chunks=[];
      const recorder=rec=new MediaRecorder(active);
      recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
      recorder.onerror=()=>{
        if(closed||token!==serial)return;
        serial++;release();showProblem();
      };
      recorder.onstop=()=>{
        if(closed||token!==serial)return;
        release();rec=null;
        readVoice(new Blob(chunks,{type:recorder.mimeType||chunks[0]?.type}),true);
      };
      recorder.start(300);
      taken=0;started=performance.now();bars.fill(.03);paintMeter(0,true);
      render('record');$('micTime').textContent='0:00';
      setUpMeter();
      timer=setInterval(()=>{
        const count=elapsed();
        $('micTime').textContent=clock(Math.min(count,limit));
        if(!meter)$('recordProgress').style.width=Math.min(100,count/limit*100)+'%';
        if(count>=limit)stopCapture();
      },95);
    }catch(err){release();showProblem(err)}
  }
  async function requestMic(){
    const token=++serial;
    const counting=$('countIn').checked;
    preview.pause();clearWarning();render('request');
    try{
      const mediaStream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true},video:false});
      if(closed||token!==serial){mediaStream.getTracks().forEach(t=>t.stop());return}
      active=mediaStream;
      if(!counting){begin(token);return}
      render('count');
      const at=performance.now()+3000;
      $('micTime').textContent='3';
      timer=setInterval(()=>{
        const left=Math.ceil((at-performance.now())/1000);
        if(left>0)$('micTime').textContent=left;else begin(token);
      },90);
    }catch{
      if(closed||token!==serial)return;
      release();showProblem(fail(uiString('마이크에 접근할 수 없어요. 권한과 연결 상태를 확인하거나 녹음 파일을 올려 주세요.')));
    }
  }
  function pauseCapture(){
    if(!rec||!canPause)return;
    if(mode==='record'){
      taken=elapsed();rec.pause();render('pause');
    }else if(mode==='pause'){
      rec.resume();started=performance.now();render('record');
    }
  }
  async function audition(candidate=raw){
    if(!candidate||closed)return;
    const opts=getSettings();
    preview.pause();render('mix');
    const bed=opts.bed===original.song?currentSong(original):sourceSong({song:opts.bed});
    if(opts.enabled&&musicURL!==bed.url){
      const nextMusic=await decodeAudio(await audioBytes(bed.url),candidate.sampleRate);
      if(closed)return;
      music=nextMusic;musicURL=bed.url;
    }
    const mixed=mixVoice(candidate,opts.enabled?music:null,opts);
    const url=await readData(wavFromMic(mixed));
    if(closed)return;
    settings=opts;
    raw=candidate;
    latest={name:opts.enabled?uiString('목소리와 ')+bed.name:uiString('너에게 남긴 목소리'),genre:uiString('음성 편지'),peaks:samplePeaks(mixed),duration:mixed.duration,url};
    preview.src=url;preview.load();
    render('ready');
  }
  async function readVoice(blob,fromMic){
    if(!blob||closed)return;
    clearWarning();preview.pause();render('mix');
    try{
      if(!fromMic&&blob.size>18*1024*1024)throw fail(uiString('18MB 이하의 음악 파일을 골라 주세요.'));
      const data=await decodeAudio(await blob.arrayBuffer());
      if(closed)return;
      if(!Number.isFinite(data.duration)||data.duration<.50)throw fail(uiString('조금 더 길게 녹음해 주세요.'));
      if(secret&&!fromMic&&data.duration>15.05)throw fail(uiString('15초 이하의 녹음을 골라 주세요.'));
      if(!fromMic&&data.duration>90.05)throw fail(uiString('90초 이하의 녹음을 골라 주세요. 더 긴 파일은 음악 올리기에서 편집할 수 있어요.'));
      const len=Math.min(data.length,data.sampleRate*limit);
      const voice=new AudioBuffer({numberOfChannels:1,length:len,sampleRate:data.sampleRate});
      const dest=voice.getChannelData(0);
      for(let c=0;c<data.numberOfChannels;c++){
        const src=data.getChannelData(c);
        for(let i=0;i<len;i++)dest[i]+=src[i]/data.numberOfChannels;
      }
      await audition(voice);
    }catch(e){showProblem(e)}
  }
  function action(type){
    if(closed)return;
    if(type==='hold'){pauseCapture();return}
    if(type==='stop'){stopCapture();return}
    if(type==='cancel'){cancelRequest();return}
    if(mode!=='ready')return;
    if(type==='start'&&canRecord)return requestMic();
    if(type==='file'){$('voiceFile').click();return}
    if(type==='removeCoda'&&secret){closeDialog();change({coda:null});toast(uiString('비밀 트랙을 지웠어요.'));return}
    if(type==='use'&&latest){
      if(secret){
        const coda=readCoda(latest.url);
        closeDialog();change({coda});toast(uiString('마지막에 목소리를 담았어요.'));return
      }
      const sound=latest;
      closeDialog();change({customSound:sound,song:'custom',segment:null});
      toast(uiString('목소리를 레코드에 담았어요.'));
      $('customTrack').scrollIntoView({block:'nearest'});
    }
  }
  $('voiceFile').onchange=e=>{const file=e.target.files[0];e.target.value='';readVoice(file,false)};
  for(const input of $$('#boothMixer input,#boothMixer select')){
    input.oninput=()=>{updateValues();use.disabled=true};
    input.onchange=()=>{updateValues();clearWarning();audition().catch(showProblem)};
  }
  preview.ontimeupdate=()=>{if(!closed&&mode==='ready'&&latest)paintMeter(preview.currentTime/latest.duration)};
  document.addEventListener('visibilitychange',onHide);
  window.addEventListener('pagehide',onHide);
  render('ready');
}


const preciseTime=n=>{
  const ticks=Math.round(n*10);
  return clock(ticks/10)+'.'+ticks%10;
};
const tenth=n=>Math.round(n*10)/10;
async function readTrack(track){
  try{return await decodeAudio(await audioBytes(track.url),track.duration>120?24000:44100)}
  catch(e){throw e.userMessage?e:fail(uiString('이 곡을 편집할 수 없어요. 다른 곡이나 MP3 파일을 사용해 주세요.'))}
}
function cutSamples(decoded,{start,end,fade}){
  const rate=decoded.sampleRate;
  const from=Math.round(start*rate),to=Math.min(decoded.length,Math.round(end*rate));
  const length=to-from;
  if(from<0||length<.42*rate||length>90.001*rate)throw fail(uiString('편집할 구간을 다시 선택해 주세요.'));
  const n=Math.min(decoded.numberOfChannels,2);
  const result=new AudioBuffer({numberOfChannels:n,length,sampleRate:rate});
  const ramp=Math.min(Math.floor(length*.45),Math.round(Math.max(.005,fade)*rate));
  for(let c=0;c<n;c++){
    const pcm=result.getChannelData(c);
    pcm.set(decoded.getChannelData(c).subarray(from,to));
    for(let i=0;i<ramp;i++){
      const v=smooth(i/ramp);
      pcm[i]*=v;pcm[length-1-i]*=v;
    }
  }
  return result;
}
async function makeCut(source,decoded,part){
  const clip=cutSamples(decoded,part);
  return {name:source.name,genre:source.genre,duration:clip.duration,peaks:samplePeaks(clip),url:await readData(wavFromMic(clip))};
}
function trimSong(){
  const s=state(),track=sourceSong(s),last=selectedCut(s);
  player.pause();
  const preview=new Audio();
  let start=0,end=0,limit=0,fade=last?.fade??.8;
  let raw,peaks,grab=null,objectURL='',closed=false,raf=0,busy=false;
  const edge=(id,name)=>'<button id="'+id+'Handle" class="clip-handle" aria-label="'+name+'" role="slider" aria-orientation="horizontal" aria-valuemin="0"></button>';
  const number=(id,label)=>'<label class="cut-time"><span>'+label+'</span><input type="number" id="'+id+'" min="0" step="0.1" inputmode="decimal"></label>';
  const body=uiString('<p class="note" role="status" id="clipWait">파형을 만들고 있어요…</p>')+
    '<div id="clipTools" hidden>'+
    '<div class="clip-header"><strong id="clipName"></strong><output id="clipLength"></output></div>'+
    '<div class="clip-pad"><div id="clipWave"><canvas id="trimCanvas" width="1100" height="190"></canvas>'+
    '<div id="clipSelection"></div><i id="clipLine" hidden></i>'+edge('start',uiString('시작 위치'))+edge('end',uiString('끝 위치'))+'</div></div>'+
    '<div class="clip-scale"><time>0:00</time><time id="clipTotal"></time></div>'+
    '<div class="cut-row">'+number('cutStart',uiString('시작 (초)'))+number('cutEnd',uiString('끝 (초)'))+'</div>'+
    '<div id="clipLengths" class="seg"></div>'+
    uiString('<label class="fade-row"><span>시작과 끝을 부드럽게</span><input id="fade" type="range" min="0" max="3" step=".1"><output id="fadeValue"></output></label>')+
    uiString('<p class="note clip-help">양 끝을 끌어 길이를 바꾸거나 가운데를 밀어 구간을 옮기세요. 최대 90초까지 담을 수 있어요.</p>')+
    uiString('<div class="button-row"><button class="light" data-action="audition" id="tryCut"></button><button class="primary" data-action="confirm" id="saveCut">구간 적용</button></div>')+
    '</div>';
  showDialog(uiString('음악 구간 편집'),body,'clip-lab',action,()=>{
    closed=true;stop();raw=null;
    document.removeEventListener('visibilitychange',hide);
  });
  const wave=$('clipWave'),sel=$('clipSelection'),head=$('clipLine');
  const left=$('startHandle'),right=$('endHandle'),cutA=$('cutStart'),cutB=$('cutEnd');
  const tryButton=$('tryCut'),okButton=$('saveCut');
  const ctx=$('trimCanvas').getContext('2d');
  $('clipName').textContent=track.name;
  $('fade').value=String(fade);
  function hide(){if(document.hidden)stop()}
  document.addEventListener('visibilitychange',hide);
  function stop(){
    cancelAnimationFrame(raf);
    preview.pause();preview.removeAttribute('src');
    if(objectURL)URL.revokeObjectURL(objectURL);
    objectURL='';head.hidden=true;
    if(!closed)tryButton.innerHTML=icon('play')+uiString('구간 듣기');
  }
  function meter(){
    if(!objectURL||closed)return;
    head.style.left=clamp((start+preview.currentTime)*100/limit,0,100)+'%';
    head.hidden=false;
    raf=requestAnimationFrame(meter);
  }
  preview.onended=stop;
  function draw(){
    const w=ctx.canvas.width,h=ctx.canvas.height;
    ctx.clearRect(0,0,w,h);
    ctx.lineWidth=4.2;ctx.lineCap='round';
    for(let i=0;i<peaks.length;i++){
      const u=(i+.5)/peaks.length;
      const distance=Math.min(u*limit-start,end-u*limit);
      const level=distance<0||!fade?1:.18+.82*smooth(clamp(distance/Math.min(fade,(end-start)*.45),0,1));
      const height=Math.max(1,(h*.415)*peaks[i]*.01*level);
      ctx.strokeStyle=distance>=0?'#ec5031':'#b1ada2';
      ctx.beginPath();ctx.moveTo(w*u,h/2-height);ctx.lineTo(w*u,h/2+height);ctx.stroke();
    }
  }
  function refreshTrim(except=null){
    stop();draw();
    sel.style.left=left.style.left=start/limit*100+'%';
    sel.style.right=(1-end/limit)*100+'%';
    right.style.left=end/limit*100+'%';
    for(const [handle,time,min,max] of [[left,start,Math.max(0,end-90),end-.5],[right,end,start+.5,Math.min(limit,start+90)]]){
      handle.setAttribute('aria-valuenow',String(time));
      handle.setAttribute('aria-valuetext',preciseTime(time));
      handle.setAttribute('aria-valuemin',String(tenth(min)));
      handle.setAttribute('aria-valuemax',String(tenth(max)));
    }
    if(except!==cutA)cutA.value=start.toFixed(1);
    if(except!==cutB)cutB.value=end.toFixed(1);
    $('clipLength').value=preciseTime(end-start);
    $('fadeValue').value=fade.toFixed(1)+uiString('초');
    for(const b of $$('#clipLengths button'))b.setAttribute('aria-pressed',String(Math.abs(Number(b.dataset.seconds)-end+start)<.05));
  }
  const cap=(val,min,max)=>tenth(clamp(val,min,max));
  function setEdge(key,time,field=null){
    if(key==='start')start=cap(time,Math.max(0,end-90),end-.5);
    else end=cap(time,start+.5,Math.min(limit,start+90));
    refreshTrim(field);
  }
  function shift(at,duration){
    start=cap(at,0,limit-duration);end=tenth(start+duration);
    refreshTrim();
  }
  function position(e){
    const rect=wave.getBoundingClientRect();
    return (e.clientX-rect.left)*limit/rect.width;
  }
  wave.onpointerdown=e=>{
    if(grab||busy||e.button!==0||!raw)return;
    const point=position(e);
    const d=12*limit/wave.getBoundingClientRect().width;
    const closest=Math.abs(point-start)<=Math.abs(point-end)?'start':'end';
    const handle=e.target.closest('.clip-handle');
    const key=handle?(handle===left?'start':'end'):point>start+d&&point<end-d?'shift':closest;
    grab={id:e.pointerId,point,start,end,key};
    wave.setPointerCapture(e.pointerId);
    if(key!=='shift'&&!handle)setEdge(key,point);
    wave.classList.add('moving');
  };
  wave.onpointermove=e=>{
    if(grab?.id!==e.pointerId)return;
    const at=position(e),delta=at-grab.point;
    if(grab.key==='shift')shift(grab.start+delta,tenth(grab.end-grab.start));
    else setEdge(grab.key,at);
  };
  wave.onlostpointercapture=wave.onpointercancel=wave.onpointerup=e=>{
    if(grab?.id===e.pointerId){grab=null;wave.classList.remove('moving')}
  };
  for(const [input,key,handle] of [[cutA,'start',left],[cutB,'end',right]]){
    input.oninput=()=>{if(Number.isFinite(input.valueAsNumber))setEdge(key,input.valueAsNumber,input)};
    input.onchange=input.onblur=()=>{if(Number.isFinite(input.valueAsNumber))setEdge(key,input.valueAsNumber);else refreshTrim()};
    input.onkeydown=e=>{if(e.key==='Enter')input.blur()};
    handle.onkeydown=e=>{
      const dir={ArrowLeft:-1,ArrowDown:-1,ArrowUp:1,ArrowRight:1,Home:-10000,End:10000}[e.key];
      if(!dir)return;
      e.preventDefault();
      setEdge(key,(key==='start'?start:end)+dir*(e.shiftKey?1:.1));
    };
  }
  $('fade').oninput=e=>{fade=+e.target.value;refreshTrim()};
  async function action(key,b){
    if(!raw||busy||closed)return;
    const part={song:s.song,start,end,fade};
    if(key==='length'){shift(start,Number(b.dataset.seconds));return}
    if(key==='audition'){
      if(objectURL){stop();return}
      const audio=cutSamples(raw,part);
      objectURL=URL.createObjectURL(wavFromMic(audio));
      preview.src=objectURL;
      preview.volume=player.volume;preview.muted=player.muted;
      tryButton.innerHTML=icon('stop')+uiString('듣기 중지');
      meter();
      try{await preview.play()}catch(e){
        if(!closed&&objectURL){stop();throw fail(uiString('구간을 재생하지 못했어요. 다른 브라우저로 시도해 주세요.'))}
      }
      return;
    }
    if(key==='confirm'){
      stop();busy=true;tryButton.disabled=okButton.disabled=true;
      try{
        part.audio=await makeCut(track,raw,part);
        if(closed)return;
        change({segment:part});
        closeDialog();toast(uiString('선택한 구간을 레코드에 담았어요.'));
      }finally{busy=false;tryButton.disabled=okButton.disabled=false}
    }
  }
  readTrack(track).then(decoded=>{
    if(closed)return;
    raw=decoded;peaks=samplePeaks(raw,164);
    limit=Math.max(.5,tenth(raw.duration));
    start=last?.start||0;
    end=last?.end||Math.min(90,limit);
    cutA.max=String(limit-.5);cutB.max=String(limit);cutB.min='.5';
    $('clipTotal').textContent=preciseTime(limit);
    const periods=[15,30,60].filter(n=>n<limit&&n<90);
    periods.push(Math.min(90,limit));
    $('clipLengths').innerHTML=periods.map(n=>'<button data-action="length" data-seconds="'+n+'">'+(n===limit?uiString('전체'):n+uiString('초'))+'</button>').join('');
    $('clipWait').hidden=true;$('clipTools').hidden=false;
    refreshTrim();
  }).catch(error=>{if(!closed){$('clipWait').hidden=true;onError(error)}});
}


const ideas = translatedCatalog(()=>[
  [uiString('새해'),uiString('해가 바뀌어도 우리'),uiString('올해 너랑 찍은 사진을 한 장 골라 봤어.\n이날 우리, 참 많이 웃었더라.\n\n새해에도 멀리 여행을 갈 수 있으면 좋겠지만\n그보다 아무 일 없는 수요일에 자주 만나자.')],
  [uiString('생일'),'Happy Birthday',uiString('네 생일을 달력에 적다가 생각했어.\n우리가 처음 만났을 때는\n이날이 내게도 기다려지는 날이 될 줄 몰랐는데.\n\n생일 축하해. 오늘은 네가 좋아하는 걸로만 가득하길!')],
  [uiString('고마움'),uiString('고맙다는 말 대신'),uiString('그날 집에 도착할 때까지\n전화 끊지 않고 같이 걸어 줘서 고마워.\n\n네 덕분에 혼자 걷던 길이 조금 짧아졌어.\n다음엔 내가 네 걸음에 맞출게.')],
  [uiString('응원'),uiString('잠깐 쉬어 가자'),uiString('다 잘될 거라는 말은 오늘 아껴 둘게.\n대신 이 노래가 끝날 때까지만\n편하게 어깨를 내리고 숨을 쉬어 봐.\n\n저녁은 먹었어? 같이 먹자.')],
  [uiString('사랑'),uiString('너에게 들려주고 싶어서'),uiString('처음 듣는 노래가 마음에 들 때마다\n네가 좋아할지부터 생각해.\n\n내 하루에 네가 자주 등장한다는 말을\n오늘은 이렇게 전해 봐.')],
  [uiString('우정'),uiString('우리의 B면'),uiString('우리 대화엔 맨날 결론이 없잖아.\n그런데 난 그게 참 좋더라.\n\n할 말이 없어져도 먼저 일어나지 않는 사이.\n나중에 흰 머리가 나도 그렇게 지내자.')],
  [uiString('나에게'),uiString('오늘의 나에게'),uiString('요즘 나한테 너무 어려운 일만 시켰다.\n오늘은 좋아하는 노래를 한 곡 다 듣고\n미뤄 둔 산책을 다녀오자.\n\n그 정도면 충분한 하루야.')],
  [uiString('기념일'),uiString('한 장 더, 우리'),uiString('별것 아닌 사진인데도 자꾸 들여다보게 돼.\n방금 내 옆에서 네가 웃은 것처럼 생생해서.\n\n우리의 다음 한 장은 어떤 모습일까?\n천천히, 오래 같이 찍자.')]
]);
function phrases(){
  const options=ideas.map(([name],i)=>'<button data-action="pick" data-index="'+i+'">'+name+'</button>').join('');
  const html='<div class="chips">'+options+uiString('</div><div class="idea-paper"><strong id="ideaTitle"></strong><p id="ideaBody"></p></div><p class="note">적용하면 편지 본문이 바뀝니다. 실행 취소로 원래 글을 되돌릴 수 있어요.</p><div class="button-row"><button class="light" data-action="both">제목도 바꾸기</button><button class="primary" data-action="use">편지에 쓰기</button></div>');
  let selected=0;
  function pick(index){
    selected=index;
    $('ideaTitle').textContent=ideas[index][1];
    $('ideaBody').textContent=ideas[index][2];
    $$('.chips button',modalBody).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));
  }
  showDialog(uiString('어떤 마음을 전할까요?'),html,'ideas',(action,button)=>{
    if(action==='pick'){pick(Number(button.dataset.index));return}
    const [,title,message]=ideas[selected];
    change(action==='both'?{title,message}:{message});
    closeDialog();switchTab('letter');
  });
  pick(0);
}
function help(){
  const steps=[
    ['toolkit',uiString('내 손에 맞는 작업대'),uiString('도구에서 고정 편집을 열어 자주 쓰는 기능을 네 개까지 골라요. 작업대 색과 고정한 도구는 이 기기에만 남아요.')],
    ['sparkles',uiString('움직이는 커버'),uiString('커버 탭에서 효과를 고른 뒤 양과 속도를 바꿔 보세요. 동작 줄이기를 쓰면 정지된 모습으로 시작해요.')],
    ['film',uiString('필름 편지'),uiString('사진 2~6장에 한마디씩 적어요. 재생 중 옆으로 넘기거나 꾹 눌러 멈춰 보세요. 내보내기의 동영상 탭에서 필름 영상을 만들 수도 있어요.')],
    ['pulse',uiString('사운드 스튜디오'),uiString('음악 탭에서 음색과 강도를 고르고 원본 듣기로 번갈아 들어 보세요. 긴 곡은 먼저 90초 안으로 잘라 주세요.')],
    ['printer',uiString('인화소'),uiString('내보내기에서 인화소를 열고 PDF를 저장해 실제 크기로 인쇄하세요. 재단선을 따라 오리고 접는 카드는 주황색 점선에 맞춰 접어요.')],
    ['layers',uiString('커버와 LP를 한 세트로'),uiString('스타일에서 표지를 넘겨 보고 LP 꾸미기에서 재질과 라벨을 골라요. 각인한 이름은 이미지와 링크에도 들어가요.')],
    ['cassette',uiString('나만의 믹스테이프'),uiString('음악 탭에서 내장 곡을 두세 개 골라요. 곡마다 시작 위치를 정하고 길이와 겹치는 초 수를 고른 뒤 연결부를 들어 보세요.')],
    ['film',uiString('편지로 만든 포스터와 영상'),uiString('편지 탭에서 한 줄씩 편지 영상 만들기를 누르세요. 원곡 타이밍은 읽기 설정을 따라요. 이미지에서는 화살표로 담을 문장만 골라요.')],
    ['bookmark',uiString('받은 음악 편지 모으기'),uiString('받은 링크 위쪽의 책갈피를 누르세요. 이 브라우저의 받은 편지함에 보관돼요. 메뉴나 내 레코드에서 찾거나 지울 수 있어요.')],
    ['photo',uiString('한 장을 커버로'),uiString('사진을 고르거나 내 사진을 올려 보세요. 사진 조정에서 밝은 하늘에 글자를 놓을 여백을 만들 수 있어요.')],
    ['tiles',uiString('사진 여러 장을 한 표지에'),uiString('콜라주에서 사진을 두 장부터 네 장까지 골라 보세요. 칸을 누르고 사진을 끌거나 두 손가락으로 확대해요. 내 사진이 있으면 음악 엽서 파일로 보내세요.')],
    ['music',uiString('누르면 재생, 돌리면 탐색'),uiString('레코드를 잡고 돌려 노래의 원하는 부분으로 이동하세요. 음악 탭에서 곡을 고른 뒤 목소리를 녹음하면 그 곡을 배경으로 넣을 수 있어요.')],
    ['mail',uiString('뒤집으면 편지'),uiString('편지 탭에서 이름과 본문을 바꾸세요. 앨범을 누르거나 A와 B를 선택하면 앞뒷면을 볼 수 있어요.')],
    ['play',uiString('음악과 함께 한 줄씩'),uiString('편지 탭에서 노래에 맞춰 읽기를 켜세요. 자동으로 나눈 줄을 듣고 싶은 순간에 맞춘 뒤 헤드폰을 눌러 감상실에서 확인해 보세요.')],
    ['pen',uiString('손으로 꾸미기'),uiString('커버에서 스티커를 붙이고 두 손가락으로 크기와 각도를 바꿔 보세요. 편지에서 크게 쓰기를 열거나 손그림 우표를 그릴 수 있어요.')],
    ['gift',uiString('열기 전에 보이는 한마디'),uiString('선물 포장에서 색과 봉인을 골라요. 봉투에 쓴 말도 링크에 담겨요. 받는 사람은 봉투를 눌러 조용히 열거나 음악과 함께 열 수 있어요.')],
    ['library',uiString('보관함에서 다시 찾기'),uiString('제목이나 곡 이름으로 검색하고 재생 버튼으로 미리 들어 보세요. 휴지통에 넣은 레코드는 영구 삭제하기 전까지 이 브라우저에서 복구할 수 있어요.')],
    ['link',uiString('링크로 답장하기'),uiString('기본 커버와 음악으로 만든 링크를 열고 답장을 누르세요. 답장 링크를 복사하거나 직접 공유하면 돼요. 주소를 아는 사람은 누구나 편지를 읽을 수 있어요.')],
    ['share',uiString('내보내기로 선물'),uiString('음악 엽서 파일은 브라우저로 열면 사진과 편지, 음악을 함께 즐길 수 있어요. SNS에는 이미지나 짧은 영상으로 남겨 보세요.')]
  ];
  showDialog(uiString('레코드레터 사용법'),'<button class="primary wide" data-do="tutorial">'+icon('mail')+uiString('첫 편지 따라 하기</button><div class="guide">')+steps.map(([ic,title,body])=>'<section><i>'+icon(ic)+'</i><div><h3>'+title+'</h3><p>'+body+'</p></div></section>').join('')+'</div>'+
  uiString('<div class="help-key"><kbd>Space</kbd> 재생 <kbd>F</kbd> 뒤집기 <kbd>Ctrl S</kbd> 저장 <kbd>Ctrl Z</kbd> 취소</div>')+
  uiString('<details><summary>저장 위치와 개인정보<span class="end">')+icon('chevronDown')+uiString('</span></summary><p class="note">완성한 레코드는 상단 저장 버튼으로 보관하세요. 보관함에서 열어 수정하고 저장하면 같은 레코드가 갱신됩니다. 별도로 남기려면 내 레코드에서 현재 작업 복사를 누르세요.</p><p class="note">편집 중인 작업 하나와 보관함은 이 기기의 브라우저 저장소에 남습니다. 브라우저 데이터 삭제, 비공개 창 종료, 실행 경로 변경으로 사라지거나 다르게 보일 수 있어요. 내 레코드에서 작업 파일을 따로 저장하면 다른 기기에서도 다시 편집할 수 있습니다.</p><p class="note">선물 링크를 만들면 선택한 사진·음성과 편지를 기기에서 암호화해 Cloudflare에 임시 보관해요. 링크를 가진 사람은 열고 저장할 수 있어요. 보낸 링크는 이 브라우저에서 회수할 수 있어요. 작업 파일에는 자르기 전 사진 영역도 포함됩니다.</p></details>')+
  uiString('<details><summary>제작 정보와 글꼴 라이선스<span class="end">')+icon('chevronDown')+uiString('</span></summary><p class="note">기본 커버는 image_gen으로 만든 가상 사진이며 음악은 Sound로 만든 오리지널 연주곡입니다. 직접 넣은 음원과 사진은 이용 가능한 범위에서만 공유하세요.</p><pre id="notices"></pre></details>')+
  uiString('<button class="dark wide close-guide" data-do="close">계속 만들기</button>'),'guides');
  $('notices').textContent=$('fontLicenses')?.content.textContent||'';
}


// Public Roky Studio links. External commerce is opt-in by distribution channel.
const studioConfig={
  home:'https://mcroky.github.io/roky-studio/',
  coffee:'https://buymeacoffee.com/roky.studio',
  ebooks:'https://litt.ly/roky.studio',
  account:'3333071025774',
  commerce:document.documentElement.dataset.channel==='web',
  version:'1.7.0', released:'2027.01.02'
};
function studioMenu(){
  const c=studioConfig;
  const commerce=c.commerce?
    '<a data-web-only-commerce href="'+c.ebooks+uiString('" target="_blank" rel="noopener noreferrer" aria-label="로키스튜디오 전자책 새 탭에서 열기">전자책 ')+icon('exit')+'</a>':'';
  const support=c.commerce?'<button class="support-launch" data-do="support" data-web-only-commerce>'+icon('heart')+uiString('더 좋은 앱을 위한 후원</button>'):'';
  showDialog(uiString('레코드레터 메뉴'),
    '<div class="now-card"><canvas id="menuArtwork" width="264" height="172"></canvas><div><strong id="menuName"></strong><small id="menuTrack"></small></div></div>'+
    uiString('<nav class="quick-nav" aria-label="작업 메뉴">')+
    '<button data-do="tutorial">'+icon('mail')+uiString('첫 편지 따라 하기</button>')+
    '<button data-do="hearts">'+icon('heart')+uiString('마음으로 시작</button><button data-do="memories">')+icon('library')+uiString('추억 앨범</button>')+
    '<button data-do="editions">'+icon('layers')+uiString('테마 모음</button>')+
    '<button data-do="tools">'+icon('toolkit')+uiString('빠른 도구</button>')+
    '<button data-do="prints">'+icon('printer')+uiString('인화소</button>')+
    '<button data-do="library">'+icon('library')+uiString('내 레코드</button>')+
    '<button data-do="inbox">'+icon('mail')+uiString('받은 편지함</button>')+
    (sealAvailable()?'<button data-do="sent">'+icon('link')+uiString('보낸 링크</button>'):'')+
    '<a id="studioExample" href="#bloom" target="_blank" rel="noopener noreferrer">'+icon('film')+uiString('예시 편지 보기</a>')+
    '<button data-do="help">'+icon('help')+uiString('사용 방법</button>')+
    '<button data-do="updates">'+icon('clock')+uiString('업데이트 내역</button></nav>')+
    '<nav class="studio-nav" aria-label="Roky Studio">'+
    '<a href="'+c.home+'">'+icon('arrowLeft')+uiString('Roky Studio로 돌아가기</a>')+
    '<a href="'+c.home+uiString('#feedback" target="_blank" rel="noopener noreferrer" aria-label="개선 의견 보내기 새 탭에서 열기">')+icon('mail')+uiString('개선 의견 보내기 ')+icon('exit')+'</a>'+offlineOption()+support+'</nav>'+
    uiString('<nav class="network-nav" aria-label="Roky Studio 소셜 계정">')+
    uiString('<a href="https://x.com/loki60542" target="_blank" rel="me noopener noreferrer" aria-label="X @loki60542 새 탭에서 열기">X ')+icon('exit')+'</a>'+
    uiString('<a href="https://www.threads.com/@loki60542" target="_blank" rel="me noopener noreferrer" aria-label="Threads @loki60542 새 탭에서 열기">Threads ')+icon('exit')+'</a>'+commerce+'</nav>','studio-menu');
  refreshOffline();
  $('menuName').textContent=state().title||uiString('제목 없는 레코드');
  $('menuTrack').textContent=currentSong(state()).name;
  const ctx=$('menuArtwork').getContext('2d');
  ctx.imageSmoothingQuality='high';
  ctx.drawImage($('disc'),96,3,166,166);
  ctx.drawImage($('shine'),96,3,166,166);
  ctx.drawImage($('cover'),1,1,170,170);
}
function updates(){
  showDialog(uiString('업데이트 내역'),
    '<article class="release"><time>'+studioConfig.released+'</time><b>v'+studioConfig.version+'</b>'+
    uiString('<h3>내 첫 편지에 어울리는 음악</h3><ul>')+
    uiString('<li>다양한 연주곡을 분위기로 고르고 곡명과 장르로 검색해요.</li>')+
    uiString('<li>첫 편지 따라 하기에서 글을 쓰고 음악을 고른 뒤 카카오톡으로 보낼 링크를 복사해요.</li></ul></article>')+
    '<article class="release"><time>2027.01.01</time><b>v1.6.0</b>'+
    uiString('<h3>마음이 도착하는 순간</h3><ul>')+
    uiString('<li>여섯 가지 마음 중 하나를 고르고 추억 한 줄로 편지를 시작해요.</li>')+
    uiString('<li>봉투를 열면 사진과 편지가 한 편의 영화처럼 이어져요.</li>')+
    uiString('<li>노래가 끝난 뒤 들려줄 목소리를 비밀 트랙에 남겨요.</li>')+
    uiString('<li>추억 앨범에서 사람별로 주고받은 편지를 꺼내 봐요.</li>')+
    uiString('<li>타임캡슐로 편지를 열 수 있는 날과 시간을 정해요.</li></ul></article>')+
    '<article class="release"><time>2027.01.01</time><b>v1.5.0</b>'+
    uiString('<h3>사진과 목소리를 링크 하나로</h3><ul><li>내보내기에서 선물 링크를 만들어 카카오톡에 보내세요. 메뉴의 보낸 링크에서 복사하거나 회수할 수 있어요.</li></ul></article>')+
    '<article class="release"><time>2027.01.01</time><b>v1.4.0</b>'+
    uiString('<h3>사진에 음악을 얹어 필름 편지로</h3><ul>')+
    uiString('<li>화면 아래 도구에서 자주 쓰는 기능 네 개를 고정하고 작업대 색을 골라 보세요.</li>')+
    uiString('<li>커버 위로 꽃비가 내리거나 반딧불이 날도록 움직임과 양을 정해 보세요.</li>')+
    uiString('<li>사진 여섯 장까지 한마디씩 적어 음악에 맞춰 넘기고 영상으로 저장하세요.</li>')+
    uiString('<li>사운드 스튜디오에서 여섯 가지 음색을 원본과 비교하고 WAV로 저장할 수 있어요.</li>')+
    uiString('<li>인화소에서 접는 카드와 입장권, 사진을 A4로 만들고 편지 QR을 넣어 보세요.</li></ul></article>')+
    '<article class="release"><time>2027.01.01</time><b>v1.3.0</b>'+
    uiString('<h3>세 곡을 잇고, 한 줄씩 건네요</h3><ul>')+
    uiString('<li>여덟 가지 커버를 옆으로 넘기고 꾹 눌러 원본과 비교하세요.</li>')+
    uiString('<li>LP에 오로라나 마블 무늬를 입히고 가운데에 사진이나 이름을 넣어 보세요.</li>')+
    uiString('<li>믹스테이프에 두세 곡을 이어 붙이고 곡이 바뀌는 부분만 먼저 들어 보세요.</li>')+
    uiString('<li>편지 한 줄을 포스터에 넣거나 음악에 맞춰 문장이 바뀌는 영상을 만들 수 있어요.</li>')+
    uiString('<li>받은 링크의 책갈피를 누르면 받은 편지함에서 다시 찾아 읽을 수 있어요.</li></ul></article>')+
    '<article class="release"><time>2027.01.01</time><b>v1.2.0</b>'+
    uiString('<h3>노래에 맞춰 한 줄씩 열리는 편지</h3><ul>')+
    uiString('<li>헤드폰을 눌러 감상실을 열고 턴테이블과 커버, 편지를 오가며 들어 보세요.</li>')+
    uiString('<li>사진을 네 장까지 골라 한 장의 커버로 만들고 손끝으로 구도를 맞출 수 있어요.</li>')+
    uiString('<li>노래를 들으며 다음 줄이 나올 순간을 짚어 보세요. 자동으로 맞춰도 돼요.</li>')+
    uiString('<li>내 레코드에서 곡을 미리 듣고, 좋아요로 모아 보고, 휴지통에서 복구할 수 있어요.</li>')+
    uiString('<li>봉투 색과 봉인 스티커를 고르고 열기 전에 보일 한마디를 남겨 보세요.</li></ul></article>')+
    '<article class="release"><time>2026.12.31</time><b>v1.1.0</b>'+
    uiString('<h3>손끝으로 꾸미고, 음악으로 답장해요</h3><ul>')+
    uiString('<li>휴대폰 아래쪽에서 편집 탭을 바꾸고 앨범을 옆으로 쓸어 뒤집어 보세요.</li>')+
    uiString('<li>커버에 스티커를 붙이고 두 손가락으로 돌리거나 크기를 바꿔 보세요.</li>')+
    uiString('<li>녹음을 잠시 멈췄다가 이어서 녹음하고, 말하는 동안 반주를 자동으로 낮출 수 있어요.</li>')+
    uiString('<li>큰 화면에서 편지를 쓰고 직접 그린 우표를 붙여 보세요.</li>')+
    uiString('<li>QR을 티켓, 세로 스토리, 정사각형으로 저장하고 받은 링크에서 음악 답장을 만들 수 있어요.</li></ul></article>')+
    '<article class="release"><time>2026.12.31</time><b>v1.0.0</b>'+
    uiString('<h3>레코드레터 첫 공개</h3><ul>')+
    uiString('<li>사진과 음악을 고르고 레코드 뒷면에 편지를 쓸 수 있어요.</li>')+
    uiString('<li>직접 녹음한 목소리와 배경 음악을 섞어 보세요.</li>')+
    uiString('<li>표지의 제목 위치와 크기, 음악의 시작과 끝을 조정할 수 있어요.</li>')+
    uiString('<li>기본 사진과 음악을 사용하면 편지를 링크와 QR로 건넬 수 있어요.</li>')+
    uiString('<li>음악 엽서, 이미지, 세로 영상으로 내보낼 수 있어요.</li></ul></article>')+
    '<button class="light wide" data-do="menu">'+icon('arrowLeft')+uiString('메뉴로 돌아가기</button>'),'compact');
}
async function copyField(field,feedback,success,fallback){
  try{
    await navigator.clipboard.writeText(field.value);
    feedback.classList.remove('manual');
    feedback.textContent=success;
    return true;
  }catch{
    field.focus();field.select();field.setSelectionRange(0,field.value.length);
    feedback.classList.add('manual');
    feedback.textContent=fallback;
    return false;
  }
}
function supportOptions(){
  if(!studioConfig.commerce)return;
  showDialog(uiString('더 좋은 앱을 위한 후원'),
    uiString('<p class="copy">자율 후원은 누구나 쓸 수 있는 생활 도구를 만들고 꾸준히 관리하는 데 쓰입니다. 모든 기능은 후원 없이 사용할 수 있어요.</p>')+
    uiString('<a class="dark wide coffee-link" data-web-only-commerce target="_blank" rel="noopener noreferrer" aria-label="Buy Me a Coffee로 후원 새 탭에서 열기" href="')+studioConfig.coffee+uiString('">Buy Me a Coffee로 후원 ')+icon('exit')+'</a>'+
    uiString('<div class="transfer" data-web-only-commerce><label for="supportNumber">카카오뱅크</label><input id="supportNumber" readonly type="text" value="')+studioConfig.account+'">'+
    '<button class="light wide" data-action="copyNumber">'+icon('copy')+uiString('계좌번호 복사</button>')+
    uiString('<p id="copyResult" class="note" role="status">번호를 복사해도 송금되지 않아요.</p></div>')+
    '<button class="plain wide" data-do="menu">'+icon('arrowLeft')+uiString('메뉴로 돌아가기</button>'),'compact',async action=>{
      if(action==='copyNumber')await copyField($('supportNumber'),$('copyResult'),uiString('계좌번호를 복사했습니다.'),uiString('계좌번호를 직접 선택해 복사해주세요.'));
    });
}


// Install only when requested. The worker only handles the static release
// allowlist in this app's scope, never projects or personal media.
let offlineTask=null;
// In-app browsers can expose the property but throw when it is accessed.
const offlineSW=(()=>{try{return navigator.serviceWorker}catch{return null}})();
function offlineOption(){
  if(!media.thumbs||!offlineSW||!window.isSecureContext)return '';
  return '<button id="offlineButton" data-do="offline">'+icon('download')+uiString('<span>오프라인 사용 준비</span></button>');
}
function refreshOffline(){
  const button=$('offlineButton');
  if(!button)return;
  const owned=offlineSW.controller?.scriptURL===new URL('sw.js',location.href).href;
  button.disabled=owned||!!offlineTask;
  button.querySelector('span').textContent=owned?uiString('오프라인 사용 가능'):offlineTask?uiString('오프라인 파일 준비 중…'):uiString('오프라인 사용 준비');
  button.classList.toggle('offline-ready',owned);
}
async function prepareOffline(){
  if(!media.thumbs||offlineTask||!offlineSW)return;
  const run=async ()=>{
    const reg=await offlineSW.register('./sw.js',{scope:'./',updateViaCache:'none'});
    const worker=reg.installing||reg.waiting||reg.active;
    if(!worker)throw Error('worker');
    if(worker.state!=='activated')await new Promise((resolve,reject)=>{
      const finished=()=>{
        if(worker.state==='activated'||worker.state==='redundant'){
          worker.removeEventListener('statechange',finished);
          worker.state==='activated'?resolve():reject(Error('install'));
        }
      };
      worker.addEventListener('statechange',finished);
      finished();
    });
  };
  offlineTask=run();refreshOffline();
  try{
    await offlineTask;
    if(!modal.open)toast(uiString('오프라인 사용 가능'));
  }catch{
    throw fail(uiString('오프라인 준비를 마치지 못했어요. 연결 상태와 저장 공간을 확인해 주세요.'));
  }finally{offlineTask=null;refreshOffline()}
}
if(offlineSW&&media.thumbs)offlineSW.addEventListener('controllerchange',refreshOffline);


function editions(today=new Date()) {
  const year=today.getFullYear()+(today.getMonth()>=9?1:0);
  return [
    {key:'year',theme:5,label:uiString('새해 인사'),title:'Hello, '+year,caption:uiString('우리의 새로운 첫 장'),font:'serif',ink:'#3a211f',letterFont:'serif',message:ideas[0][2],to:uiString('새해를 맞는 너')},
    {key:'birthday',theme:1,label:uiString('생일 축하'),title:'Happy Birthday',caption:uiString('세상에서 가장 반가운 오늘'),font:'script',letterFont:'pen',message:ideas[1][2],to:uiString('오늘의 주인공')},
    {key:'friend',theme:2,label:uiString('오래된 친구'),title:uiString('우리 같은 사이'),caption:uiString('길을 잃어도 웃을 수 있는'),font:'note',letterFont:'pen',message:ideas[5][2],to:uiString('나의 오랜 친구')},
    {key:'break',theme:3,label:uiString('따뜻한 응원'),title:'Slow Down',caption:uiString('오늘 하루도 애썼어'),font:'serif',letterFont:'serif',message:ideas[3][2],to:uiString('애쓴 너에게')},
    {key:'love',theme:4,label:uiString('마음 고백'),title:uiString('너를 생각한 밤'),caption:uiString('자꾸만 네가 듣고 싶어'),font:'note',letterFont:'serif',message:ideas[4][2],to:uiString('내가 좋아하는 너')},
    {key:'sea',theme:0,label:uiString('여름 안부'),title:themes[0].title,caption:themes[0].caption,font:'script',letterFont:'serif',message:defaults().message,to:defaults().to}
  ];
}
function editionState(e,content=true){
  const t=themes[e.theme];
  const design={...applyTheme(defaults(),t),title:e.title,caption:e.caption,ink:e.ink||t.ink,
    layout:'full',position:'top',decor:true,font:e.font};
  return content?{...design,letterFont:e.letterFont,stamp:true,message:e.message,to:e.to}:design;
}
function chooseEdition(){
  const items=editions();
  let selected=items[0];
  const buttons=items.map(e=>'<button class="collection-item" data-action="pick" data-id="'+e.key+'"><canvas width="344" height="344"></canvas><span>'+e.label+'</span><i>'+icon('check')+'</i></button>').join('');
  const html=uiString('<p class="note">커버 디자인과 제목, 한 줄 문구, 음악을 함께 바꿔요.</p>')+
    '<div class="collection-grid">'+buttons+'</div>'+
    '<div class="collection-detail"><div class="flex"><span class="collection-track">'+icon('music')+uiString('<strong id="editionSong"></strong></span><button class="textbtn" id="trySong" data-action="listen">미리 듣기</button></div>')+
    uiString('<label class="toggle">받는 사람과 편지 본문도 예시로 바꾸기<input type="checkbox" role="switch" id="useText"></label>')+
    '<div id="editionLetter" hidden></div></div>'+
    uiString('<div class="button-row"><button class="light" data-do="close">취소</button><button class="primary" data-action="use">이 테마 적용</button></div>');
  player.pause();
  let audio=null;
  function stop(){
    if(audio){audio.pause();audio.removeAttribute('src');audio=null}
    if($('trySong'))$('trySong').textContent=uiString('미리 듣기');
  }
  function select(item){
    stop();selected=item;
    $$('.collection-item',modalBody).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===item.key)));
    $('editionSong').textContent=themes[item.theme].track;
    $('editionLetter').textContent='To. '+item.to+'\n\n'+item.message;
  }
  async function action(key,b){
    if(key==='pick'){select(items.find(it=>it.key===b.dataset.id));return}
    if(key==='listen'){
      if(audio){stop();return}
      const song=new Audio(media.music[themes[selected.theme].song]);
      audio=song;song.volume=player.volume;song.muted=player.muted;
      song.onended=stop;
      $('trySong').textContent=uiString('듣기 중지');
      try{await song.play()}catch(e){if(audio===song){stop();throw fail(uiString('이 환경에서는 미리 들을 수 없어요. Chrome이나 Edge로 열어 주세요.'))}}
    }
    if(key==='use'){
      const use=$('useText').checked;
      change(editionState(selected,use));
      closeDialog();switchTab('cover');
      window.scrollTo({top:0,behavior:animates()?'smooth':'instant'});
      toast(selected.label+uiString(' 테마를 적용했어요.'));
    }
  }
  showDialog(uiString('테마 모음'),html,'collection',action,stop);
  select(selected);
  $('useText').onchange=e=>{$('editionLetter').hidden=!e.target.checked};
  const slot=$$('.collection-item canvas',modalBody);
  items.forEach(async (item,i)=>{
    const s={...defaults(),...editionState(item),date:state().date,showDate:state().showDate};
    const img=await picture(s);
    if(!slot[i].isConnected)return;
    paintCover(slot[i],img,s);
  });
}


let giftCache=null;
function canvasImage(source, size, type='image/jpeg', quality=.92) {
  const c=canvasOf(size);
  const g=c.getContext('2d');
  g.imageSmoothingQuality='high';g.drawImage(source,0,0,size,size);
  return c.toDataURL(type,quality);
}
async function giftHTML(){
  await rendered();
  const s=state();
  if(giftCache?.state===s)return giftCache.html;
  const html=await composeGift(s,$);
  giftCache={state:s,html};
  return html;
}
async function composeGift(s,art){
  const audio=currentSong(s);
  const [,paper,ink,accent]=papers[s.paper];
  const controls='<span class="playIcon">'+icon('play')+uiString('</span><span class="playIcon">재생</span><span class="pauseIcon">')+icon('pause')+uiString('</span><span class="pauseIcon">일시 정지</span>');
  // The template is replaced once. No user-supplied string is placed in script or CSS.
  const parcel=s.envelope?s:s.cinema?{...s,envelope:{color:0,seal:0,note:s.caption}}:null;
  const tokens={
    CINEMA:s.cinema?'true':'false',WORDS:cueMarkup({...s,cues:[]}),
    VOICE:s.coda?'<audio id="voice" preload="metadata" src="'+esc(s.coda.url)+'"></audio>':'',
    BACK:icon('prev'),NEXT:icon('next'),MOVIE:icon('film'),
    ...await reelGift(s),
    LISTENHINT:esc(s.limitedPlayback?uiString('이 브라우저에서는 편집한 소리를 재생할 수 없어 원곡으로 열었어요.'):uiString('앨범을 누르면 뒷면을 볼 수 있어요.')),
    WEATHER:s.weather?drawWeather.toString()+'\n'+weatherLayer.toString()+'\nweatherLayer(get("weather"),'+JSON.stringify(s.weather)+',()=>get("flip").getAttribute("aria-pressed")==="false");':'',
    CLOUD:s.weather?'<canvas id="weather" width="800" height="800" aria-hidden="true"></canvas>':'',
    SCRUB:discGesture.toString(),
    CHAPTERS:tapeChapters(s),FADE:s.tape?.fade||0,
    CUES:cueMarkup(s),PULSE:icon('pulse'),FOLLOW:followCues.toString(),
    OPENING:parcel?openingView(parcel,art('cover')):'',WRAPSTYLE:parcel?envelopeStyle:'',HIDE:parcel?'hidden':'',
    MARK:document.querySelector('link[rel=icon]').href,
    DESK:artwork(s.photo).bg, PAPER:paper, INK:ink, ACCENT:accent,
    TITLE:esc(s.title||uiString('음악 엽서')), BODY:esc(s.message), DATE:esc(dateText(s.date)),
    TO:esc(s.to.trim()||uiString('너에게')), FROM:esc(s.from.trim()||uiString('나')),
    SONG:esc(audio.name),AUDIO:esc(await embedAudio(audio.url)),DURATION:audio.duration,TIME:clock(Math.round(audio.duration)),
    CONTROLS:controls,MAIL:icon('mail'),CLOSE:icon('x'),
    STAMP:s.stamp&&s.stampArt?.length?'<img class="gift-stamp" src="'+stampSquare(s.stampArt).toDataURL()+uiString('" alt="손그림 우표">'):'',
    COVER:canvasImage(art('cover'),1344),LETTER:canvasImage(art('letter'),1344,'image/jpeg',.96),
    VINYL:canvasImage(art('disc'),880,'image/webp',.91),SHINE:canvasImage(art('shine'),620,'image/png')
  };
  const html=recipientText().replace(/@@([A-Z]+)@@/g,(_,key)=>{
    if(!(key in tokens))throw new Error('Unknown gift token '+key);
    return String(tokens[key]);
  });
  return html;
}
async function previewGift(){
  player.pause();
  const html=await giftHTML();
  const fromExport=modal.open&&modal.classList.contains('export-view');
  let frame;
  function receive(event){
    if(event.source===frame?.contentWindow&&event.data==='recordletter:close')closeDialog();
  }
  function dispose(){
    window.removeEventListener('message',receive);
    frame?.remove();
  }
  showDialog(uiString('받는 화면 미리보기'),uiString('<iframe title="음악 엽서" sandbox="allow-scripts" id="giftPreview"></iframe><div class="gift-toolbar"><button class="light" data-action="back">')+(fromExport?uiString('이전'):uiString('계속 편집'))+'</button><button class="primary" data-action="gift">'+icon('download')+uiString('음악 엽서 저장</button></div>'),
    'gift-view',async action=>{
      if(action==='back'){if(fromExport)await exportOptions();else closeDialog()}
      if(action==='gift')downloadGift(html);
    },dispose);
  frame=$('giftPreview');
  window.addEventListener('message',receive);
  frame.srcdoc=html;
}
function downloadGift(html){
  download(new Blob([html],{type:'text/html;charset=utf-8'}), filename(state().title)+uiString(' - 음악 엽서.html'));
}


const formats = translatedCatalog(()=>({
  feed:{name:uiString('피드'),w:1080,h:1350,ratio:'4:5',top:135,y:264,size:598,song:1020,genre:1088,wave:1218},
  story:{name:uiString('스토리'),w:1080,h:1920,ratio:'9:16',top:280,y:485,size:604,song:1290,genre:1366,wave:1550},
  square:{name:uiString('정사각형'),w:1080,h:1080,ratio:'1:1',top:92,y:178,size:544,song:845,genre:906,wave:993},
  cover:{name:uiString('커버만'),w:1400,h:1400,ratio:'1:1'},
  letter:{name:uiString('편지만'),w:1400,h:1400,ratio:'1:1'}
}));
function smooth(x){
  const k=clamp(x,0,1);return k*k*(3-2*k);
}
function makeBackdrop(format,look,s) {
  const {w,h,top}=format;
  const bg=canvasOf(w,h),g=bg.getContext('2d');
  const dark=look==='night';
  const ink=dark?'#fff8ef':'#24221f';
  const accent=dark?'#ffe1ab':'#ea4d2d';
  const wall=artwork(s.photo).bg;
  const gl=g.createLinearGradient(0,0,w,h);
  gl.addColorStop(0,dark?'#13243a':look==='paper'?'#fffbf4':'#fcf6ef');
  gl.addColorStop(1,dark?'#342425':look==='paper'?'#ede4d2':wall);
  g.fillStyle=gl;g.fillRect(0,0,w,h);
  if(look!=='paper') {
    // Downsample first for a soft, photo-specific wash even on browsers without CanvasFilter.
    const wash=canvasOf(7,8);
    wash.getContext('2d').drawImage(cachedCrop,0,0,7,8);
    g.save();g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
    g.globalAlpha=dark?.84:.24;
    g.drawImage(wash,-300,-300,w+600,h+600);
    g.globalAlpha=1;
    const falloff=g.createLinearGradient(0,0,0,h);
    if(dark){
      falloff.addColorStop(0,'#14162798');falloff.addColorStop(.4,'#0f0e1266');falloff.addColorStop(1,'#090811db');
    }else{
      falloff.addColorStop(0,'#fffaf439');falloff.addColorStop(1,'#fffdfa4a');
    }
    g.fillStyle=falloff;g.fillRect(0,0,w,h);g.restore();
  }
  g.save();
  g.globalAlpha=dark?.09:.054;g.globalCompositeOperation=dark?'soft-light':'multiply';
  g.fillStyle=g.createPattern(grain(),'repeat');g.fillRect(0,0,w,h);g.restore();
  g.textBaseline='middle';g.fillStyle=ink;
  g.font='800 italic 43px Brand,Georgia,serif';g.textAlign='left';
  g.drawImage(document.querySelector('.brand img'),83,top-27,52,52);
  g.fillText('Record Letter',147,top);
  g.font='650 22px Grotesk,sans-serif';
  if('letterSpacing'in g)g.letterSpacing='2px';
  g.textAlign='right';g.fillText(s.showDate?dateText(s.date):'STEREO   /   33 RPM',997,top+2);
  return {bg,dark,ink,accent};
}
function shadowShape(g,x,y,size,circular,b,offset,alpha) {
  g.save();
  g.shadowColor='rgba(21,13,7,'+alpha+')';g.shadowBlur=b;g.shadowOffsetY=offset;
  g.fillStyle='#2d221a';
  if(circular)ring(g,x+size/2,y+size/2,size/2-1,'#231e19');
  else g.fillRect(x+1,y+1,size-2,size-2);
  g.restore();
}
function posterRenderer(opts,scale=1) {
  const s=state(), track=currentSong(s);
  if(opts.mode==='movie'&&opts.slides&&s.reel)return filmMovie(opts,scale,s,track);
  const verse=opts.verse&&s.message.trim()&&['story','square','feed'].includes(opts.format)?verseSheet(opts,s,track):null;
  const f=verse?verse.layout:formats[opts.format],{w,h,y,size,song,genre,wave}=f;
  const canvas=canvasOf(Math.round(w*scale),Math.round(h*scale)),g=canvas.getContext('2d',{alpha:false});
  g.scale(scale,scale);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  if(opts.format==='letter'||opts.format==='cover'){
    g.drawImage($(opts.format),0,0,w,h);
    if(opts.format==='cover')drawWeather(g,w,s.weather,0);
    return {canvas,draw:()=>canvas};
  }
  // Resample static artwork once so every animation frame only moves small surfaces.
  function scaled(source,width,height=width){
    const c=canvasOf(Math.round(width*scale),Math.round(height*scale));
    const ctx=c.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(source,0,0,c.width,c.height);
    return c;
  }
  const {bg,ink,accent}=makeBackdrop(f,opts.look,s);
  if(verse)verse.mount(bg,ink,accent);
  const wall=scale===1?bg:scaled(bg,w,h);
  const diameter=size*.97;
  const disc=scaled($('disc'),diameter),shine=scaled($('shine'),diameter);
  const front=scaled($('cover'),size),rear=opts.turn?scaled($('letter'),size*1.115):null;
  g.imageSmoothingQuality='low';
  const start=opts.start||0, seconds=opts.seconds||track.duration;
  const clippedPeaks=Array.from({length:98},(_,i)=>{
    const point=(start+seconds*(i/98))/track.duration;
    return track.peaks[clamp(Math.floor(point*track.peaks.length),0,track.peaks.length-1)]/100;
  });
  const sx=(w-1.55*size)/2,dx=sx+size*.58;
  const shadow=canvasOf(Math.ceil((diameter+320)*scale));
  const sg=shadow.getContext('2d');sg.scale(scale,scale);
  const sleeveShadow=canvasOf(Math.ceil((size+320)*scale));
  const sh=sleeveShadow.getContext('2d');sh.scale(scale,scale);
  for(const [b,off,a] of [[60,47,.26],[18,11,.27],[5,2,.32]]){
    shadowShape(sg,160,160,diameter,true,b*scale,off*scale,a);
    shadowShape(sh,160,160,size,false,b*scale,off*scale,a);
  }
  function draw(t=0,animated=false) {
    const progress=animated?clamp(t/seconds,0,1):0;
    const back=opts.turn?animated?smooth((t-seconds*.48)/Math.min(.85,seconds*.16)):1:0;
    const visible=back>.5;
    const x=sx+back*size*.275;
    const center=y+size*.5;
    const reveal=animated&&!verse?smooth(t/.95):1;
    const diskCenter=dx+size*(.485-.235*(1-reveal)-back*.275);
    const scaleX=Math.max(.005,Math.abs(Math.cos(back*Math.PI)));
    const zoom=1+.115*back;
    const bw=size*scaleX*zoom,bh=size*zoom;
    g.drawImage(wall,0,0,w,h);
    g.drawImage(shadow,diskCenter-diameter/2-160,center-diameter/2-160,diameter+320,diameter+320);
    g.save();g.translate(diskCenter,center);
    if(animated)g.rotate(t*Math.PI*2/5.6);
    g.drawImage(disc,-diameter/2,-diameter/2,diameter,diameter);g.restore();
    g.drawImage(shine,diskCenter-diameter/2,center-diameter/2,diameter,diameter);
    g.save();g.translate(x+size/2,center);g.scale(scaleX*zoom,zoom);
    g.drawImage(sleeveShadow,-size/2-160,-size/2-160,size+320,size+320);g.restore();
    const left=x+(size-bw)/2;
    g.drawImage(visible?rear:front,left,center-bh/2,bw,bh);
    if(!visible&&s.weather){g.save();g.translate(left,center-bh/2);g.scale(bw/bh,1);drawWeather(g,bh,s.weather,t);g.restore()}
    const spine=g.createLinearGradient(left,0,left+bw*.022,0);
    spine.addColorStop(0,'#27130030');spine.addColorStop(.32,'#ffffff29');spine.addColorStop(.6,'#0002');spine.addColorStop(1,'#0000');
    g.fillStyle=spine;g.fillRect(left,center-bh/2,bw*.022,bh);
    if(verse)verse.print(g,t,animated);
    else{
    g.save();
    g.textAlign='center';g.textBaseline='middle';g.fillStyle=ink;
    const a=visible?'To. '+(s.to.trim()||uiString('너에게')):track.name;
    const b=visible?'From. '+(s.from.trim()||uiString('나')):track.genre;
    g.globalAlpha=.38+.62*scaleX;
    textFits(g,a,900,64,'Grotesk,Pretendard,sans-serif','700');g.fillText(a,540,song);
    g.globalAlpha*=.78;
    textFits(g,b,850,31,'Grotesk,Pretendard,sans-serif','500');g.fillText(b,540,genre);
    g.restore();
    }
    const step=730/clippedPeaks.length;
    g.save();g.lineCap='round';g.lineWidth=4.1;
    for(let i=0;i<clippedPeaks.length;i++) {
      const frac=i/clippedPeaks.length;
      const amplitude=clippedPeaks[i]*(animated?.88+.14*Math.sin(i*.22-t*4):1);
      const bar=Math.max(.4,amplitude*31);
      const x1=175+step*i+step/2;
      g.strokeStyle=animated&&frac<=progress?accent:ink;g.globalAlpha=animated&&frac>progress?.4:.84;
      g.beginPath();g.moveTo(x1,wave-bar);g.lineTo(x1,wave+bar);g.stroke();
    }
    g.restore();g.save();g.fillStyle=ink;g.textBaseline='middle';
    g.font='550 24px Grotesk,sans-serif';g.textAlign='left';
    g.fillText(animated?clock(t):'SIDE A',83,wave);
    g.textAlign='right';g.fillText(clock(Math.round(seconds)),997,wave);g.restore();
    return canvas;
  }
  return {canvas,draw,verse};
}


const FPS=24, audioRate=48000;
const audioOptions={codec:'mp4a.40.2',numberOfChannels:2,sampleRate:audioRate,bitrate:160000};
function videoOptions(w,h) {
  return {codec:'avc1.420028',width:w,height:h,bitrate:Math.round(w*h*3.1),
    framerate:FPS,latencyMode:'realtime',avc:{format:'avc'}};
}
function liveVideoType(){
  if(!HTMLCanvasElement.prototype.captureStream || !window.MediaRecorder || !window.AudioContext)return '';
  return ['video/mp4;codecs=avc1.420028,mp4a.40.2','video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus'].find(t=>MediaRecorder.isTypeSupported(t))||'';
}
async function canMux(w=1080,h=1920) {
  if(!window.VideoEncoder || !window.AudioEncoder || !window.AudioData || !window.VideoFrame)return false;
  try{
    const [video,audio]=await Promise.all([
      VideoEncoder.isConfigSupported(videoOptions(w,h)),AudioEncoder.isConfigSupported(audioOptions)
    ]);
    return video.supported&&audio.supported;
  }catch{return false}
}
async function movieCapabilities() {
  const native=await canMux();
  const fallback=liveVideoType();
  return {native,fallback,ext:native||fallback.startsWith('video/mp4')?'mp4':fallback?'webm':''};
}
async function excerpt(opts){
  const src=await decodeAudio(await audioBytes(currentSong(state()).url),audioRate);
  const len=Math.round(opts.seconds*audioRate);
  const start=Math.max(0,Math.min(src.length-len,Math.round(opts.start*audioRate)));
  const left=new Float32Array(len),right=new Float32Array(len);
  const fadeIn=Math.round(Math.min(.13,opts.seconds*.05)*audioRate);
  const fadeOut=Math.round(Math.min(1.1,opts.seconds*.12)*audioRate);
  for (const [i,channel] of [left,right].entries()){
    channel.set(src.getChannelData(Math.min(src.numberOfChannels-1,i)).subarray(start,start+len));
    for(let p=0;p<fadeIn;p++)channel[p]*=smooth(p/fadeIn);
    for(let p=0;p<fadeOut;p++)channel[len-1-p]*=smooth(p/fadeOut);
  }
  // Leave headroom for resampling and lossy encoding without boosting quiet excerpts.
  let peak=0;
  for(let i=0;i<len;i++)peak=Math.max(peak,Math.abs(left[i]),Math.abs(right[i]));
  if(peak>.87){
    const gain=.87/peak;
    for(let i=0;i<len;i++){left[i]*=gain;right[i]*=gain}
  }
  return {left,right,len};
}
const breathe = (ms=0)=>new Promise(resolve=>setTimeout(resolve,ms));
function cancelled(signal) {
  if(signal.aborted)throw new DOMException(uiString('취소됨'),'AbortError');
}
async function encodeMP4(opts,renderer,audio,signal,onprogress){
  const {canvas,draw}=renderer;
  const {width,height}=canvas;
  const {left,right,len}=audio;
  const muxer=new Mp4Muxer.Muxer({
    target:new Mp4Muxer.ArrayBufferTarget(),
    video:{codec:'avc',width,height,frameRate:FPS},audio:{codec:'aac',sampleRate:audioRate,numberOfChannels:2},
    fastStart:'in-memory',firstTimestampBehavior:'offset'
  });
  let fault,frames=0,packets=0;
  const error=e=>{fault=e};
  const ve=new VideoEncoder({output:(chunk,meta)=>{try{muxer.addVideoChunk(chunk,meta);frames++}catch(e){error(e)}},error});
  const ae=new AudioEncoder({output:(chunk,meta)=>{try{muxer.addAudioChunk(chunk,meta);packets++}catch(e){error(e)}},error});
  async function drain(encoder,limit) {
    const until=performance.now()+10000;
    while(encoder.encodeQueueSize>limit&&!fault){
      cancelled(signal);
      if(performance.now()>until)throw new Error('Browser encoder timed out');
      await breathe(6);
    }
    if(fault)throw fault;
  }
  try{
    ae.configure(audioOptions);
    for(let i=0;i<len;i+=4096) {
      cancelled(signal);
      const n=Math.min(4096,len-i);
      const samples=new Float32Array(n*2);
      samples.set(left.subarray(i,i+n));samples.set(right.subarray(i,i+n),n);
      const packet=new AudioData({format:'f32-planar',sampleRate:audioRate,numberOfFrames:n,numberOfChannels:2,timestamp:Math.round(i*1e6/audioRate),data:samples});
      try{ae.encode(packet)}finally{packet.close()}
      await drain(ae,12);
    }
    await ae.flush();
    if(fault||!packets)throw fault||new Error('Empty AAC stream');
    ae.close();cancelled(signal);
    ve.configure(videoOptions(width,height));
    const count=Math.max(1,Math.round(opts.seconds*FPS));
    let last=performance.now();
    for(let i=0;i<count;i++) {
      cancelled(signal);
      await drain(ve,4);
      draw(i/FPS,true);
      const frame=new VideoFrame(canvas,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)});
      try{ve.encode(frame,{keyFrame:i%(FPS*2)===0})}finally{frame.close()}
      if(performance.now()-last>75||i===count-1){
        onprogress(.08+.89*(i+1)/count);
        await breathe();last=performance.now();
      }
    }
    await ve.flush();cancelled(signal);
    if(fault||frames!==count)throw fault||new Error('Incomplete H.264 stream');
    muxer.finalize();
    return {blob:new Blob([muxer.target.buffer],{type:'video/mp4'}),ext:'mp4'};
  }finally{
    if(ae.state!=='closed')ae.close();
    if(ve.state!=='closed')ve.close();
  }
}
// When offline codecs are unavailable, record the canvas and decoded sound on one clock.
async function recordCanvas(opts,renderer,audio,mime,signal,onprogress) {
  const {canvas,draw}=renderer;
  const ctx=new AudioContext({sampleRate:audioRate});
  const video=canvas.captureStream(FPS);
  const out=ctx.createMediaStreamDestination();
  const combined=new MediaStream([...video.getVideoTracks(),...out.stream.getAudioTracks()]);
  const src=ctx.createBufferSource();
  const buf=ctx.createBuffer(2,audio.len,audioRate);
  buf.copyToChannel(audio.left,0);buf.copyToChannel(audio.right,1);
  src.buffer=buf;src.connect(out);
  const packets=[];
  let timer=0,rec,hidden=false;
  try{
    await ctx.resume();cancelled(signal);
    rec=new MediaRecorder(combined,{mimeType:mime,videoBitsPerSecond:5700000,audioBitsPerSecond:160000});
    rec.ondataavailable=e=>{if(e.data.size)packets.push(e.data)};
    const done=new Promise((resolve,reject)=>{
      rec.onstop=resolve;
      rec.onerror=e=>reject(e.error||new Error('MediaRecorder'));
    });
    const stop=()=>{if(rec.state==='recording')rec.stop()};
    signal.addEventListener('abort',stop,{once:true});
    draw(0,true);rec.start(500);
    const at=ctx.currentTime;
    src.onended=stop;
    src.start(at);
    timer=setInterval(()=>{
      if(document.hidden){hidden=true;stop();return}
      const t=ctx.currentTime-at;
      draw(t,true);onprogress(.05+.94*Math.min(1,t/opts.seconds),true);
      if(t>=opts.seconds+.4)stop();
    },1000/FPS);
    await done;
    cancelled(signal);
    if(hidden)throw fail(uiString('화면이 가려져 영상 저장을 중단했어요. 이 창을 앞에 두고 다시 만들어 주세요.'));
    if(!packets.length)throw new Error('Empty video');
    const ext=mime.includes('mp4')?'mp4':'webm';
    return {blob:new Blob(packets,{type:'video/'+ext}),ext};
  }finally{
    clearInterval(timer);src.disconnect();
    if(rec?.state==='recording')rec.stop();
    for(const track of combined.getTracks())track.stop();
    await ctx.close();
  }
}
async function makeMovie(opts,signal,onprogress) {
  const caps=await movieCapabilities();
  const audio=await excerpt(opts);cancelled(signal);
  onprogress(.05);
  if(caps.native){
    try{return await encodeMP4(opts,posterRenderer(opts),audio,signal,onprogress)}
    catch(e){
      if(signal.aborted||!caps.fallback)throw e;
      console.info('Using the real-time video encoder.');
    }
  }
  if(!caps.fallback)throw fail(uiString('이 브라우저는 영상 내보내기를 지원하지 않아요. Chrome이나 Edge를 이용하세요.'));
  return recordCanvas(opts,posterRenderer(opts,2/3),audio,caps.fallback,signal,onprogress);
}


// Keep reply creation in the recipient view. It never opens or writes the editor database.
function initReplies(s){
  const open=$('replyLetter');
  const sealed=sealedFragment.test(location.hash);
  drawIcons(modal);
  open.hidden=false;
  let draft={to:s.from,from:s.to,message:''};
  function compose(){
    const contents='<div class="reply-album"><canvas width="214" height="138" aria-hidden="true" id="replyAlbum"></canvas>'+
      '<div><span>RECORD LETTER &nbsp; / &nbsp; REPLY</span><strong id="replySong"></strong></div></div>'+
      uiString('<div class="names"><label>받는 사람<input type="text" id="replyTo" autocomplete="off" maxlength="20"></label>')+
      uiString('<label>보내는 사람<input type="text" id="replyFrom" autocomplete="off" maxlength="20"></label></div>')+
      uiString('<label><span class="label-row">답장 내용<span class="counter" id="replyCounter"></span></span>')+
      uiString('<textarea id="replyMessage" maxlength="360" placeholder="이 노래를 들으니 떠오르는 이야기가 있나요?"></textarea></label>')+
      '<p class="note">'+(sealed?uiString('기본 커버와 음악으로 답장해요. 받은 사진과 목소리는 포함되지 않아요.'):uiString('받은 커버와 음악으로 답장을 만들어요. 이 화면을 벗어나면 답장 초안은 사라져요.'))+'</p>'+
      '<button class="primary wide" data-action="buildReply" id="replyGo">'+icon('link')+uiString('답장 링크 만들기</button>');
    let alive=true;
    showDialog(uiString('음악으로 답장하기'),contents,'reply-room',async action=>{
      if(action!=='buildReply'||!draft.message.trim())return;
      $('replyGo').disabled=true;
      try{
        // Reuse the record design. Do not forward the incoming message, drawing or date.
        const reply={...s,...draft,coda:null,cinema:false,date:localDay(),stamp:true,stampArt:[],reel:null,cues:s.cues?[]:null,envelope:null,
          press:s.press?.[1]===2?[s.press[0],0,'']:s.press};
        const link=await buildLetterLink(sealed?{...defaults(),...draft}:reply);
        if(!alive)return;
        if(link.length>2850)throw fail(uiString('링크를 만들 수 있도록 답장을 조금 줄여 주세요.'));
        ready(link);
      }finally{if(alive)update()}
    },()=>{alive=false});
    const g=$('replyAlbum').getContext('2d');
    g.drawImage($('disc'),81,2,134,134);g.drawImage($('shine'),81,2,134,134);
    g.drawImage($('cover'),0,0,138,138);
    $('replySong').textContent=sealed?currentSong(defaults()).name:currentSong(s).name;
    if(sealed)$('replyAlbum').hidden=true;
    for(const [id,key] of [['replyTo','to'],['replyFrom','from'],['replyMessage','message']]){
      $(id).value=draft[key];
      $(id).oninput=e=>{draft[key]=e.target.value;update()};
    }
    function update(){
      $('replyGo').disabled=!draft.message.trim();
      $('replyCounter').textContent=draft.message.length+' / 360';
    }
    update();
  }
  function ready(link){
    const buttons='<div class="save-buttons"><button class="primary" id="replyCopy">'+icon('copy')+uiString('링크 복사</button>')+
      (navigator.share?'<button id="replyShare" class="light">'+icon('share')+uiString('공유</button>'):'')+'</div>';
    const contents='<div class="reply-review"><strong id="replyHead"></strong><p id="replyText"></p></div>'+
      uiString('<p class="link-caution">자동으로 전송되지 않아요. 링크를 가진 사람은 누구나 답장을 읽을 수 있으니 받는 사람에게만 전달하세요.</p>')+
      uiString('<input type="text" readonly id="replyURL" aria-label="답장 링크"><p id="replyFeedback" role="status" class="note"></p>')+
      buttons+'<button data-action="revise" class="textbtn">'+icon('pen')+uiString('답장 수정하기</button>');
    showDialog(uiString('답장 링크가 준비됐어요'),contents,'reply-room reply-ready',key=>{if(key==='revise')compose()});
    $('replyHead').textContent='To. '+(draft.to.trim()||uiString('너에게'));
    $('replyText').textContent=draft.message;
    const input=$('replyURL'),status=$('replyFeedback');
    input.value=link;input.onfocus=()=>input.select();
    $('replyCopy').onclick=()=>copyField(input,status,uiString('링크를 복사했어요.'),uiString('주소를 직접 선택해 복사해 주세요.'));
    if($('replyShare'))$('replyShare').onclick=()=>shareLetterURL(link,status);
  }
  open.onclick=compose;
}
async function shareLetterURL(url,feedback){
  try{await navigator.share({title:'Record Letter',url})}
  catch(e){if(e.name!=='AbortError')feedback.textContent=uiString('공유할 수 없어요. 링크를 복사해 주세요.')}
}
function readyFile(blob,name){
  if(!navigator.share||!navigator.canShare||typeof File==='undefined')return null;
  try{
    const file=new File([blob],name,{type:blob.type.split(';')[0]});
    return navigator.canShare({files:[file]})?file:null;
  }catch{return null}
}
async function offerFile(file,feedback){
  try{await navigator.share({files:[file]})}
  catch(e){
    if(e.name==='AbortError')return;
    const label=uiString('이 기기에서 이 형식을 바로 공유할 수 없어요. 먼저 파일로 저장해 주세요.');
    if(feedback)feedback.textContent=label;
    else throw fail(label);
  }
}
// Align each QR module to whole pixels in every layout, with four untouched rows of quiet space.
function drawPlainCode(g,qr,cx,cy,limit){
  const cells=Number(qr.dataset.cells),side=cells*Math.floor(limit/cells);
  const x=Math.floor(cx-side/2),y=Math.floor(cy-side/2);
  g.save();
  g.fillStyle='white';
  g.fillRect(x-12,y-12,side+24,side+24);
  g.imageSmoothingEnabled=false;
  g.drawImage(qr,x,y,side,side);
  g.restore();
}
function squareQR(qr){
  const c=canvasOf(1080),g=c.getContext('2d');
  g.fillStyle='#fff';g.fillRect(0,0,1080,1080);
  drawPlainCode(g,qr,540,540,1056);
  return c;
}
function storyQR(qr,s){
  const c=canvasOf(1080,1920),g=c.getContext('2d'),theme=artwork(s.photo),song=currentSong(s);
  const bg=g.createLinearGradient(140,0,830,1630);
  bg.addColorStop(0,'#fff9ef');bg.addColorStop(.57,theme.bg);bg.addColorStop(1,'#fff9ee');
  g.fillStyle=bg;g.fillRect(0,0,1080,1920);
  g.fillStyle='#8a897c30';
  for(let j=12;j<1920;j+=26)for(let i=12;i<1080;i+=26)g.fillRect(i,j,1.7,1.7);
  g.fillStyle='#ef4d2b';g.fillRect(0,0,1080,16);
  g.fillStyle='#292722';g.font='italic 800 59px Brand,Georgia,serif';
  g.fillText('Record Letter',78,151);
  g.textAlign='right';g.font='620 29px Grotesk,sans-serif';g.fillText(dateText(s.date),1004,146);
  g.save();g.shadowColor='#28252460';g.shadowBlur=43;g.shadowOffsetY=26;
  g.drawImage($('disc'),436,235,516,516);g.restore();
  g.drawImage($('shine'),436,235,516,516);
  g.save();g.shadowColor='#37241464';g.shadowOffsetX=6;g.shadowOffsetY=19;g.shadowBlur=31;
  g.drawImage($('cover'),128,224,538,538);g.restore();
  g.textAlign='center';g.fillStyle='#272621';
  textFits(g,s.title||uiString('음악 엽서'),927,66,'Grotesk,Pretendard,sans-serif','700');
  g.fillText(s.title||uiString('음악 엽서'),540,881,932);
  g.fillStyle='#625e57';g.font='600 35px Grotesk,sans-serif';
  g.fillText(song.name+'   /   '+clock(Math.round(song.duration)),540,947,900);
  g.save();g.strokeStyle='#90847088';g.setLineDash([13,11]);g.lineWidth=2.5;
  g.beginPath();g.moveTo(85,1002);g.lineTo(995,1002);g.stroke();g.restore();
  drawPlainCode(g,qr,540,1391,667);
  g.fillStyle='#272621';const call=uiString('카메라로 QR을 찍어 음악 편지를 여세요');
  textFits(g,call,920,37,'Pretendard,sans-serif','665');
  g.fillText(call,540,1793,924);
  return c;
}
async function mountCodeCard(s,url,qr,container,controls){
  const native=!!(navigator.share&&navigator.canShare);
  const privacy=s.stamp&&s.stampArt?.length?uiString('주소에는 이름과 손그림, 편지가 들어 있어요. 링크나 QR을 가진 누구나 볼 수 있어요.'):uiString('주소에 이름과 편지 내용이 들어 있어요. 링크나 QR을 가진 누구나 읽을 수 있으니 받는 사람을 확인하세요.');
  controls.innerHTML=uiString('<div class="qr-title"><h3>링크로 편지 보내기</h3><span id="qrSize"></span></div>')+
    (qr?uiString('<div class="seg qr-format" role="group" aria-label="QR 카드 모양"><button data-qr="card">티켓</button><button data-qr="story">스토리</button><button data-qr="square">QR만</button></div>'):uiString('<p class="note">QR에 담기에는 편지가 길어요. 링크를 복사해 주세요.</p>'))+
    '<p class="link-caution">'+privacy+'</p>'+
    uiString('<div class="link-tools"><input type="text" id="linkText" readonly aria-label="음악 엽서 링크"><p role="status" id="linkFeedback" class="note"></p></div>')+
    '<div class="send-dock"><div class="save-buttons"><button class="primary" id="copyLink">'+icon('copy')+uiString('링크 복사</button>')+
    (navigator.share?'<button class="light" id="shareLink">'+icon('share')+uiString('링크 공유</button>'):'')+'</div>'+
    (qr?'<div class="save-buttons"><button class="light" id="ticket">'+icon('download')+uiString('QR 카드 저장</button>')+
    (native?'<button class="light" id="sendCode" hidden>'+icon('share')+uiString('카드 공유</button>'):'')+'</div>':'')+'</div>';
  if(s.envelope)controls.querySelector('.link-caution').textContent=uiString('봉투 겉말을 포함한 편지 전체가 주소에 담겨요. 링크나 QR을 가진 누구나 열 수 있어요.');
  controls.querySelector('.link-tools').insertAdjacentHTML('beforeend',packingOption(s,'wrapLink')+(sealAvailable()?'<button class="pack-option" data-do="capsule">'+icon('clock')+uiString('<span>타임캡슐로 보내기</span>')+icon('chevron')+'</button>':''));
  const input=$('linkText'),feedback=$('linkFeedback');
  input.value=url;input.onfocus=()=>input.select();
  $('copyLink').onclick=()=>copyField(input,feedback,uiString('링크를 복사했어요.'),uiString('주소를 직접 선택해 복사해 주세요.'));
  if($('shareLink'))$('shareLink').onclick=()=>shareLetterURL(url,feedback);
  if(!qr)return;
  container.className='qr-display';
  const current=$('ticket'),send=$('sendCode');
  const large=document.createElement('button');
  large.type='button';large.id='readQR';large.setAttribute('aria-label',uiString('QR 크게 보기'));
  large.setAttribute('aria-controls','shareQR');
  large.innerHTML=icon('expand');
  let drawing,blob,file,name,mode='card',big=false,serial=0;
  function show(){
    if(!drawing)return;
    const visible=big?qr:drawing;
    container.replaceChildren(visible);
    // Keep the entire code and quiet zone clear, even on a 320px-wide phone.
    (big?container:controls.querySelector('.qr-title')).appendChild(large);
    visible.onclick=()=>large.click();
    visible.id='shareQR';visible.setAttribute('role','img');visible.setAttribute('aria-label',uiString('음악 엽서 QR 코드'));
    large.setAttribute('aria-pressed',String(big));
    large.setAttribute('aria-label',big?uiString('카드 보기'):uiString('QR 크게 보기'));
    large.innerHTML=icon(big?'x':'expand');
    container.classList.toggle('qr-focus',big);
  }
  large.onclick=()=>{
    big=!big;show();
    if(big)container.scrollIntoView({block:'nearest',behavior:'instant'});
    large.focus({preventScroll:true});
  };
  async function choose(format){
    const token=++serial;
    big=false;mode=format;blob=file=null;current.disabled=true;
    if(send)send.hidden=true;
    drawing=mode==='square'?squareQR(qr):mode==='story'?storyQR(qr,s):printTicket(qr,s);
    name=filename(s.title)+' - '+(mode==='story'?'Story QR':mode==='square'?'QR 1x1':'QR')+'.png';
    for(const button of $$('[data-qr]',controls))button.setAttribute('aria-pressed',String(button.dataset.qr===mode));
    $('qrSize').textContent=drawing.width+' × '+drawing.height;
    show();
    const prepared=await blobCanvas(drawing);
    if(token!==serial||!current.isConnected)return;
    blob=prepared;current.disabled=false;
    file=readyFile(blob,name);
    if(send)send.hidden=!file;
  }
  for(const button of $$('[data-qr]',controls))button.onclick=()=>choose(button.dataset.qr).catch(onError);
  current.onclick=()=>{if(blob)download(blob,name)};
  if(send)send.onclick=async ()=>{if(file)await offerFile(file,feedback)};
  await choose(mode);
}


// Public links contain a versioned, allowlisted recipe. Uploaded assets and
// unselected edits never enter the fragment, even when present in local history.
const publicEditor='https://mcroky.github.io/roky-studio/record-letter/';
// New receipts bypass pre-1.5 offline shells which do not know the new fragment.
const letterAddress=(hash,modern=false)=>publicEditor+(modern===4?'?gift=4':modern?'?gift=3':hash.startsWith('#rl2=')?'?gift=2':'')+hash;
function canLink(s){return !s.coda&&(!s.reel||validFilm(s.reel,false))&&s.song!=='custom'&&s.photo!=='custom'&&(s.photo!=='collage'||validCollage(s.collage,false))}
function letterPayload(s){
  if(!canLink(s))throw fail(uiString('내 사진이나 음성은 음악 엽서 파일로 전달해 주세요.'));
  const {crop:c,lettering:t}=s,part=selectedCut(s);
  const values=[
    s.title,s.caption,s.to,s.from,s.message,s.date,
    s.photo==='collage'?s.collage:s.photo,s.song,s.disc,s.paper,s.ink,s.font,s.letterFont,s.layout,s.position,
    (s.decor?1:0)+(s.stamp?2:0)+(s.showDate?4:0),
    [c.zoom,c.x,c.y,c.turn,c.effect],[t.x,t.y,t.scale,t.tilt,t.shade],
    part?[part.start,part.end,part.fade]:null
  ];
  const hand=s.stamp&&s.stampArt?.length;
  if(s.stickers?.length||hand)values.push(s.stickers||[]);
  if(hand)values.push(packStamp(s.stampArt));
  if(s.cinema||s.cues||s.envelope||s.press||s.weather||s.reel||s.tone||s.song==='mix'){
    values[19]??=[];values[20]??=null;
    const p=s.envelope;
    values[21]={f:s.cinema||undefined,c:s.cues||undefined,w:p?[p.color,p.seal,p.note]:undefined,v:s.press||undefined,h:s.weather||undefined,r:s.reel?copyFilm(s.reel):undefined,a:toneRecipe(s.tone)||undefined,m:s.song==='mix'?tapeRecipe(s.tape):undefined};
  }
  return new TextEncoder().encode(JSON.stringify(values));
}
function readPayload(bytes){
  const v=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
  if(!Array.isArray(v)||![19,20,21,22].includes(v.length))throw Error('shape');
  if(v.length===22&&(!v[21]||typeof v[21]!=='object'||Array.isArray(v[21])))throw Error('extras');
  const wrap=v[21]?.w;
  if(wrap!=null&&(!Array.isArray(wrap)||wrap.length!==3))throw Error('wrap');
  const [title,caption,to,from,message,date,image,song,disc,paper,ink,font,letterFont,layout,position,flags,c,t,part]=v;
  const collage=typeof image==='object'?image:null,photo=collage?'collage':image;
  if(!Number.isInteger(flags)||flags<0||flags>7||!canLink({photo,song,collage,reel:v[21]?.r})||
     !Array.isArray(c)||!Array.isArray(t)||c.length!==5||t.length!==5||
     (part!==null&&(!Array.isArray(part)||part.length!==3)))throw Error('format');
  return parseProject({format:'record-letter',version:1,data:{
    title,caption,to,from,message,date,photo,song,disc,paper,ink,font,letterFont,layout,position,collage,
    decor:!!(flags&1),stamp:!!(flags&2),showDate:!!(flags&4),
    crop:{zoom:c[0],x:c[1],y:c[2],turn:c[3],effect:c[4]},
    lettering:{x:t[0],y:t[1],scale:t[2],tilt:t[3],shade:t[4]},
    segment:part&&{song,start:part[0],end:part[1],fade:part[2]},stickers:v[19],
    stampArt:v[20]!=null?unpackStamp(v[20]):[],cues:v[21]?.c,
    press:v[21]?.v,weather:v[21]?.h,reel:v[21]?.r,tone:v[21]?.a,
    tape:v[21]?.m,cinema:v[21]?.f,
    envelope:wrap?{color:wrap[0],seal:wrap[1],note:wrap[2]}:null
  }});
}
async function transformText(bytes,codec){
  const reader=new Blob([bytes]).stream().pipeThrough(codec).getReader();
  const result=new Uint8Array(8192);let size=0;
  try{
    while(true){
      const {done,value}=await reader.read();
      if(done)break;
      if(size+value.length>result.length){await reader.cancel();throw Error('length')}
      result.set(value,size);size+=value.length;
    }
  }finally{reader.releaseLock()}
  return result.subarray(0,size);
}
async function buildLetterLink(s){
  let buffer=letterPayload(s),encoding='r';
  if(window.CompressionStream&&window.DecompressionStream){
    const compact=await transformText(buffer,new CompressionStream('deflate'));
    if(compact.length<buffer.length){buffer=compact;encoding='d'}
  }
  const code=btoa(String.fromCharCode(...buffer)).replaceAll('+','-').replaceAll('/','_').replaceAll('=','');
  return publicEditor+(usesAlbum(s)?'?gift=4':s.cinema?'?gift=3':'')+'#rl1='+document.documentElement.lang+'.'+encoding+code;
}
// A receiver may have HTML audio playback but no Web Audio renderer. Keep the letter readable.
async function prepareReceived(s){
  if(!s.tape&&!s.tone&&!s.segment)return s;
  if(window.OfflineAudioContext||window.webkitOfflineAudioContext){
    try{return await prepareSegment(s)}catch{}
  }
  return {...s,song:s.tape?.parts[0][0]||s.song,tone:null,tape:null,segment:null,cues:null,limitedPlayback:true};
}
async function linkedLetter(){
  if(location.hash.startsWith('#rl2=')||(!location.hash&&['2','3','4'].includes(new URLSearchParams(location.search).get('gift'))))return openSealed();
  if(location.hash==='#bloom'){
    const sample=parseProject(bloomSample);
    sample.cinema=new URLSearchParams(location.search).get('gift')==='3';
    return prepareReceived(sample);
  }
  const match=letterFragment.exec(location.hash);
  if(!match)throw Error('fragment');
  const binary=atob(match[3].replaceAll('-','+').replaceAll('_','/'));
  let data=Uint8Array.from(binary,c=>c.charCodeAt(0));
  if(match[2]==='d')data=await transformText(data,new DecompressionStream('deflate'));
  return prepareReceived(readPayload(data));
}
async function receiveLetter(){
  const box=$('postbox');
  drawIcons(box);
  $('createMine').onclick=()=>{
    try{
      const url=new URL(location.href);
      url.hash='';url.searchParams.delete('gift');
      history.replaceState(null,'',url.href);location.reload();
    }
    catch{location.assign(publicEditor)}
  };
  try{
    const s=await linkedLetter();
    model.reset(s);
    await readyFonts(s);
    await repaint(true);
    const html=await giftHTML();
    const frame=document.createElement('iframe');
    frame.title=uiString('음악 엽서');frame.id='received';
    frame.setAttribute('sandbox','allow-scripts');
    frame.referrerPolicy='no-referrer';
    frame.srcdoc=html;
    frame.onload=()=>{document.documentElement.dataset.ready='true'};
    $('opening').replaceWith(frame);
    $('getLetter').disabled=false;
    $('getLetter').onclick=()=>downloadGift(html);
    initReplies(s);
    initInbox(s);
  }catch(error){
    if(error.opens){waitForCapsule(error.opens);return}
    $('opening').classList.add('open-failed');
    $('opening').querySelector('p').textContent=error.userMessage||uiString('편지를 열 수 없어요. 전체 링크와 인터넷 연결을 확인하고 최신 브라우저에서 다시 열어 주세요.');
    $('getLetter').hidden=true;
    const retry=document.createElement('button');
    retry.className='light';retry.textContent=uiString('다시 시도');retry.onclick=()=>location.reload();
    $('opening').append(retry);
    document.documentElement.dataset.ready='error';
  }
}
function drawQR(url){
  const code=qrcode(0,url.length>2140?'L':'M');
  code.addData(url,'Byte');code.make();
  const count=code.getModuleCount(),stride=Math.floor(870/(count+8)),size=(count+8)*stride;
  const canvas=canvasOf(size),g=canvas.getContext('2d');
  canvas.dataset.cells=count+8;
  g.fillStyle='#fff';g.fillRect(0,0,size,size);
  g.fillStyle='#171715';
  for(let y=0;y<count;y++)for(let x=0;x<count;x++){
    if(code.isDark(y,x))g.fillRect((x+4)*stride,(y+4)*stride,stride,stride);
  }
  return canvas;
}
function printTicket(qr,s){
  const c=canvasOf(1120,1510),g=c.getContext('2d');
  g.fillStyle='#f8f5ee';g.fillRect(0,0,c.width,c.height);
  g.fillStyle='#f04c2d';g.fillRect(0,0,c.width,16);
  g.fillStyle='#24241f';g.font='italic 800 58px Brand, Georgia, serif';
  g.fillText('Record Letter',65,111);
  g.textAlign='right';g.font='650 28px Grotesk,sans-serif';g.fillText(dateText(s.date),1055,105);
  g.drawImage($('disc'),255,163,231,231);g.drawImage($('shine'),255,163,231,231);
  g.save();g.shadowColor='#58442547';g.shadowBlur=16;g.shadowOffsetY=8;
  g.drawImage($('cover'),66,156,245,245);g.restore();
  g.textAlign='left';g.fillStyle='#bb371f';
  textFits(g,'To. '+(s.to.trim()||uiString('너에게')),485,35,'Pretendard,sans-serif','680');
  g.fillText('To. '+(s.to.trim()||uiString('너에게')),545,215,485);
  g.fillStyle='#25251f';
  textFits(g,s.title||uiString('음악 엽서'),489,54,'Grotesk,Pretendard,sans-serif','730');
  g.fillText(s.title||uiString('음악 엽서'),545,296,489);
  g.fillStyle='#605e57';
  textFits(g,currentSong(s).name,488,30,'Grotesk,Pretendard,sans-serif','560');
  g.fillText(currentSong(s).name,545,357,488);
  g.beginPath();g.setLineDash([12,11]);g.moveTo(0,460);g.lineTo(1120,460);
  g.strokeStyle='#aba396';g.lineWidth=2;g.stroke();
  g.imageSmoothingEnabled=false;
  g.drawImage(qr,Math.floor((1120-qr.width)/2),Math.floor(934-qr.height/2));
  g.textAlign='center';g.fillStyle='#33332b';
  const line=uiString('카메라로 QR을 찍어 음악 편지를 여세요');
  textFits(g,line,1000,35,'Pretendard,sans-serif','600');g.fillText(line,560,1442,1000);
  return c;
}
async function renderLinkView(s,container,controls,capsule=false){
  if(capsule){sealedComposer(s,container,controls,true);return}
  const personal=!canLink(s);
  if(personal){sealedComposer(s,container,controls);return}
  controls.innerHTML=uiString('<p class="note" id="linkSpinner" role="status">공유 링크를 만들고 있어요…</p>');
  const pending=$('linkSpinner');
  const url=await buildLetterLink(s);
  if(!pending?.isConnected)return;
  if(url.length>2850){
    if(sealAvailable()){sealedComposer(s,container,controls);return}
    controls.innerHTML=uiString('<div class="ex-intro"><h3>링크에 담기에는 내용이 많아요</h3><p>그림과 편지를 그대로 보낼 수 있도록 음악 엽서 파일로 저장해 주세요.</p></div><button class="primary wide" data-action="mode" data-value="gift">')+icon('mail')+uiString('음악 엽서로 이동</button>');
    return;
  }
  let qr;
  try{qr=drawQR(url)}catch{qr=null}
  await mountCodeCard(s,url,qr,container,controls);
}


function exportOptions(first=(!canLink(state())&&sealAvailable()?'link':'gift')){
  return openExport(first);
}
async function openExport(first){
  player.pause();
  await rendered();
  const s=state(), track=currentSong(s);
  const caps=await movieCapabilities();
  const verse=first==='verse'&&!!s.message.trim();
  let capsule=first==='capsule';
  if(capsule)first='link';
  const opts={mode:verse?(caps.ext?'movie':'image'):first,format:verse?'story':'feed',look:verse?'night':'tone',
    start:0,seconds:Math.min(track.duration,15),turn:false,quote:0,verse,timing:'fit'};
  const buttons=[['gift','mail',uiString('음악 엽서')],['link','link',uiString('링크·QR')],['image','photo',uiString('이미지')],['movie','film',uiString('동영상')]];
  const html='<div class="export-tabs">'+buttons.map(([key,ic,n])=>'<button data-action="mode" data-value="'+key+'">'+icon(ic)+n+'</button>').join('')+'</div>'+
    '<div class="export-grid"><div id="exportPreview"></div><div id="exportControls"></div></div>';
  let animation=0,seq=0,activeURL=null,controller=null,clip=null,clipNode=null,clipTimer;
  function releaseClip(){
    clearTimeout(clipTimer);
    if(clipNode){clipNode.pause();clipNode.removeAttribute('src');clipNode=null}
    for(const btn of $$('#versePlay,[data-action=listen]',modalBody))btn.innerHTML=icon('play');
  }
  function discard(){
    cancelAnimationFrame(animation);releaseClip();
    if(activeURL)URL.revokeObjectURL(activeURL);
    activeURL=null;clip=null;seq++;
  }
  function cleanup(){discard();controller?.abort()}
  const next=(name,values,chosen)=>{
    return '<div class="seg">'+values.map(([key,label])=>'<button data-action="'+name+'" data-value="'+key+'" aria-pressed="'+(String(chosen)===String(key))+'">'+label+'</button>').join('')+'</div>';
  };
  function preview(){
    cancelAnimationFrame(animation);
    const box=$('exportPreview');
    box.replaceChildren();
    box.className=opts.mode;
    if(opts.mode==='gift'||opts.mode==='link'){
      box.className='gift';
      const miniature=posterRenderer({...opts,format:'square',look:'tone',turn:false,verse:false,start:0,seconds:track.duration},.58);
      box.append(miniature.draw());
      return;
    }
    const moving=opts.mode==='movie'&&!!caps.ext;
    const renderer=posterRenderer({...opts,start:moving?opts.start:0,seconds:moving?opts.seconds:track.duration,turn:moving&&opts.turn},.52);
    const c=renderer.canvas;
    let frame=renderer.draw;
    if(renderer.verse){
      frame=versePreview(box,renderer,opts,()=>toggleClip($('versePlay')),()=>{cancelAnimationFrame(animation);releaseClip()});
    }else box.append(c);
    if(moving&&(animates()||clipNode)){
      const started=performance.now();let previous=0;
      const animate=now=>{
        if(now-previous>=1000/21){
          const t=clipNode?clamp(clipNode.currentTime-opts.start,0,opts.seconds):(now-started)*.001%opts.seconds;
          frame(t,true);previous=now
        }
        animation=requestAnimationFrame(animate);
      };
      frame(clipNode?Math.max(0,clipNode.currentTime-opts.start):0,true);animation=requestAnimationFrame(animate);
    }else frame(0,moving&&!!renderer.verse);
  }
  function form(){
    const movie=opts.mode==='movie',gift=opts.mode==='gift';
    $$('.export-tabs button',modalBody).forEach(b=>b.setAttribute('aria-pressed',String(opts.mode===b.dataset.value)));
    if(opts.mode==='link'){
      preview();
      renderLinkView(s,$('exportPreview'),$('exportControls'),capsule).catch(onError);
      return;
    }
    let out='';
    if(gift){
      out=uiString('<div class="ex-intro"><b class="eyebrow">HTML</b><h3>듣고, 뒤집어 보는 엽서</h3><p>앨범과 음악, 편지 전체를 파일 하나에 담아요. 받은 사람은 저장한 파일을 브라우저에서 열고 재생을 누르면 돼요.</p><p class="note">HTML을 차단하는 메신저에서는 이미지나 동영상을 이용하세요.</p></div><button class="light wide" data-action="preview">')+icon('eye')+uiString('받는 화면 미리보기</button>');
    }else if(movie&&!caps.ext){
      out=uiString('<div class="ex-intro"><h3>영상 저장을 지원하지 않아요</h3><p>Chrome이나 Edge에서 열거나 이미지와 음악 엽서로 저장해 주세요.</p></div>');
    }else{
      const formatsForMode=Object.entries(formats).filter(([id])=>!movie||!['cover','letter'].includes(id));
      const standalone=['cover','letter'].includes(opts.format);
      const base=formats[opts.format];
      const f=movie&&!caps.native?{w:base.w*2/3,h:base.h*2/3}:base;
      if(s.reel&&movie)out+='<div class="verse-tools"><label class="toggle">'+icon('film')+uiString('필름 사진으로 영상 만들기<input type="checkbox" id="movieReel" role="switch" ')+(opts.slides?'checked':'')+'></label><p class="note">'+(opts.slides?uiString('사진과 한마디를 모두 담아요. 긴 영상은 사진이 천천히 넘어가요.'):uiString('필름을 켜면 이름과 편지 대신 사진과 한마디가 나와요.'))+'</p></div>';
      if(!standalone)out+=verseControls(opts,s,next);
      out+=uiString('<div><div class="group-head"><h3>크기</h3><span class="muted">')+f.w+' × '+f.h+'</span></div><div class="formats">'+formatsForMode.map(([id,item])=>'<button aria-pressed="'+(opts.format===id)+'" data-action="format" data-value="'+id+'">'+item.name+' <small>'+item.ratio+'</small></button>').join('')+'</div></div>';
      if(!standalone)out+=uiString('<div><h3>배경</h3>')+next('look',[['tone',uiString('사진 색감')],['paper',uiString('종이')],['night',uiString('밤')]],opts.look)+'</div>';
      if(!movie){
        if(!opts.verse||standalone)out+='<p class="note">'+(opts.format==='letter'?uiString('편지와 이름이 모두 포함됩니다.'):uiString('앞면만 담아요. 편지 내용과 소리는 포함되지 않아요.'))+'</p>';
      }else{
        const max=Math.min(track.duration,60);
        const choices=[...new Set([6,10,15,30,max].filter(v=>v<=max))];
        const rangeMax=Math.max(0,track.duration-opts.seconds);
        out+=uiString('<div><h3>영상 길이</h3>')+next('duration',choices.map(n=>[n,n===track.duration?uiString('전체'):Math.round(n)+uiString('초')]),opts.seconds)+'</div>';
        out+=uiString('<div class="excerpt"><div class="group-head"><h3>음악 구간</h3><output id="clipRange"></output></div><div class="flex"><button class="plain circle" data-action="listen" aria-label="선택 구간 듣기" title="선택 구간 듣기">')+icon('play')+uiString('</button><input aria-label="음악 시작 위치" id="clipStart" type="range" min="0" max="')+rangeMax+'" step="0.1" value="'+opts.start+'" '+(rangeMax<.1?'disabled':'')+'></div></div>';
        out+=uiString('<label class="toggle">중간에 뒤집어 편지와 이름 공개<input type="checkbox" id="movieTurn" role="switch" ')+(opts.turn?'checked':'')+'></label>';
        if(!caps.native)out+=uiString('<p class="note">실시간 녹화 방식이에요. 저장하는 동안 이 창을 앞에 두세요.</p>');
        if(track.duration>60)out+=uiString('<p class="note">긴 곡은 최대 60초까지 영상에 담을 수 있어요.</p>');
      }
    }
    if(gift)out+=packingOption(s,'wrapExport');
    if(!movie||caps.ext){
      const label=gift?uiString('음악 엽서 저장'):movie?caps.ext.toUpperCase()+uiString(' 만들기'):uiString('PNG 저장');
      out+='<div class="save-buttons"><button class="primary wide" data-action="download">'+icon(movie?'film':'download')+label+'</button>';
      if(!gift&&!movie&&navigator.share&&navigator.canShare)out+=uiString('<button class="light" data-action="share" aria-label="이미지 공유" title="이미지 공유">')+icon('share')+'</button>';
      out+='</div>';
    }
    if(gift||opts.mode==='image')out+='<button id="exportPrint" class="light wide" data-do="prints">'+icon('printer')+uiString('인화소<small>A4 · PDF / PNG</small>')+icon('chevron')+'</button>';
    $('exportControls').innerHTML=out;
    if($('movieReel'))$('movieReel').onchange=async e=>{
      discard();
      if(!e.target.checked){opts.slides=null;form();return}
      const panel=$('exportControls'),attempt=seq;
      panel.inert=true;panel.setAttribute('aria-busy','true');
      try{
        const photos=await filmCards(s.reel,s);
        if(seq===attempt){opts.slides=photos;opts.turn=false;opts.verse=false;form()}
      }catch(err){
        if(seq===attempt){e.target.checked=false;onError(err)}
      }finally{
        panel.inert=false;panel.removeAttribute('aria-busy');
      }
    };
    if($('verseOn'))$('verseOn').onchange=e=>{
      discard();opts.verse=e.target.checked;if(opts.verse){opts.turn=false;opts.slides=null}form();
    };
    if($('clipStart')){
      const readRange=()=>{$('clipRange').value=clock(opts.start)+' – '+clock(Math.round(opts.start+opts.seconds))};
      readRange();
      $('clipStart').oninput=e=>{
        releaseClip();opts.start=Number(e.target.value);readRange();
        modalBody.querySelector('[data-action=listen]').innerHTML=icon('play');
      };
      $('clipStart').onchange=preview;
      $('movieTurn').onchange=e=>{discard();opts.turn=e.target.checked;if(opts.turn){opts.verse=false;opts.slides=null}form()};
    }
    preview();
  }
  function toggleClip(btn){
    if(clipNode){cancelAnimationFrame(animation);releaseClip();return}
    const node=new Audio(track.url);clipNode=node;
    const stop=()=>{
      if(clipNode!==node)return;
      cancelAnimationFrame(animation);releaseClip();
    };
    node.volume=player.volume;node.muted=player.muted;
    const cursor=btn.id==='versePlay'?Number($('verseTime').value):0;
    node.currentTime=opts.start+(cursor<opts.seconds-.15?cursor:0);
    node.onended=stop;node.onerror=stop;
    const checkEnd=()=>{
      if(clipNode!==node)return;
      const remaining=opts.start+opts.seconds-node.currentTime;
      if(remaining<=.015){stop();return}
      clearTimeout(clipTimer);clipTimer=setTimeout(checkEnd,Math.max(40,remaining*1000));
    };
    node.onplaying=()=>{
      if(clipNode!==node)return;
      checkEnd();preview();
      for(const el of $$('#versePlay,[data-action=listen]',modalBody))el.innerHTML=icon('pause');
    };
    node.play().catch(stop);
  }
  async function movie(){
    discard();lockDialog(true);
    controller=new AbortController();
    const signal=controller.signal;
    const right=$('exportControls');
    const previewBox=$('exportPreview');
    const still=posterRenderer({...opts,turn:false},.52);
    previewBox.replaceChildren(still.draw(1,true));
    $$('.export-tabs button',modalBody).forEach(b=>b.disabled=true);
    right.innerHTML=uiString('<div class="ex-intro"><h3>레코드를 영상으로 만드는 중</h3><p class="note" id="statusLine">이 창을 열어 두세요.</p></div><div class="encode-progress"><progress id="encoding" max="1" value="0"></progress><output id="progressNumber" aria-live="polite">0%</output></div><button class="light wide" data-action="cancel">취소</button>');
    try{
      const result=await makeMovie({...opts},signal,(ratio,live)=>{
        if(signal.aborted)return;
        $('encoding').value=ratio;
        $('progressNumber').value=Math.floor(100*ratio)+'%';
        if(live)$('statusLine').textContent=uiString('실시간으로 녹화하고 있어요. 이 창을 앞에 두세요.');
      });
      if(signal.aborted){form();return}
      clip=result;
      const video=document.createElement('video');
      activeURL=URL.createObjectURL(clip.blob);video.src=activeURL;
      video.controls=true;video.playsInline=true;video.preload='auto';
      video.onloadedmetadata=()=>{if(video.currentTime===0)video.currentTime=Math.min(.85,opts.seconds*.18)};
      video.volume=player.volume;video.muted=player.muted;
      previewBox.replaceChildren(video);
      right.innerHTML='<div class="ex-intro"><b class="eyebrow">'+clip.ext.toUpperCase()+' · '+(clip.blob.size/1048576).toFixed(1)+uiString(' MB</b><h3>영상이 완성됐어요</h3><p>')+formats[opts.format].name+' · '+clock(Math.round(opts.seconds))+' · '+(opts.slides?uiString('필름 편지'):opts.turn||opts.verse?uiString('편지 포함'):uiString('앞면만'))+'</p><p class="note" id="clipSize"></p></div>'+
        uiString('<button class="light wide" data-action="again">설정 다시 고르기</button><div class="save-buttons"><button class="primary wide" data-action="saveMovie">')+icon('download')+uiString('영상 저장</button>')+
        (navigator.share&&navigator.canShare?uiString('<button class="light" data-action="sendMovie" title="영상 공유" aria-label="영상 공유">')+icon('share')+'</button>':'')+'</div>';
      video.addEventListener('loadedmetadata',()=>{if($('clipSize'))$('clipSize').textContent=video.videoWidth+' × '+video.videoHeight},{once:true});
    }catch(error){
      form();
      if(!signal.aborted)throw error.userMessage?error:fail(uiString('영상을 만들지 못했어요. 더 짧은 길이나 다른 브라우저를 시도해 보세요.'));
    }finally{
      controller=null;lockDialog(false);$$('.export-tabs button',modalBody).forEach(b=>b.disabled=false);
    }
  }
  async function saveBlob(blob,name,share){
    if(share&&navigator.share){
      const file=new File([blob],name,{type:blob.type});
      if(navigator.canShare?.({files:[file]})){
        try{await navigator.share({files:[file]});return}
        catch(e){if(e.name==='AbortError')return}
      }
      throw fail(uiString('이 기기에서 이 형식을 바로 공유할 수 없어요. 먼저 파일로 저장해 주세요.'));
    }
    download(blob,name);
  }
  async function select(action,button){
    if(action==='cancel'){controller?.abort();return}
    if(modalLocked)return;
    const val=button.dataset.value;
    if(action==='listen'){toggleClip(button);return}
    if(action==='preview'){await previewGift();return}
    if(['saveMovie','sendMovie'].includes(action)&&clip){
      await saveBlob(clip.blob,filename(s.title)+uiString(' - 레코드.')+clip.ext,action==='sendMovie');return;
    }
    if(action==='download'||action==='share'){
      if(opts.mode==='movie'){await movie();return}
      const attempt=++seq;
      button.disabled=true;
      try{
        if(opts.mode==='gift'){
          const data=await giftHTML();
          if(seq===attempt)downloadGift(data);
        }else{
          const canvas=posterRenderer({...opts,turn:false,start:0,seconds:track.duration}).draw();
          const blob=await blobCanvas(canvas);
          if(seq===attempt)await saveBlob(blob,filename(s.title)+' - '+formats[opts.format].name+'.png',action==='share');
        }
      }finally{button.disabled=false}
      return;
    }
    discard();
    if(action==='mode'){
      $('exportControls').inert=false;$('exportControls').removeAttribute('aria-busy');
      if(opts.mode!==val){opts.verse=false;opts.turn=false;opts.slides=null}
      opts.mode=val;capsule=false;
      if(val==='movie'&&['letter','cover'].includes(opts.format))opts.format='story';
    }
    if(['look','format','timing'].includes(action))opts[action]=val;
    if(['letter','cover'].includes(opts.format))opts.verse=false;
    if(action==='duration'){
      opts.seconds=Number(val);opts.start=Math.min(opts.start,track.duration-opts.seconds);
    }
    form();
  }
  showDialog(uiString('내보내기'),html,'export-view',select,cleanup);
  form();
}


// The same four controls serve a desktop rail and a thumb-height dock.
const narrowScreen=matchMedia('(max-width:820px)');
// After a pan or pinch, some mobile browsers emit touchend without a click.
// For a single stationary tap, replace that implicit click with one explicit click.
function bindGestureConfirm(button){
  let first=null;
  const clear=()=>{first=null};
  const moved=t=>!first||!t||t.identifier!==first.identifier||
    Math.hypot(t.clientX-first.clientX,t.clientY-first.clientY)>10;
  button.addEventListener('touchstart',e=>{
    first=e.touches.length===1&&!button.disabled?e.touches[0]:null;
  },{passive:true});
  button.addEventListener('touchmove',e=>{
    if(e.touches.length!==1||moved(e.touches[0]))clear();
  },{passive:true});
  button.addEventListener('touchcancel',clear);
  button.addEventListener('touchend',e=>{
    const last=e.changedTouches[0];
    const fixed=!e.touches.length&&!moved(last);
    clear();
    if(!fixed||button.disabled||!button.isConnected)return;
    if(!button.contains(document.elementFromPoint(last.clientX,last.clientY)))return;
    if(!e.cancelable)return;
    e.preventDefault();
    button.click();
  },{passive:false});
}
// The postbox does not mount the editor. Keep its reply sheet usable, too.
function fitDialogKeyboard(){
  const viewport=window.visualViewport;
  if(!viewport)return;
  let pending=0;
  function resize(){
    clearTimeout(pending);
    const active=document.activeElement;
    const visible=modal.open&&modal.matches('.pack-room,.reply-room,.crate-view,.press-lab,.inbox-view,.film-lab')&&
      viewport.scale<1.1&&innerHeight-viewport.height>110;
    modal.toggleAttribute('data-keyboard',visible);
    if(!visible){
      modal.style.removeProperty('--form-top');
      modal.style.removeProperty('--form-height');
      return;
    }
    modal.style.setProperty('--form-top',Math.round(viewport.offsetTop)+'px');
    modal.style.setProperty('--form-height',Math.floor(viewport.height)+'px');
    if(!modal.contains(active)||!active.matches('input,textarea'))return;
    pending=setTimeout(()=>{
      if(document.activeElement!==active||!modal.open)return;
      const body=modalBody.getBoundingClientRect(),field=active.getBoundingClientRect();
      const footer=modal.querySelector('.wrap-actions,.press-footer,.film-end')?.offsetHeight||0;
      const bottom=body.bottom-footer-9,top=body.top+9;
      if(field.top<top)modalBody.scrollTop+=field.top-top;
      else if(field.bottom>bottom)modalBody.scrollTop+=Math.min(field.top-top,field.bottom-bottom);
    },90);
  }
  for(const name of ['resize','scroll'])viewport.addEventListener(name,resize);
  modal.addEventListener('focusin',resize);
  modal.addEventListener('close',resize);
  modal.addEventListener('pointerdown',()=>clearTimeout(pending),{passive:true});
}
function sheetTop(){
  return Math.max(0,scrollY+$('editor').getBoundingClientRect().top-
    (document.querySelector('.mast').offsetHeight-document.querySelector('.mast .studio-home').offsetHeight));
}
function slidePage(y,animate=true){
  window.scrollTo({top:Math.max(0,y),behavior:animate&&animates()?'smooth':'instant'});
}
function moveSheet(open,animate=true){slidePage(open?sheetTop():0,animate)}
function visitPanel(repeated){
  if(scrollY>sheetTop()*.68){moveSheet(true);return}
  // Keep the record in view when choosing a photo. Make room for text entry on short screens.
  const room=innerHeight-$('dock').offsetHeight-$('editor').getBoundingClientRect().top;
  const need=activeTab==='letter'?315:activeTab==='music'?595:204;
  if(repeated||innerHeight<520)moveSheet(true);
  else if(room<need)slidePage(Math.min(sheetTop(),scrollY+need-room));
}
function initPhoneControls(){
  const dock=$('dock'),send=document.querySelector('.send'),mast=document.querySelector('.top-actions');
  const grip=$('sheetGrip'),sleeve=$('sleeve'),sheet=$('editor');
  let queued=false,gesture=null,swipe=null,gripDragged=false,turned=false;
  function reflect(){
    queued=false;
    if(!narrowScreen.matches)return;
    const open=scrollY>sheetTop()*.66;
    grip.setAttribute('aria-expanded',String(open));
    grip.setAttribute('aria-label',open?uiString('레코드 크게 보기'):uiString('편집 영역 펼치기'));
  }
  function onScroll(){
    if(!queued&&narrowScreen.matches){queued=true;requestAnimationFrame(reflect)}
  }
  function layout(){
    const parent=narrowScreen.matches?dock:mast;
    if(send.parentNode!==parent)parent.append(send);
    if(!narrowScreen.matches){
      document.documentElement.classList.remove('typing');
    }else miniature();
    reflect();
  }
  layout();
  narrowScreen.addEventListener('change',layout);
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll,{passive:true});
  $('language').addEventListener('change',reflect);
  // A tap immediately after dragging the sheet can end without a synthetic click.
  // Handle a stationary finger on the miniature once, retaining the native keyboard click.
  const mini=document.querySelector('.mini-deck');
  let start=null;
  mini.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
  mini.addEventListener('touchcancel',()=>{start=null});
  mini.addEventListener('touchend',e=>{
    const point=e.changedTouches[0],from=start;
    start=null;
    if(!from||!e.cancelable||e.touches.length||Math.hypot(point.clientX-from.clientX,point.clientY-from.clientY)>10)return;
    e.preventDefault();moveSheet(false);
  },{passive:false});
  grip.onclick=e=>{
    if(e.detail&&gripDragged)return;
    moveSheet(grip.getAttribute('aria-expanded')!=='true');
  };
  grip.onpointerdown=e=>{
    if(e.button||!e.isPrimary)return;
    gripDragged=false;
    grip.setPointerCapture(e.pointerId);
    gesture={id:e.pointerId,start:scrollY,at:e.clientY,distance:0};
  };
  grip.addEventListener('touchmove',e=>{
    if(gesture&&e.cancelable)e.preventDefault();
  },{passive:false});
  grip.onpointermove=e=>{
    if(gesture?.id!==e.pointerId)return;
    gesture.distance=gesture.at-e.clientY;
    if(Math.abs(gesture.distance)>4)slidePage(Math.min(sheetTop(),gesture.start+gesture.distance),false);
  };
  grip.onpointerup=grip.onpointercancel=e=>{
    if(gesture?.id!==e.pointerId)return;
    const d=gesture.distance;
    if(Math.abs(d)>5){
      gripDragged=true;
      moveSheet(Math.abs(d)>28?d>0:scrollY>sheetTop()*.5);
    }
    gesture=null;
  };
  // Horizontal swipes turn the sleeve. Vertical drags remain native scrolls.
  sleeve.addEventListener('pointerdown',e=>{
    turned=false;
    swipe=e.isPrimary&&!e.button&&narrowScreen.matches?{id:e.pointerId,x:e.clientX,y:e.clientY}:null;
    if(swipe)sleeve.setPointerCapture(e.pointerId);
  });
  sleeve.addEventListener('pointercancel',()=>{swipe=null});
  sleeve.addEventListener('pointerup',e=>{
    if(swipe?.id!==e.pointerId)return;
    const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;
    swipe=null;
    const tapped=e.pointerType==='touch'&&Math.hypot(dx,dy)<11;
    if(tapped||(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)*1.4)){
      turned=true;
      flipTo(side==='a'?'b':'a');
    }
  });
  sleeve.addEventListener('click',e=>{
    if(e.detail&&turned){e.preventDefault();e.stopImmediatePropagation()}
  },true);
  // Use actual visible bounds when a phone's on-screen keyboard overlays the layout.
  const root=document.documentElement,view=window.visualViewport;
  let pending=0;
  function fitKeyboard(){
    const field=document.activeElement;
    const writing=narrowScreen.matches&&sheet.contains(field)&&field.matches('input[type=text],textarea');
    const raised=writing&&view&&innerHeight-view.height>110&&view.scale<1.1;
    root.classList.toggle('typing',!!raised);
    root.style.setProperty('--keyboard-space',raised?Math.ceil(innerHeight-view.height)+'px':'0px');
    clearTimeout(pending);
    if(writing)pending=setTimeout(()=>{
      if(document.activeElement!==field||modal.open)return;
      const r=field.getBoundingClientRect();
      const top=Math.max(view?.offsetTop||0,document.querySelector('.mast').getBoundingClientRect().bottom)+12;
      const bottom=(view?view.offsetTop+view.height:innerHeight)-(raised?12:dock.offsetHeight+14);
      if(r.height>bottom-top&&r.top<top)return;
      const diff=r.top<top?r.top-top:r.bottom>bottom?Math.min(r.bottom-bottom,r.top-top):0;
      if(Math.abs(diff)>1)slidePage(scrollY+diff,false);
    },150);
  }
  view?.addEventListener('resize',fitKeyboard);
  // Respect the user's next tap if focus just changed while the keyboard was settling.
  document.addEventListener('pointerdown',()=>clearTimeout(pending),{capture:true,passive:true});
  sheet.addEventListener('focusin',fitKeyboard);
  sheet.addEventListener('focusout',()=>requestAnimationFrame(fitKeyboard));
}


// One Apply creates one project history entry. Undo inside this editor works per gesture.
async function stickerStudio(){
  const s=state();
  await rendered();
  if(state()!==s||modal.open)return;
  const base=canvasOf(940);
  paintCover(base,cachedCrop,{...s,stickers:[]});
  const copy=list=>list.map(row=>row.slice());
  let rows=copy(s.stickers||[]),selected=rows.length-1,drag=null,sliding=null;
  const past=[],future=[],pointers=new Map();
  const control=(action,symbol,label)=>'<button class="circle" data-action="'+action+'" aria-label="'+label+'" title="'+label+'">'+icon(symbol)+'</button>';
  const palette=stickerNames.map((label,i)=>'<button data-action="add" data-id="'+i+'" title="'+label+'" aria-label="'+label+'"><canvas width="132" height="132"></canvas></button>').join('');
  const range=(id,label,min,max,step,value)=>'<label class="decal-range">'+label+'<input type="range" id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'"><output for="'+id+'"></output></label>';
  const content='<div class="decal-layout"><div class="decal-left">'+
    uiString('<canvas id="decalBoard" width="940" height="940" tabindex="0" role="group" aria-label="스티커 위치 조정" aria-describedby="decalHelp"></canvas>')+
    '<div class="decal-bar">'+control('undoSticker','undo',uiString('실행 취소'))+control('redoSticker','redo',uiString('다시 실행'))+
    uiString('<button id="decalNext" data-action="nextSticker" aria-label="다음 스티커 선택"></button>')+
    control('raiseSticker','topLayer',uiString('맨 앞으로'))+control('removeSticker','delete',uiString('삭제'))+'</div></div>'+
    uiString('<div class="decal-right"><div class="decal-caption"><strong>스티커</strong><span id="decalTotal"></span></div>')+
    '<div class="decal-palette">'+palette+'</div>'+
    '<div class="decal-settings">'+range('decalSize',uiString('크기'),105,425,5,215)+range('decalAngle',uiString('기울기'),-180,180,1,0)+'</div>'+
    uiString('<p class="note" id="decalHelp">한 번 눌러 붙이고 끌어서 옮겨요. 두 손가락으로 크기와 각도를 바꿀 수 있어요.</p>')+
    '<span class="decal-live" role="status" id="decalLive"></span></div></div>'+
    uiString('<div class="button-row"><button class="light" data-action="clearStickers">모두 떼기</button><button data-action="applyStickers" class="primary">스티커 적용</button></div>');
  showDialog(uiString('커버 스티커'),content,'decals',onAction);
  const board=$('decalBoard'),g=board.getContext('2d'),size=$('decalSize'),angle=$('decalAngle');
  const button=fn=>modal.querySelector('[data-action="'+fn+'"]');
  $$('.decal-palette canvas',modal).forEach((c,i)=>drawDecal(c,i));
  const snapshot=()=>({rows:copy(rows),selected});
  function save(before){
    if(!before||JSON.stringify(rows)===JSON.stringify(before.rows))return;
    past.push(before);if(past.length>45)past.shift();
    future.length=0;sync();
  }
  function travel(from,to){
    if(!from.length)return;
    to.push(snapshot());({rows,selected}=from.pop());
  }
  function place(row,x,y,width,rotation){
    const w=clamp(Math.round(width/5)*5,105,425);
    const a=Math.round(rotation)%360;
    const deg=a>180?a-360:a< -180?a+360:a;
    const margin=Math.ceil(w*.495);
    return [row[0],clamp(Math.round(x),margin,1000-margin),clamp(Math.round(y),margin,1000-margin),w,deg];
  }
  function render(){
    g.setTransform(1,0,0,1,0,0);g.drawImage(base,0,0);
    g.save();g.scale(.94,.94);printStickers(g,rows);
    const row=rows[selected];
    if(row){
      const [,x,y,w,deg]=row;
      g.save();g.translate(x,y);g.rotate(deg*Math.PI/180);
      const d=w/2+5;
      g.strokeStyle='#292622b5';g.lineWidth=6;g.strokeRect(-d,-d,d*2,d*2);
      g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(-d,-d,d*2,d*2);
      for(const a of [-d,d])for(const b of [-d,d]){
        g.beginPath();g.arc(a,b,9,0,Math.PI*2);g.fillStyle='#fff';g.fill();
        g.strokeStyle='#db432b';g.stroke();
      }
      g.restore();
      size.value=w;angle.value=deg;
    }
    g.restore();
    for(const el of [size,angle])el.nextElementSibling.textContent=!row?'–':el===size?(+el.value/10)+'%':el.value+'°';
  }
  function sync(){
    const current=rows[selected],name=current?stickerNames[current[0]]:uiString('선택 안 함');
    $('decalNext').textContent=name;
    $('decalNext').disabled=rows.length<2;
    $('decalTotal').textContent=rows.length+' / 8';
    $('decalLive').textContent=name+' · '+rows.length+' / 8';
    button('undoSticker').disabled=!past.length;
    button('redoSticker').disabled=!future.length;
    button('removeSticker').disabled=!current;
    button('raiseSticker').disabled=!current||selected===rows.length-1;
    button('clearStickers').disabled=!rows.length;
    for(const b of $$('.decal-palette button',modal))b.disabled=rows.length>=8;
    size.disabled=angle.disabled=!current;
    render();
  }
  function onAction(action,b){
    if(drag)return;
    const before=snapshot();
    if(action==='add'&&rows.length<8){
      const positions=[[779,728,-12],[210,629,14],[755,194,12],[255,212,-9],[500,800,-4],[500,540,4],[178,380,-20],[819,442,19]];
      const [x,y,deg]=positions[rows.length];
      rows.push([+b.dataset.id,x,y,235,deg]);selected=rows.length-1;
    }else if(action==='undoSticker'){travel(past,future);sync();return}
    else if(action==='redoSticker'){travel(future,past);sync();return}
    else if(action==='nextSticker'&&rows.length)selected=(selected+1)%rows.length;
    else if(action==='removeSticker'&&selected>=0){rows.splice(selected,1);selected=Math.min(selected,rows.length-1)}
    else if(action==='raiseSticker'&&selected>=0){rows.push(rows.splice(selected,1)[0]);selected=rows.length-1}
    else if(action==='clearStickers'){rows=[];selected=-1}
    else if(action==='applyStickers'){
      closeDialog();
      if(JSON.stringify(s.stickers||[])!==JSON.stringify(rows))change({stickers:copy(rows)});
      showSide('a');
      return;
    }
    save(before);sync();
  }
  function point(e){
    const r=board.getBoundingClientRect();
    return {x:(e.clientX-r.left)*1000/r.width,y:(e.clientY-r.top)*1000/r.height};
  }
  function pose(){
    const [a,b]=pointers.values();
    return b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2,r:Math.max(8,Math.hypot(a.x-b.x,a.y-b.y)),t:Math.atan2(b.y-a.y,b.x-a.x)}:{...a,r:1,t:0};
  }
  function begin(){
    drag={pose:pose(),row:rows[selected].slice(),before:drag?.before||snapshot()};
  }
  board.onpointerdown=e=>{
    if(e.button||pointers.size>=2||!rows.length)return;
    const pos=point(e);
    if(!pointers.size){
      const target=rows.findLastIndex(([,x,y,w])=>Math.hypot(x-pos.x,y-pos.y)<Math.max(w*.57,69));
      if(target!==-1)selected=target;
      sync();
    }
    if(selected<0)return;
    e.preventDefault();
    board.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,pos);begin();
  };
  board.onpointermove=e=>{
    if(!pointers.has(e.pointerId)||!drag)return;
    pointers.set(e.pointerId,point(e));
    const now=pose(),origin=drag.pose,row=drag.row;
    rows[selected]=place(row,row[1]+now.x-origin.x,row[2]+now.y-origin.y,row[3]*now.r/origin.r,row[4]+(now.t-origin.t)*180/Math.PI);
    render();
  };
  board.addEventListener('touchmove',e=>{if(drag&&e.cancelable)e.preventDefault()},{passive:false});
  board.onpointerup=board.onpointercancel=board.onlostpointercapture=e=>{
    if(!pointers.delete(e.pointerId))return;
    if(pointers.size)begin();
    else{save(drag.before);drag=null;sync()}
  };
  board.onkeydown=e=>{
    if(drag||selected<0||e.altKey||e.metaKey||e.ctrlKey)return;
    const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
    if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();onAction('removeSticker');return}
    if(!delta)return;
    e.preventDefault();
    const row=rows[selected],distance=e.shiftKey?30:6,before=snapshot();
    rows[selected]=place(row,row[1]+delta[0]*distance,row[2]+delta[1]*distance,row[3],row[4]);
    save(before);render();
  };
  for(const el of [size,angle]){
    el.oninput=()=>{
      if(selected<0)return;
      sliding??=snapshot();
      const row=rows[selected];
      rows[selected]=place(row,row[1],row[2],+size.value,+angle.value);
      render();
    };
    el.onchange=el.onblur=()=>{if(sliding){save(sliding);sliding=null}};
  }
  sync();
}


// A stamp is bounded, resolution-independent pen data. Never interpret imported markup.
const penColors=['#272d3c','#ee4f36','#2366bb','#248458','#e49611','#ad62bf','#fff8e6'];
const penWidths=[4,9,17];
const maxStrokes=64,maxPoints=1600;
const pointCount=rows=>rows.reduce((n,row)=>n+row.length/2-1,0);
function validStamp(rows){
  if(!Array.isArray(rows)||rows.length>maxStrokes)return false;
  let count=0;
  for(const row of rows){
    if(!Array.isArray(row)||row.length<4||row.length%2!==0)return false;
    count+=row.length/2-1;
    if(count>maxPoints||!row.every(v=>Number.isInteger(v)&&v>=0&&v<=255))return false;
    if(row[0]>=penColors.length||row[1]>=penWidths.length)return false;
  }
  return true;
}
function packStamp(rows){
  const data=[];
  for(const line of rows)data.push(line.length>>8,line.length&255,...line);
  return btoa(String.fromCharCode(...data));
}
function unpackStamp(encoded){
  if(typeof encoded!=='string'||encoded.length>4700)throw Error('stamp');
  const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0)),rows=[];
  for(let i=0;i<bytes.length;){
    const count=bytes[i]*256+bytes[i+1];i+=2;
    if(!count||count+i>bytes.length||rows.length>=maxStrokes)throw Error('stroke');
    rows.push(Array.from(bytes.subarray(i,i+count)));i+=count;
  }
  if(!validStamp(rows))throw Error('drawing');
  return rows;
}
function inkStamp(canvas,rows){
  const g=canvas.getContext('2d');
  g.setTransform(canvas.width/256,0,0,canvas.height/256,0,0);
  g.fillStyle=penColors[6];g.fillRect(0,0,256,256);
  g.lineCap=g.lineJoin='round';
  for(const row of rows){
    const [color,pen,x,y]=row;
    g.beginPath();g.strokeStyle=penColors[color];g.lineWidth=penWidths[pen];
    g.moveTo(x,y);
    if(row.length===4)g.lineTo(x+.03,y+.03);
    else{
      for(let i=4;i+3<row.length;i+=2){
        g.quadraticCurveTo(row[i],row[i+1],(row[i]+row[i+2])/2,(row[i+1]+row[i+3])/2);
      }
      g.lineTo(row[row.length-2],row[row.length-1]);
    }
    g.stroke();
  }
  return canvas;
}
let lastStamp=null;
function stampSquare(rows){
  if(rows!==lastStamp?.rows)lastStamp={rows,canvas:inkStamp(canvasOf(512),rows)};
  return lastStamp.canvas;
}
function stampStudio(){
  const s=state(),history=[],future=[];
  let strokes=s.stampArt?.slice()||[],color=1,width=1,active=null,penId=null;
  const colors=[uiString('만년필'),uiString('다홍'),uiString('바다색'),uiString('풀잎'),uiString('골드'),uiString('포도색'),uiString('지우개')];
  const tips=[uiString('가늘게'),uiString('보통 굵기'),uiString('굵게')];
  const swatches=colors.map((name,i)=>'<button aria-label="'+name+'" data-action="color" data-index="'+i+'" style="--swatch:'+penColors[i]+'">'+(i===6?icon('erase'):'<i></i>')+'</button>').join('');
  const pens=tips.map((title,i)=>'<button data-action="width" data-index="'+i+'" aria-label="'+title+'"><i style="--size:'+penWidths[i]+'px"></i></button>').join('');
  const html=uiString('<div class="pen-board"><div class="stamp-preview"><div class="perfs"><canvas id="stampPad" tabindex="0" role="img" width="650" height="650" aria-label="손그림 그리는 칸"></canvas><div class="airline"><span>RECORD LETTER</span><span>AIR MAIL &nbsp; 01</span></div></div></div>')+
    uiString('<div class="pen-controls"><div class="stroke-tools"><button class="circle" data-action="back" aria-label="실행 취소">')+icon('undo')+uiString('</button><button class="circle" data-action="forth" aria-label="다시 실행">')+icon('redo')+'</button>'+
    uiString('<div class="pen-sizes" role="group" aria-label="펜 굵기">')+pens+uiString('</div><button class="circle" data-action="blank" aria-label="모두 지우기">')+icon('delete')+'</button></div>'+
    uiString('<div class="pen-colors" role="group" aria-label="펜 색상">')+swatches+'</div>'+
    '<div class="duo pen-templates"><button class="light" data-action="heart">'+icon('heart')+uiString('하트 넣기</button><button class="light" data-action="star">')+icon('sparkles')+uiString('별 넣기</button></div>')+
    uiString('<p class="note" role="status" id="penTip">손가락으로 그림을 그려 보세요. 우표도 편지와 함께 전달돼요.</p></div></div>')+
    uiString('<div class="button-row"><button class="light" data-action="photoStamp">사진 우표로</button><button class="primary" data-action="useStamp">우표 붙이기</button></div>');
  showDialog(uiString('손그림 우표'),html,'pen-room',action);
  const pad=$('stampPad'),tip=$('penTip'),message=tip.textContent;
  const control=key=>modal.querySelector('[data-action="'+key+'"]');
  const warn=()=>{tip.textContent=uiString('우표가 가득 찼어요. 이전 선을 지우고 다시 그려 주세요.')};
  function reflect(){
    for(const b of $$('.pen-colors button',modal))b.setAttribute('aria-pressed',String(+b.dataset.index===color));
    for(const b of $$('.pen-sizes button',modal))b.setAttribute('aria-pressed',String(+b.dataset.index===width));
    control('back').disabled=!history.length;control('forth').disabled=!future.length;
    control('blank').disabled=control('useStamp').disabled=!strokes.length;
    control('heart').disabled=control('star').disabled=color===6;
    tip.textContent=message;
    inkStamp(pad,strokes);
  }
  function commit(next){
    if(!validStamp(next)){warn();inkStamp(pad,strokes);return}
    history.push(strokes);
    if(history.length>72)history.shift();
    future.length=0;strokes=next;reflect();
  }
  function action(kind,b){
    if(active)return;
    if(kind==='photoStamp'||kind==='useStamp'){
      change({stamp:true,stampArt:kind==='photoStamp'?[]:strokes});
      closeDialog();showSide('b');
      return;
    }
    if(kind==='color')color=+b.dataset.index;
    if(kind==='width')width=+b.dataset.index;
    if(kind==='blank'){commit([]);return}
    if(kind==='back'&&history.length){future.push(strokes);strokes=history.pop()}
    if(kind==='forth'&&future.length){history.push(strokes);strokes=future.pop()}
    if(kind==='heart'||kind==='star'){
      const row=[color,width];
      if(kind==='heart'){
        for(let j=0;j<=48;j++){
          const t=j*Math.PI/24;
          row.push(Math.round(128+91*Math.sin(t)**3),Math.round(116-5.6*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))));
        }
      }else{
        for(let j=0;j<=10;j++){
          const a=j*Math.PI/5-Math.PI/2,r=j%2?48:99;
          const p=[Math.round(128+Math.cos(a)*r),Math.round(130+Math.sin(a)*r)];
          row.push(...p,...p);
        }
      }
      commit([...strokes,row]);return;
    }
    reflect();
  }
  function append(e){
    const rect=pad.getBoundingClientRect(),line=active;
    for(const t of e.getCoalescedEvents?.()?.length?e.getCoalescedEvents():[e]){
      const x=clamp(Math.round((t.clientX-rect.left)*256/rect.width),0,255);
      const y=clamp(Math.round((t.clientY-rect.top)*256/rect.height),0,255);
      const n=line.length;
      if(n>=4&&Math.hypot(x-line[n-2],y-line[n-1])<2)continue;
      // Collapse collinear samples without removing corners.
      if(n>=6){
        const dx=x-line[n-4],dy=y-line[n-3],a=line[n-2]-line[n-4],b=line[n-1]-line[n-3];
        if(a*dx+b*dy>a*a+b*b&&Math.abs(dx*b-dy*a)<.84*Math.hypot(dx,dy))line.splice(n-2);
      }
      if(pointCount(strokes)+line.length/2-1>=maxPoints){warn();break}
      line.push(x,y);
    }
    if(line.length>2)inkStamp(pad,[...strokes,line]);
  }
  pad.onpointerdown=e=>{
    if(active||e.button||!e.isPrimary)return;
    if(strokes.length>=maxStrokes||pointCount(strokes)>=maxPoints){warn();return}
    e.preventDefault();penId=e.pointerId;pad.setPointerCapture(penId);active=[color,width];append(e);
  };
  pad.onpointermove=e=>{if(penId===e.pointerId&&active)append(e)};
  pad.addEventListener('touchmove',e=>{if(active&&e.cancelable)e.preventDefault()},{passive:false});
  pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=e=>{
    if(e.pointerId!==penId||!active)return;
    if(e.type==='pointerup')append(e);
    const line=active;active=penId=null;
    if(line.length>=4)commit([...strokes,line]);else reflect();
  };
  reflect();
}
function writeLetter(){
  const s=state();
  const [,paper,ink,accent]=papers[s.paper];
  const editor='<div class="write-tools">'+
    uiString('<button class="circle" aria-label="글자 작게" data-action="smaller">A−</button><button class="circle" aria-label="글자 크게" data-action="larger">A+</button>')+
    '<span id="writeCount"></span><button class="light" id="toggleProof" data-action="proof"></button></div>'+
    uiString('<div id="letterProof" hidden><canvas width="830" height="830" id="proofCanvas" role="img" aria-label="편지 인쇄 미리보기"></canvas><p id="proofNote" class="note" hidden></p></div>')+
    uiString('<div class="writing-paper" id="notepad"><label><em>To.</em><input id="writeTo" maxlength="20" aria-label="받는 사람" placeholder="누구에게" type="text" autocomplete="off"></label>')+
    uiString('<textarea id="writeBody" maxlength="360" aria-label="편지 내용" placeholder="음악이 흐르는 동안 읽을 편지를 남겨 보세요."></textarea>')+
    uiString('<label><em>From.</em><input id="writeFrom" maxlength="20" aria-label="보내는 사람" placeholder="누가" type="text" autocomplete="off"></label></div>')+
    '<div class="write-end"><span id="writeStatus"></span><button class="primary" data-do="close">'+icon('check')+uiString('쓰기 완료</button></div>');
  let proof=false,px=19;
  const viewport=window.visualViewport;
  function fit(){
    if(!modal.open||!modal.classList.contains('writing'))return;
    modal.style.setProperty('--view-height',(viewport?.height||innerHeight)+'px');
    modal.style.setProperty('--view-top',(viewport?.offsetTop||0)+'px');
    modal.classList.toggle('short-view',(viewport?.height||innerHeight)<440);
    if(document.activeElement===$('writeBody')){
      const text=$('writeBody');
      if(text.selectionStart===text.value.length)text.scrollTop=text.scrollHeight;
    }
  }
  const mirror=new MutationObserver(()=>{$('writeStatus').textContent=$('autosave').textContent});
  function cleanup(){
    mirror.disconnect();
    viewport?.removeEventListener('resize',fit);viewport?.removeEventListener('scroll',fit);
    for(const k of ['--view-top','--view-height'])modal.style.removeProperty(k);
  }
  function sync(){
    $('writeCount').textContent=$('writeBody').value.length+' / 360';
    $('writeStatus').textContent=$('autosave').textContent;
    $('notepad').style.setProperty('--write-size',px+'px');
    $('toggleProof').innerHTML=proof?icon('pen')+uiString('이어 쓰기'):icon('eye')+uiString('인쇄 보기');
    for(const b of $$('.write-tools .circle',modal))b.disabled=proof||(b.dataset.action==='smaller'?px<=17:px>=27);
  }
  async function action(key){
    if(key==='smaller'||key==='larger')px=clamp(px+(key==='larger'?2:-2),17,27);
    if(key==='proof'){
      await rendered();
      if(!$('notepad'))return;
      proof=!proof;
      $('notepad').hidden=proof;$('letterProof').hidden=!proof;
      if(proof){
        $('proofCanvas').getContext('2d').drawImage($('letter'),0,0,830,830);
        $('proofNote').hidden=$('longLetter').hidden;
        $('proofNote').textContent=$('longLetter').textContent;
      }
    }
    sync();
  }
  showDialog(uiString('편지 쓰기'),editor,'writing',action,cleanup);
  const note=$('notepad');
  note.style.setProperty('--sheet-bg',paper);note.style.setProperty('--sheet-fg',ink);note.style.setProperty('--sheet-accent',accent);
  note.dataset.font=s.letterFont;
  for(const [field,k] of [['writeTo','to'],['writeBody','message'],['writeFrom','from']]){
    const el=$(field);
    el.value=s[k];
    el.oninput=()=>{change({[k]:el.value},'letter-'+k);sync()};
  }
  mirror.observe($('autosave'),{childList:true,subtree:true,characterData:true});
  viewport?.addEventListener('resize',fit);viewport?.addEventListener('scroll',fit);
  fit();sync();
}


// The room mirrors the editor's one audio element. Moving between views never restarts a song.
let roomSync=null;
function tintDesk(source){
  const tiny=canvasOf(4),g=tiny.getContext('2d');
  g.drawImage(source,0,0,4,4);
  const pixels=g.getImageData(0,0,4,4).data;
  const sample=(a,b,c,d)=>[0,1,2].map(k=>Math.round((pixels[4*a+k]+pixels[4*b+k]+pixels[4*c+k]+pixels[4*d+k])/4)).join(' ');
  const style=document.documentElement.style;
  style.setProperty('--dawn',sample(0,1,4,5));
  style.setProperty('--dusk',sample(10,11,14,15));
}
function toneArm(){
  return '<svg class="needle" aria-hidden="true" viewBox="0 0 360 360">'+
    '<defs><linearGradient id="metal"><stop stop-color="#6d695f"/><stop offset=".25" stop-color="#f7f4e5"/><stop offset=".52" stop-color="#b7b1a4"/><stop offset="1" stop-color="#59594f"/></linearGradient><radialGradient id="hub" cx=".35" cy=".25"><stop stop-color="#b4b4a4"/><stop offset=".6" stop-color="#6b6a63"/><stop offset="1" stop-color="#282825"/></radialGradient></defs>'+
    '<circle fill="#151516" cx="310" cy="52" r="31"/><circle fill="url(#hub)" cx="310" cy="50" r="28"/>'+
    '<g class="pivot"><rect x="301" y="8" width="18" height="55" rx="4" fill="url(#metal)"/>'+
    '<rect x="296" y="8" width="28" height="20" rx="3" fill="url(#metal)"/>'+
    '<path d="M310 49v146q0 16-12 25l-22 18" fill="none" stroke="#333430" stroke-width="11"/>'+
    '<path d="M310 49v146q0 16-12 25l-22 18" fill="none" stroke="#c6c6bc" stroke-width="8"/>'+
    '<path d="M308 49v146q0 15-12 24l-22 18" fill="none" stroke="#fff" stroke-width="2"/>'+
    '<rect x="300" y="54" width="20" height="39" rx="4" fill="url(#metal)"/>'+
    '<g transform="translate(276 238) rotate(52)"><rect x="-10" y="-12" width="20" height="37" rx="4" fill="#191917"/><rect x="-9" y="9" width="18" height="16" rx="2" fill="#ff5636"/><path d="M6-6h26" stroke="#e5e2db" stroke-width="4"/><circle cy="-3" r="2" fill="#e5e2db"/></g>'+
    '<circle fill="url(#metal)" stroke="#51514b" stroke-width="2" cx="310" cy="50" r="16"/><circle fill="url(#hub)" cx="310" cy="50" r="10"/></g></svg>';
}
function roomArt(id,origin,side=980){
  const c=$(id);
  c.width=c.height=side;
  const g=c.getContext('2d');
  g.imageSmoothingQuality='high';
  g.drawImage($(origin),0,0,side,side);
}
async function listeningRoom(){
  await rendered();
  const s=state(),song=currentSong(s);
  const html='<div class="room-stack">'+
    uiString('<div class="room-tabs" role="group" aria-label="화면 바꾸기">')+
      uiString('<button data-mode="vinyl">턴테이블</button><button data-mode="cover">커버</button><button data-mode="letter">편지</button>')+
      (s.cues?uiString('<button data-mode="lines">함께 읽기</button>'):'')+'</div>'+
    '<div id="roomMedia"><div class="plinth"><span class="room-mark">RL&nbsp; / &nbsp;33⅓</span><i class="lamp"></i>'+
      uiString('<button id="roomVinyl" aria-label="레코드 재생" data-do="play" title="레코드를 돌려 원하는 부분을 찾아보세요.">')+
      '<canvas id="roomDisc"></canvas><canvas id="roomShine"></canvas><i></i></button>'+toneArm()+'</div>'+
      uiString('<button id="roomPaper" aria-label="앨범 뒤집기" hidden><canvas id="roomPage"></canvas><canvas id="roomWeather" width="820" height="820" hidden></canvas></button><div class="cue-lines" id="roomLines" hidden>')+cueMarkup(s)+'</div></div>'+
    '<div class="room-player"><div class="room-now"><canvas id="roomThumb"></canvas><div><strong id="roomTrack"></strong><small id="roomLabel"></small></div>'+
      uiString('<button id="roomRepeat" data-do="repeat" aria-label="한 곡 반복">')+icon('repeat')+'</button></div>'+
      uiString('<div class="room-seek"><time id="roomAt"></time><input id="roomRange" type="range" min="0" max="1" step=".01" aria-label="재생 위치"><time id="roomEnd"></time></div>')+
      uiString('<div class="room-buttons"><button id="roomMute" data-do="mute" aria-label="음소거"></button>')+
        uiString('<button id="roomBack" aria-label="10초 뒤로">')+icon('backTen')+'</button><button id="roomPlay" data-do="play"></button>'+
        uiString('<button id="roomNext" aria-label="10초 앞으로">')+icon('aheadTen')+'</button>'+
        uiString('<button id="roomFlip" aria-label="앨범 뒤집기">')+icon('flip')+'</button></div>'+
      '<div class="room-level">'+icon('volume')+uiString('<input id="roomLevel" aria-label="음량" type="range" min="0" max="1" step="0.01"></div>')+
    '</div></div>';
  const mirror=()=>{
    const muted=player.muted||player.volume===0;
    $('roomMute').innerHTML=icon(muted?'muted':'volume');
    $('roomMute').setAttribute('aria-label',muted?uiString('음소거 해제'):uiString('음소거'));
    $('roomLevel').value=muted?0:player.volume;
    $('roomRepeat').setAttribute('aria-pressed',String(player.loop));
  };
  function key(e){
    if(!e.target.closest('button,input')&&e.code==='Space'){e.preventDefault();togglePlay()}
  }
  showDialog(uiString('감상실'),html,'listening',null,()=>{
    roomSync=null;sky?.stop();
    player.removeEventListener('volumechange',mirror);
    modal.removeEventListener('keydown',key);
  });
  const sky=s.weather?weatherLayer($('roomWeather'),s.weather):null;
  const zone=$('roomMedia'),disc=$('roomVinyl'),turntable=disc.parentNode,paper=$('roomPaper');
  roomArt('roomDisc','disc');roomArt('roomShine','shine');roomArt('roomThumb','cover',134);
  $('roomTrack').textContent=song.name;
  $('roomLabel').textContent=(s.title||uiString('제목 없는 레코드'))+'  ·  '+translateKnown(song.genre);
  if(s.tape)drawTapeLabel(s.tape,player.currentTime||0);
  function face(next){
    zone.dataset.face=next;
    $('roomWeather').hidden=!sky||next!=='cover';
    const lp=next==='vinyl';
    turntable.hidden=!lp;paper.hidden=lp||next==='lines';
    $('roomLines').hidden=next!=='lines';
    if(next==='lines')followCues($('roomLines'),player.currentTime/trackDuration(),true);
    else if(!lp)roomArt('roomPage',next,1200);
    for(const b of $$('.room-tabs button'))b.setAttribute('aria-pressed',String(b.dataset.mode===next));
  }
  function flip(){face(zone.dataset.face==='cover'?'letter':'cover')}
  for(const b of $$('.room-tabs button'))b.onclick=()=>face(b.dataset.mode);
  paper.onclick=flip;$('roomFlip').onclick=flip;
  const range=$('roomRange');
  const jump=t=>{if(player.readyState){player.currentTime=clamp(t,0,trackDuration());syncTime()}};
  for(const b of $$('#roomLines button'))b.onclick=()=>{jump(Number(b.dataset.beat)/10000*trackDuration());if(player.paused)startPlay()};
  range.oninput=()=>jump(Number(range.value));
  $('roomBack').onclick=()=>jump(player.currentTime-10);
  $('roomNext').onclick=()=>jump(player.currentTime+10);
  $('roomLevel').oninput=e=>{
    player.muted=false;player.volume=Number(e.target.value);mirror();
  };
  $('roomRepeat').onclick=()=>requestAnimationFrame(()=>{if($('roomRepeat'))mirror()});
  player.addEventListener('volumechange',mirror);
  modal.addEventListener('keydown',key);
  discGesture(disc,$('roomDisc'),player,startPlay,syncTime);
  let wasPlaying=null;
  roomSync=(time,duration)=>{
    const live=!player.paused&&!player.ended;
    if(live!==wasPlaying){
      wasPlaying=live;
      const label=live?uiString('일시 정지'):uiString('재생');
      zone.classList.toggle('running',live);
      $('roomPlay').innerHTML=icon(live?'pause':'play');
      $('roomPlay').setAttribute('aria-label',label);disc.setAttribute('aria-label',label);
    }
    const ratio=clamp(time/duration,0,1);
    if(!$('roomLines').hidden)followCues($('roomLines'),ratio);
    zone.style.setProperty('--needle',(1.5+ratio*18.5).toFixed(2)+'deg');
    range.max=duration;range.value=time;range.style.setProperty('--progress',ratio*100+'%');
    range.setAttribute('aria-valuetext',clock(time)+' / '+clock(duration));
    $('roomAt').textContent=clock(time);$('roomEnd').textContent=clock(Math.round(duration));
  };
  face('vinyl');mirror();syncTime();
}


// Cell coordinates are integers to keep shared layouts small and deterministic.
const collageFrames=[
  [[0,0,.5,1],[.5,0,.5,1]],
  [[0,0,1,.5],[0,.5,1,.5]],
  [[0,0,.6,1],[.6,0,.4,.5],[.6,.5,.4,.5]],
  [[0,0,.5,.5],[.5,0,.5,.5],[0,.5,.5,.5],[.5,.5,.5,.5]],
  [[0,0,1/3,1],[1/3,0,1/3,1],[2/3,0,1/3,1]]
];
const collageMats=['#fff8ea','#24221d','#ffb89d'];
function validCollage(value,allowFiles){
  if(!value||typeof value!=='object'||Array.isArray(value))return false;
  const {layout,gap,mat,cells}=value;
  if(![layout,gap,mat].every(Number.isInteger)||!collageFrames[layout]||gap<0||gap>30||!collageMats[mat])return false;
  if(!Array.isArray(cells)||cells.length!==collageFrames[layout].length)return false;
  return cells.every(cell=>{
    if(!Array.isArray(cell)||cell.length!==4)return false;
    const [key,z,x,y]=cell;
    if(![z,x,y].every(Number.isInteger)||z<100||z>350||Math.abs(x)>1000||Math.abs(y)>1000)return false;
    return themes.some(t=>t.photo===key)||(allowFiles&&typeof key==='string'&&key.length<3250000&&/^data:image\/jpeg;base64,\/9j\/[a-zA-Z0-9+/]+={0,2}$/.test(key));
  });
}
function collageGeometry(shape){
  const gap=shape.gap;
  return collageFrames[shape.layout].map(([x,y,w,h])=>[
    Math.round(gap+x*(1000-gap)),Math.round(gap+y*(1000-gap)),
    Math.round((x+w)*(1000-gap))-Math.round(gap+x*(1000-gap)),
    Math.round((y+h)*(1000-gap))-Math.round(gap+y*(1000-gap))
  ]);
}
async function loadCell(key){
  const custom=key.startsWith('data:');
  const img=await picture(custom?{photo:'custom',customPhoto:key}:{photo:key});
  if(custom&&Math.max(img.width,img.height)>1450)throw fail(uiString('백업 사진의 크기를 확인해 주세요.'));
  return img;
}
function collageImages(shape){
  return Promise.all(shape.cells.map(row=>loadCell(row[0])));
}
function cellDims(img,frame,row){
  const scale=Math.max(frame[2]/img.width,frame[3]/img.height)*row[1]/100;
  return [img.width*scale,img.height*scale];
}
function renderCollage(c,shape,photos){
  const g=c.getContext('2d');
  g.setTransform(c.width/1000,0,0,c.height/1000,0,0);
  g.fillStyle=collageMats[shape.mat];g.fillRect(0,0,1000,1000);
  g.imageSmoothingQuality='high';
  for(const [i,frame] of collageGeometry(shape).entries()){
    const [l,t,w,h]=frame,row=shape.cells[i],img=photos[i];
    if(!img)continue;
    const [sw,sh]=cellDims(img,frame,row);
    const dx=(sw-w)*(.5-row[2]/2000),dy=(sh-h)*(.5-row[3]/2000);
    g.save();g.beginPath();g.rect(l,t,w,h);g.clip();
    g.drawImage(img,l-dx,t-dy,sw,sh);g.restore();
  }
}
async function composeCollage(shape){
  const photos=await collageImages(shape),out=canvasOf(1680);
  renderCollage(out,shape,photos);
  return out;
}
function collageStudio(){
  const s=state();
  const layoutNames=[uiString('두 장 나란히'),uiString('두 장 위아래'),uiString('세 장 모아보기'),uiString('네 장 격자'),uiString('세로 세 장')];
  const colors=[uiString('크림'),uiString('검정'),uiString('살구')];
  const plain=key=>[key,100,0,0];
  const first=themes.some(t=>t.photo===s.photo)?s.photo:'coast';
  const seed=[first,...['window','grove','headlights','blossom'].filter(k=>k!==first)].slice(0,4);
  const shape=s.collage?{...s.collage,cells:s.collage.cells.map(row=>row.slice())}:{layout:2,gap:11,mat:0,cells:seed.map(plain)};
  const rows=shape.cells;
  while(rows.length<4)rows.push(plain(seed[rows.length]));
  function presetIcon(frames){
    return '<svg viewBox="0 0 40 40" width="33" height="33" fill="currentColor" aria-hidden="true">'+frames.map(([x,y,w,h])=>
      '<rect x="'+(2+x*38)+'" y="'+(2+y*38)+'" width="'+(w*38-2)+'" height="'+(h*38-2)+'" rx="2.5"/>').join('')+'</svg>';
  }
  const html='<div class="mix-grid">'+
    '<section class="mix-focus"><div id="mixBoard"><canvas width="920" height="920" id="mixCanvas" aria-hidden="true"></canvas><div id="mixHandles"></div></div>'+
    uiString('<div id="mixPresets" role="group" aria-label="사진 배치">')+collageFrames.map((frames,i)=>'<button data-layout-id="'+i+'" aria-label="'+layoutNames[i]+'" title="'+layoutNames[i]+'">'+presetIcon(frames)+'</button>').join('')+'</div></section>'+
    '<section class="mix-settings"><div class="mix-tools"><strong id="mixStep"></strong><button data-action="swapCell" class="textbtn">'+icon('flip')+uiString('다음 칸과 교환</button></div>')+
    uiString('<div id="mixRack" role="group" aria-label="사진 바꾸기"><button class="mix-upload" id="mixUpload" aria-label="내 사진">')+icon('imagePlus')+'</button>'+
    themes.map((t,i)=>'<button data-source-id="'+i+'" aria-label="'+t.name+'"><img alt=""></button>').join('')+'</div>'+
    '<input type="file" id="mixFiles" hidden multiple accept="image/*">'+
    uiString('<label class="mix-slider"><span>사진 확대</span><input id="mixZoom" type="range" min="100" max="350" step="1"><output id="mixZoomVal"></output></label>')+
    uiString('<div class="mix-slider"><label for="mixGap">간격</label><input id="mixGap" type="range" min="0" max="30" step="1">')+
    uiString('<div id="mixMats" role="group" aria-label="여백 색">')+collageMats.map((color,i)=>'<button data-mat="'+i+'" aria-label="'+colors[i]+'" style="--mat:'+color+'"></button>').join('')+'</div></div>'+
    '<p class="note" id="mixHelp" role="status"></p></section></div>'+
    '<div class="mix-end"><button data-action="resetCell" class="light">'+icon('rotate')+uiString('초기화</button>')+
    '<button data-action="applyMix" id="mixApply" class="primary">'+icon('check')+uiString('콜라주 적용</button></div>');
  let active=0,turn=0,closed=false,busy=false;
  const shots=[],fingers=new Map();
  const count=()=>collageFrames[shape.layout].length;
  const missing=()=>rows.slice(0,count()).findIndex((row,i)=>!shots[i]);
  const selection=()=>({...shape,cells:rows.slice(0,count()).map(row=>row.slice())});
  showDialog(uiString('사진 콜라주'),html,'collage-studio',async action=>{
    if(busy)return;
    if(action==='applyMix'){
      if(missing()!==-1)return;
      const collage=selection();
      if(!validCollage(collage,true))throw fail(uiString('사진을 열지 못했어요. JPG 또는 PNG 사진을 골라 주세요.'));
      const crop=s.photo==='collage'?s.crop:defaultCrop();
      change({photo:'collage',collage,crop});
      showSide('a');closeDialog();return;
    }
    if(action==='swapCell'){
      const other=(active+1)%count();
      [rows[active],rows[other]]=[rows[other],rows[active]];
      [shots[active],shots[other]]=[shots[other],shots[active]];
      active=other;
    }
    if(action==='resetCell')rows[active]=plain(rows[active][0]);
    reflect();
  },()=>{closed=true;turn++;fingers.clear()});
  const canvas=$('mixCanvas'),board=$('mixBoard'),handles=$('mixHandles');
  const zoom=$('mixZoom'),gap=$('mixGap'),file=$('mixFiles');
  const guide=uiString('칸을 누르고 아래에서 사진을 고르세요. 드래그하거나 두 손가락으로 확대할 수 있어요.');
  const photoButtons=$$('[data-source-id]',modalBody),layoutButtons=$$('[data-layout-id]',modalBody);
  function loading(value){
    busy=value;
    zoom.disabled=gap.disabled=value;
    for(const b of $$('button',modalBody))b.disabled=value;
    board.setAttribute('aria-busy',String(value));
    if(value)$('mixHelp').textContent=uiString('사진을 준비하고 있어요…');
  }
  function display(){
    const row=rows[active];
    zoom.value=row[1];gap.value=shape.gap;
    $('mixZoomVal').textContent=row[1]+'%';
    renderCollage(canvas,selection(),shots);
  }
  function reflect(){
    if(closed)return;
    const empty=missing();
    $('mixApply').disabled=busy||empty>=0;
    $('mixStep').textContent=uiString('선택한 사진')+'  '+(active+1)+' / '+count();
    $('mixHelp').textContent=validCollage(selection(),false)?guide:uiString('내 사진이 있어요. 완성하면 엽서 파일로 공유하세요.');
    if(!busy&&empty>=0)$('mixHelp').textContent=uiString('빈칸의 사진을 다시 누르거나 다른 사진으로 바꿔 주세요.');
    for(const [i,b] of layoutButtons.entries())b.setAttribute('aria-pressed',String(i===shape.layout));
    for(const [i,b] of photoButtons.entries())b.setAttribute('aria-pressed',String(themes[i].photo===rows[active][0]));
    $('mixUpload').setAttribute('aria-pressed',String(rows[active][0].startsWith('data:')));
    for(const [i,b] of $$('[data-mat]',modalBody).entries())b.setAttribute('aria-pressed',String(i===shape.mat));
    for(const [i,b] of [...handles.children].entries()){
      const box=collageGeometry(shape)[i];
      b.hidden=!box;
      if(!box)continue;
      b.setAttribute('aria-pressed',String(i===active));
      const [x,y,w,h]=box;
      b.style.cssText='left:'+x/10+'%;top:'+y/10+'%;width:'+w/10+'%;height:'+h/10+'%';
    }
    display();
  }
  function clearError(){modalBody.querySelector('.error')?.remove()}
  async function prepare(jobs){
    const id=++turn;
    clearError();loading(true);
    try{
      const work=await jobs();
      if(!closed&&id===turn)work();
    }catch(e){if(!closed&&id===turn)onError(e)}
    finally{if(!closed&&id===turn){loading(false);reflect()}}
  }
  // A missing asset should leave the other frames editable. Only fetch visible frames.
  async function fillFrames(){
    const result=await Promise.allSettled(rows.slice(0,count()).map((row,i)=>shots[i]||loadCell(row[0])));
    return ()=>{
      result.forEach((r,i)=>{if(r.status==='fulfilled')shots[i]=r.value});
      const empty=missing();
      if(empty>=0)active=empty;
    };
  }
  function select(i){if(i!==active){active=i;reflect()}}
  function pan(dx,dy){
    const row=rows[active],box=collageGeometry(shape)[active];
    if(!shots[active])return;
    const [w,h]=cellDims(shots[active],box,row);
    row[2]=w-box[2]<1?0:clamp(Math.round(row[2]+2000*dx/(w-box[2])),-1000,1000);
    row[3]=h-box[3]<1?0:clamp(Math.round(row[3]+2000*dy/(h-box[3])),-1000,1000);
    display();
  }
  function center(){
    const pts=[...fingers.values()];
    if(pts.length===0)return null;
    const [a,b=a]=pts;
    return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)};
  }
  for(let i=0;i<4;i++){
    const h=document.createElement('button');
    h.dataset.cell=i;h.setAttribute('aria-label',uiString('사진 위치와 확대')+' '+(i+1));h.innerHTML='<span>'+(i+1)+'</span>';
    h.onclick=e=>{if(!e.detail)select(i)};
    h.onkeydown=e=>{
      select(i);
      const delta={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]}[e.key];
      if(delta){e.preventDefault();pan(...delta)}
    };
    h.onpointerdown=e=>{
      if(busy||e.button!==0||fingers.size>=2)return;
      if(!fingers.size)select(i);
      h.setPointerCapture(e.pointerId);
      fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    };
    h.onpointermove=e=>{
      if(!fingers.has(e.pointerId)||busy)return;
      const prev=center();
      fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
      const target=center(),k=1000/board.clientWidth;
      if(prev.d>2&&target.d>2)rows[active][1]=clamp(Math.round(rows[active][1]*target.d/prev.d),100,350);
      pan((target.x-prev.x)*k,(target.y-prev.y)*k);
    };
    h.onpointerup=h.onpointercancel=h.onlostpointercapture=e=>fingers.delete(e.pointerId);
    handles.appendChild(h);
  }
  layoutButtons.forEach((b,i)=>b.onclick=()=>{
    shape.layout=i;active=Math.min(active,count()-1);
    clearError();reflect();
    if(missing()>=0)prepare(fillFrames);
  });
  photoButtons.forEach((b,i)=>{
    b.firstChild.src=(media.thumbs||media.photos)[themes[i].photo];
    b.onclick=()=>prepare(async()=>{
      const key=themes[i].photo,img=await loadCell(key);
      return ()=>{rows[active]=plain(key);shots[active]=img};
    });
  });
  $$('[data-mat]',modalBody).forEach((b,i)=>b.onclick=()=>{shape.mat=i;reflect()});
  zoom.oninput=()=>{rows[active][1]=Number(zoom.value);pan(0,0)};
  gap.oninput=()=>{shape.gap=Number(gap.value);reflect()};
  $('mixUpload').onclick=()=>file.click();
  file.onchange=()=>{
    const inputs=[...file.files];file.value='';
    if(!inputs.length)return;
    prepare(async()=>{
      if(inputs.length>4)throw fail(uiString('사진을 한 번에 4장까지 골라 주세요.'));
      const next=[];
      for(const source of inputs){
        const url=await normalizedPhoto(source,1400);
        if(closed)return ()=>{};
        next.push([url,await loadCell(url)]);
      }
      return ()=>{
        if(next.length>count()){shape.layout=next.length===4?3:2;active=0}
        for(const [i,[url,img]] of next.entries()){
          const at=(active+i)%count();shots[at]=img;rows[at]=plain(url);
        }
      };
    });
  };
  reflect();
  prepare(async()=>{
    if(!s.collage&&s.photo==='custom'&&s.customPhoto){
      const raw=new Blob([dataBytes(s.customPhoto)],{type:'image/jpeg'});
      rows[0]=plain(await normalizedPhoto(raw,1400));
    }
    return fillFrames();
  });
}


// Cue points are fractions of the final track in ten-thousandths, independent of device clocks.
function cueLines(text){
  const lines=[];
  for(const para of text.split(/\r?\n/)){
    let tail=Array.from(para.trim());
    const max=/[가-힣あ-んァ-ン一-龥]/.test(para)?22:34;
    while(tail.length>max){
      let cut=max;
      for(let k=max;k>max*.46;k--){
        if(/[\s,，。.!?！？、]/.test(tail[k-1])){cut=k;break}
      }
      // Keep modifiers and joiners with their base character.
      while(cut<tail.length&&(/[\p{Mark}\u200d\uFE0F\u{1F3FB}-\u{1F3FF}]/u.test(tail[cut])||tail[cut-1]==='\u200d'))cut++;
      const part=tail.splice(0,cut).join('').trim();
      if(part)lines.push(part);
    }
    const end=tail.join('').trim();
    if(end)lines.push(end);
  }
  while(lines.length>20){
    let index=0,min=Infinity;
    for(let i=1;i<lines.length;i++){
      const len=lines[i-1].length+lines[i].length;
      if(len<min){index=i-1;min=len}
    }
    lines.splice(index,2,lines[index]+' '+lines[index+1]);
  }
  return lines;
}
function validCues(points,text){
  if(!Array.isArray(points)||points.length>20||!text.trim())return false;
  return !points.length||(points.length===cueLines(text).length&&points[0]===0&&
    points.every((n,i)=>Number.isInteger(n)&&n>=0&&n<10000&&(!i||n>points[i-1])));
}
function autoCues(lines){
  const weights=lines.map(line=>4+Math.sqrt(Array.from(line).length)*2.1);
  const total=weights.reduce((a,b)=>a+b,0);
  let sum=0;
  return weights.map(n=>{const start=Math.floor(sum*10000/total);sum+=n;return start});
}
function cueMarkup(s){
  if(!s.cues||!s.message.trim())return '';
  const lines=cueLines(s.message);
  const points=s.cues.length&&validCues(s.cues,s.message)?s.cues:autoCues(lines);
  return lines.map((line,i)=>'<button data-beat="'+points[i]+'">'+esc(line)+'</button>').join('');
}
// Self-contained. The exact same highlighting logic runs inside downloaded HTML gifts.
function followCues(list,ratio,force=false){
  if(!list||!list.children.length)return -1;
  const rows=list.children;
  let index=0;
  while(index+1<rows.length&&Number(rows[index+1].dataset.beat)<=ratio*10000+.02)index++;
  if(!force&&list.dataset.focus===String(index))return index;
  list.dataset.focus=String(index);
  for(let i=0;i<rows.length;i++)rows[i].setAttribute('aria-current',String(i===index));
  const box=list.getBoundingClientRect(),rect=rows[index].getBoundingClientRect();
  list.scrollTo({top:list.scrollTop+rect.top-box.top-(box.height-rect.height)/2,behavior:force||matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  return index;
}
function cueStudio(){
  const s=state(),lines=cueLines(s.message);
  if(!lines.length)throw fail(uiString('먼저 편지 내용을 입력해 주세요.'));
  const original=player.currentTime||0,resume=!player.paused,loop=player.loop;
  player.pause();player.loop=false;
  if(player.readyState)player.currentTime=0;
  const duration=currentSong(s).duration;
  let points=s.cues?.length?s.cues.slice():autoCues(lines),manual=!!s.cues?.length;
  let next=1,focus=0,active=true;
  const rows=lines.map((line,i)=>'<button data-beat="'+points[i]+'" data-line="'+i+'"><time></time><span>'+esc(line)+'</span></button>').join('');
  const html='<div class="cue-stack"><div class="cue-display">'+
    '<div class="cue-track"><canvas id="cueThumb"></canvas><strong id="cueName"></strong><button data-action="auto" id="cueAuto">'+icon('sparkles')+uiString('자동 배치</button></div>')+
    '<div class="cue-lines" id="cueRows">'+rows+'</div>'+
    uiString('<div class="cue-controls"><button id="cuePlay" data-do="play"></button><time id="cueAt"></time><input id="cueSeek" type="range" aria-label="재생 위치" min="0" max="10000" step="1"><time id="cueEnd"></time>')+
    uiString('<button data-action="start" id="cueStart" aria-label="처음으로">')+icon('prev')+'</button></div></div>'+
    uiString('<div class="cue-fine"><span>줄 시작 시각</span><button id="cueMinus" data-action="minus" aria-label="시간을 앞당기기">−0.2s</button><output id="cuePoint"></output>')+
    uiString('<button id="cuePlus" data-action="plus" aria-label="시간을 늦추기">+0.2s</button></div>')+
    '<button class="dark wide" id="beatTap" data-action="mark">'+icon('pulse')+uiString('다음 줄 맞추기<b id="cueNext"></b></button>')+
    uiString('<p class="note" role="status" id="beatHint"></p><p class="note cue-sub">글이나 음악을 바꾸면 타이밍은 자동으로 다시 맞춰져요.</p>')+
    uiString('<div class="cue-end"><button class="light" data-action="disableCues">동기화 끄기</button><button class="primary" data-action="applyCues">')+icon('check')+uiString('이대로 적용</button></div></div>');
  const events=['play','pause','timeupdate','ended','seeked','loadedmetadata'];
  showDialog(uiString('노래에 맞춰 읽기'),html,'cue-editor',handle,()=>{
    active=false;
    for(const ev of events)player.removeEventListener(ev,refreshCues);
    player.pause();player.loop=loop;
    if(player.readyState)player.currentTime=original;
    if(resume&&!document.hidden)startPlay();
    syncTime();
  });
  const list=$('cueRows'),seek=$('cueSeek');
  roomArt('cueThumb','cover',125);
  $('cueName').textContent=currentSong(s).name;
  $('cueEnd').textContent=clock(Math.round(duration));
  function jump(at){
    if(!player.readyState)return;
    player.currentTime=clamp(at/10000*trackDuration(),0,trackDuration());
    refreshCues();
  }
  const stepTime=v=>preciseTime(duration*v/10000);
  function drawPoints(){
    for(const [i,b] of Array.from(list.children).entries()){
      b.dataset.beat=points[i];
      b.querySelector('time').textContent=stepTime(points[i]);
    }
    $('cueAuto').setAttribute('aria-pressed',String(!manual));
    $('cueNext').textContent=Math.min(lines.length,next+1)+' / '+lines.length;
    $('beatTap').disabled=next>=lines.length;
    $('beatHint').textContent=next>=lines.length?uiString('마지막 줄이에요. 다시 맞추려면 자동 배치를 누르세요.'):uiString('재생하면서 다음 문장이 시작될 때마다 버튼을 누르세요.');
    refreshCues();
  }
  function refreshCues(){
    if(!active)return;
    const ratio=(player.currentTime||0)/trackDuration();
    focus=followCues(list,ratio);
    const paused=player.paused;
    if($('cuePlay').dataset.paused!==String(paused)){
      $('cuePlay').dataset.paused=String(paused);
      $('cuePlay').innerHTML=icon(paused?'play':'pause');
      $('cuePlay').setAttribute('aria-label',paused?uiString('재생'):uiString('일시 정지'));
    }
    $('cueAt').textContent=clock(player.currentTime);
    seek.value=Math.round(ratio*10000);
    seek.setAttribute('aria-valuetext',clock(player.currentTime));
    $('cuePoint').textContent=stepTime(points[focus]);
    $('cueMinus').disabled=$('cuePlus').disabled=focus<=0;
  }
  for(const [i,b] of Array.from(list.children).entries()){
    b.onclick=()=>{next=i+1;jump(points[i]);drawPoints();if(player.paused)startPlay()};
  }
  function handle(action){
    if(action==='disableCues'||action==='applyCues'){
      const cues=action==='disableCues'?null:manual?points.slice():[];
      closeDialog();change({cues});
      return;
    }
    if(action==='auto'||action==='start'){
      if(action==='auto'){manual=false;points=autoCues(lines)}
      next=1;player.pause();jump(0);drawPoints();return;
    }
    if(action==='mark'&&next<lines.length){
      const tick=Math.round(player.currentTime/trackDuration()*10000);
      const margin=Math.max(1,Math.min(Math.round(1000/duration),Math.floor(4500/lines.length)));
      if(tick<points[next-1]+margin){$('beatHint').textContent=uiString('조금 더 뒤에서 눌러 주세요.');return}
      if(tick+margin*(lines.length-next)>10000){$('beatHint').textContent=uiString('곡이 끝나기 전에 남은 줄을 맞출 시간을 남겨 주세요.');return}
      const left=autoCues(lines.slice(next));
      // Reserve at least one tick for every line, including short lines near the end.
      for(let i=next;i<lines.length;i++){
        const beat=tick+Math.floor((10000-tick)*left[i-next]/10000);
        points[i]=clamp(beat,points[i-1]+1,10000-(lines.length-i));
      }
      manual=true;next++;drawPoints();return;
    }
    if((action==='plus'||action==='minus')&&focus>0){
      const changeBy=Math.max(1,Math.round(2000/duration))*(action==='plus'?1:-1);
      points[focus]=clamp(points[focus]+changeBy,points[focus-1]+1,(points[focus+1]??10000)-1);
      manual=true;next=focus+1;drawPoints();jump(points[next-1]);
    }
  }
  seek.oninput=()=>jump(Number(seek.value));
  for(const ev of events)player.addEventListener(ev,refreshCues);
  drawPoints();
}


// Keep the existing database and stores. Old records have neither optional metadata flag.
function libraryPreference(name,value){
  const key='recordletter.shelf.'+name;
  try{
    if(value!==undefined)localStorage.setItem(key,value);
    return localStorage.getItem(key);
  }catch{return null}
}
function libraryView(){
  const order=libraryPreference('order'),layout=libraryPreference('view');
  return {filter:'all',q:'',order:['name','old'].includes(order)?order:'recent',layout:layout==='grid'?'grid':'rows'};
}
function editSavedRecord(id,action){
  return new Promise((resolve,reject)=>{
    let value=null;
    const tx=db.transaction(['covers','albums'],'readwrite'),covers=tx.objectStore('covers');
    const lookup=covers.get(id);
    lookup.onsuccess=()=>{
      const item=lookup.result;
      if(!item){tx.abort();return}
      if(action==='purge'){
        if(!item.trashAt){tx.abort();return}
        covers.delete(id);tx.objectStore('albums').delete(id);
        return;
      }
      if(action==='like')item.favorite=!item.favorite;
      if(action==='trash')item.trashAt=Date.now();
      if(action==='restore')delete item.trashAt;
      covers.put(item,id);value=item;
    };
    tx.oncomplete=()=>resolve(value);
    tx.onabort=()=>reject(fail(uiString('보관함에 저장하지 못했어요. 기기의 여유 공간을 확인하거나 엽서를 내보내세요.')));
  });
}
function removeFromCrate(item,view){
  const purge=!!item.trashAt,editing=item.id===recordId;
  const note=purge?uiString('이 기기의 보관함에서 사진, 음성과 편지가 삭제됩니다. 이 작업은 되돌릴 수 없어요.'):uiString('휴지통에서 다시 복구할 수 있어요.');
  const label=purge?uiString('영구 삭제'):uiString('휴지통으로');
  showDialog(purge?uiString('영구 삭제할까요?'):uiString('휴지통으로 옮길까요?'),
    '<div class="crate-warning"><img id="retireThumb" alt=""><strong>'+esc(item.title)+'</strong></div>'+
    '<p class="copy">'+note+(editing?' '+uiString('편집 중인 내용은 임시 작업으로 남아요.'):'')+'</p>'+
    uiString('<div class="button-row"><button class="light" data-action="cancel">취소</button><button class="danger" data-action="remove">')+label+'</button></div>',
    'compact',async action=>{
      if(action==='remove'){
        lockDialog(true);
        try{
          await editSavedRecord(item.id,purge?'purge':'trash');
          if(editing){recordId=null;dirty=true;await flushDraft()}
        }finally{lockDialog(false)}
      }
      await openShelf(view);
      if(action==='remove'&&!purge&&$('crateFeedback'))$('crateFeedback').textContent=uiString('휴지통으로 옮겼어요.');
    });
  $('retireThumb').src=item.thumb;
}
async function openShelf(view=libraryView()){
  if(!db){showDialog(uiString('내 레코드'),'<p class="copy">'+noSave()+uiString('</p><button class="primary wide" data-do="export">내보내기</button>')+projectTools(),'compact');return}
  metadata=(await storeRequest('covers','getAll')).sort((a,b)=>b.updated-a.updated);
  updateCount();
  const tools='<div class="duo shelf-tools"><button class="dark" data-action="new">'+icon('plus')+uiString('새로 만들기</button><button class="light" data-action="copy">')+icon('bookmark')+uiString('현재 작업 복사</button></div>');
  const html=tools+'<div class="crate-find"><label>'+icon('search')+uiString('<input type="search" id="crateSearch" autocomplete="off" aria-label="제목이나 곡 이름 검색" placeholder="제목이나 곡 이름 검색"></label>')+
    uiString('<select id="crateOrder" aria-label="보관함 정렬"><option value="recent">최근 저장순</option><option value="old">오래된 순</option><option value="name">제목순</option></select></div>')+
    '<button id="openInbox" data-do="inbox">'+icon('mail')+uiString('받은 편지함')+icon('chevron')+'</button>'+
    uiString('<div class="crate-bar"><div class="crate-filters" role="group" aria-label="레코드 분류">')+
    uiString('<button data-filterby="all">전체 <b id="activeCount"></b></button>')+
    '<button data-filterby="liked">'+icon('heart')+uiString('좋아요 <b id="likedCount"></b></button>')+
    '<button data-filterby="trash">'+icon('delete')+uiString('휴지통 <b id="trashCount"></b></button></div>')+
    '<button data-action="layout" id="crateLayout"></button></div>'+
    uiString('<p class="note" id="crateFeedback" role="status"></p><div class="shelf" id="crateItems" aria-label="검색 결과"></div>')+
    '<div id="shelfPlayer" hidden><img id="auditionThumb" alt=""><button data-action="auditionPlay" id="auditionPlay"></button>'+
    uiString('<div><strong id="auditionName"></strong><input type="range" min="0" max="1" step="0.01" value="0" id="auditionSeek" aria-label="재생 위치"></div>')+
    uiString('<time id="auditionTime"></time><button data-action="stopPreview" aria-label="미리 듣기 닫기">')+icon('x')+'</button></div>'+
    uiString('<p class="note crate-tip">같은 기기의 이 브라우저에서 볼 수 있어요. 중요한 엽서는 파일로도 내보내세요.</p>')+projectTools();
  const preview=new Audio();
  let closed=false,token=0,current=null;
  function background(){if(document.hidden)preview.pause()}
  function stop(){
    token++;current=null;
    preview.pause();preview.removeAttribute('src');preview.load();
    if(!closed){$('shelfPlayer').hidden=true;paintPlayer()}
  }
  function dispose(){
    closed=true;stop();
    document.removeEventListener('visibilitychange',background);
  }
  showDialog(uiString('내 레코드'),html,'shelf-view crate-view',action,dispose);
  document.addEventListener('visibilitychange',background);
  const search=$('crateSearch'),order=$('crateOrder'),shelf=$('crateItems'),feedback=$('crateFeedback');
  const normalize=str=>str.normalize('NFKC').toLocaleLowerCase().replace(/\s+/g,'');
  const filters=$$('[data-filterby]',modalBody);
  order.value=view.order;search.value=view.q;
  search.oninput=()=>{view.q=search.value;render()};
  order.onchange=()=>{view.order=order.value;libraryPreference('order',view.order);render()};
  for(const b of filters)b.onclick=()=>{view.filter=b.dataset.filterby;view.q=search.value='';stop();render()};
  function render(){
    if(closed)return;
    const removed=view.filter==='trash';
    const active=metadata.filter(m=>!m.trashAt);
    $('activeCount').textContent=active.length;
    $('likedCount').textContent=active.filter(m=>m.favorite).length;
    $('trashCount').textContent=metadata.length-active.length;
    for(const b of filters)b.setAttribute('aria-pressed',String(b.dataset.filterby===view.filter));
    const layout=$('crateLayout'),grid=view.layout==='grid';
    layout.setAttribute('aria-label',grid?uiString('목록으로 보기'):uiString('격자로 보기'));
    layout.title=layout.getAttribute('aria-label');
    layout.innerHTML=icon(grid?'list':'tiles');
    shelf.classList.toggle('as-list',!grid);
    const term=normalize(view.q);
    const results=metadata.map((m,i)=>({m,i})).filter(({m})=>
      !!m.trashAt===removed&&(view.filter!=='liked'||m.favorite)&&
      (!term||normalize(m.title).includes(term)||normalize(m.track).includes(term)));
    const when=m=>removed?m.trashAt:m.updated;
    results.sort(({m:a},{m:b})=>view.order==='name'?a.title.localeCompare(b.title,uiLang):view.order==='old'?when(a)-when(b):when(b)-when(a));
    feedback.textContent=removed&&results.length?uiString('휴지통의 레코드는 영구 삭제하기 전까지 이 브라우저에 남습니다.'):term?uiString('검색 결과')+' '+results.length:'';
    let inside='';
    if(!results.length){
      const empty=term?uiString('검색 결과가 없어요'):removed?uiString('휴지통이 비어 있어요'):view.filter==='liked'?uiString('좋아요를 누른 레코드가 없어요'):uiString('첫 레코드를 꽂아 보세요');
      const sub=term?uiString('다른 제목이나 곡 이름을 입력해 보세요.'):removed?'':view.filter==='liked'?uiString('하트를 누르면 이곳에 모여요.'):uiString('사진과 편지를 꾸민 뒤 저장하면 여기에 모여요.');
      const button=term?uiString('<button class="light" data-action="clearSearch">검색어 지우기</button>'):removed||view.filter==='liked'?'':uiString('<button class="light" data-action="first">현재 작업 저장</button>');
      inside='<div class="empty">'+icon(term?'search':removed?'delete':view.filter==='liked'?'heart':'library')+'<h3>'+empty+'</h3><p class="note">'+sub+'</p>'+button+'</div>';
    }
    for(const {m,i} of results){
      const title=esc(m.title);
      const button=(name,label,symbol,attr='')=>'<button data-index="'+i+'" data-action="'+name+'" aria-label="'+label+' · '+title+'" title="'+label+'" '+attr+'>'+icon(symbol)+'</button>';
      const date=dateText(localDay(new Date(when(m))));
      const row='<img loading="lazy" alt=""><span class="crate-meta"><strong>'+title+'</strong><small>'+esc(m.track)+'</small><small>'+
        (m.id===recordId?'<em>'+uiString('편집 중')+'</em> ':'')+date+'</small></span>';
      inside+='<div class="shelf-item"><'+(removed?'div':'button data-action="open" data-index="'+i+'"')+' class="open-record">'+row+(removed?'</div>':'</button>')+
        '<div class="crate-options">'+(removed?button('restore',uiString('복구'),'restore')+button('delete',uiString('영구 삭제'),'delete'):
          button('audition',uiString('미리 듣기'),'play')+button('like',m.favorite?uiString('좋아요 취소'):uiString('좋아요 표시'),'heart','aria-pressed="'+!!m.favorite+'"')+button('delete',uiString('휴지통으로'),'delete'))+
        '</div></div>';
    }
    shelf.innerHTML=inside;
    $$('.open-record img',shelf).forEach((img,i)=>img.src=results[i].m.thumb);
    paintPlayer();
  }
  function paintPlayer(){
    if(closed)return;
    const live=!preview.paused;
    const button=$('auditionPlay');
    button.innerHTML=icon(live?'pause':'play');button.setAttribute('aria-label',live?uiString('일시 정지'):uiString('재생'));
    for(const b of $$('[data-action=audition]',shelf)){
      const playing=current===metadata[Number(b.dataset.index)]?.id&&live;
      b.innerHTML=icon(playing?'pause':'play');b.setAttribute('aria-pressed',String(playing));
    }
  }
  async function play(){
    player.pause();
    if(preview.ended)preview.currentTime=0;
    try{await preview.play()}
    catch(e){if(e.name!=='AbortError'&&!closed){stop();throw fail(uiString('음악을 불러오지 못했어요. 연결을 확인해 주세요.'))}}
  }
  async function audition(item){
    if(current===item.id&&preview.getAttribute('src')){if(preview.paused)await play();else preview.pause();return}
    stop();
    const id=++token;
    current=item.id;
    $('shelfPlayer').hidden=false;
    $('auditionThumb').src=item.thumb;
    $('auditionName').textContent=uiString('준비 중…');
    $('auditionTime').textContent='0:00';
    $('auditionSeek').value=0;
    $('auditionPlay').disabled=true;
    try{
      const data=await storeRequest('albums','get',item.id);
      if(id!==token||closed)return;
      if(!data)throw fail(uiString('이 레코드를 찾지 못했어요.'));
      const track=currentSong(data);
      $('auditionName').textContent=track.name;
      $('auditionPlay').disabled=false;
      feedback.textContent=uiString('미리 듣기는 원고를 바꾸지 않아요.');
      preview.src=track.url;
      if(!document.hidden)await play();
    }catch(e){if(!closed&&id===token){stop();throw e}}
  }
  for(const ev of ['play','pause','ended'])preview.addEventListener(ev,paintPlayer);
  preview.ontimeupdate=()=>{
    if(closed||!current)return;
    $('auditionTime').textContent=clock(preview.currentTime);
    $('auditionSeek').value=preview.currentTime/(preview.duration||1);
    $('auditionSeek').setAttribute('aria-valuetext',clock(preview.currentTime));
  };
  $('auditionSeek').oninput=e=>{if(preview.readyState)preview.currentTime=Number(e.target.value)*preview.duration};
  async function action(name,b){
    const i=Number(b.dataset.index),item=metadata[i];
    if(name==='new')return askLoad(null);
    if(name==='open')return askLoad(item.id);
    if(name==='delete')return removeFromCrate(item,view);
    if(name==='first'||name==='copy'){await saveRecord(name==='copy');if(!closed)closeDialog();return}
    if(name==='clearSearch'){search.value=view.q='';render();search.focus();return}
    if(name==='layout'){view.layout=view.layout==='rows'?'grid':'rows';libraryPreference('view',view.layout);render();return}
    if(name==='audition')return audition(item);
    if(name==='auditionPlay'){if(preview.paused)await play();else preview.pause();return}
    if(name==='stopPreview'){stop();return}
    if(name!=='like'&&name!=='restore')return;
    b.disabled=true;
    try{
      const changed=await editSavedRecord(item.id,name);
      const at=metadata.findIndex(m=>m.id===item.id);
      if(at!==-1)metadata[at]=changed;
      updateCount();
      if(closed)return;
      render();
      if(name==='restore')feedback.textContent=uiString('내 레코드에서 복구했어요.');
      const replacement=shelf.querySelector('[data-action="'+name+'"][data-index="'+i+'"]');
      const fallback=modal.querySelector('[data-filterby="'+view.filter+'"]');
      (replacement||shelf.querySelector('[data-action="'+name+'"]')||fallback||search).focus({preventScroll:true});
    }finally{b.disabled=false}
  }
  render();
}


// Names, notes and dates are always escaped text. Only fixed palette indexes reach CSS.
function sealArt(i){
  if(!i)return '<span class="seal-art seal-vinyl" aria-hidden="true"><i></i></span>';
  const shape=[
    '',
    '<path d="M50 74Q10 48 28 32Q38 24 50 38Q61 23 74 34Q89 50 50 74Z"/>',
    '<path d="m51 19 7 22 22 1-18 13 5 23-18-13-19 11 7-22-17-15 22 1Z"/>',
    '<path d="M50 34C27 3 16 48 35 48C0 52 37 88 45 65C43 94 83 73 62 57C94 68 86 23 64 41C85 17 42 9 50 34Z"/><circle cx="50" cy="50" r="7" fill="var(--wax)"/>'
  ][i];
  return '<span class="seal-art wax wax-'+i+'" aria-hidden="true"><svg viewBox="0 0 100 100" fill="currentColor">'+shape+'</svg></span>';
}
function envelopeArt(p,src,label){
  return '<button class="envelope paper-'+p.color+'" type="button" aria-label="'+esc(label)+'">'+
    '<span class="env-back"></span><span class="env-insert" aria-hidden="true"><img alt="" src="'+src+'"><span>Record Letter</span></span>'+
    '<span class="env-edges"></span><span class="env-bottom"></span><span class="env-lid"></span>'+
    '<span class="env-seal">'+sealArt(p.seal)+'</span><span class="env-sign" aria-hidden="true">RL</span></button>';
}
function openingView(s,cover=$('cover')){
  const p=s.envelope;
  const address=s.to.trim()||uiString('너에게'),note=p.note.trim()||uiString('음악 편지가 도착했어요.');
  const small=canvasImage(cover,440,'image/jpeg',.92);
  return '<section id="firstLook" class="paper-'+p.color+uiString('" aria-label="편지 봉투">')+
    '<header><span class="postal-word">Record Letter</span><span class="air-stamp"><i></i> AIR MAIL</span></header>'+
    '<div class="env-destination"><strong><i>To.</i> '+esc(address)+'</strong><p>'+esc(note)+'</p></div>'+
    '<div class="env-stage">'+envelopeArt(p,small,uiString('소리 없이 열기'))+'</div>'+
    '<div class="env-open"><button id="openPlaying">'+icon('play')+(s.cinema?uiString('영화처럼 열기'):uiString('열고 음악 듣기'))+uiString('</button><button id="openQuiet">소리 없이 열기</button></div>')+
    '<footer><span>From. '+esc(s.from.trim()||uiString('나'))+'</span><time>'+(s.showDate?esc(dateText(s.date)):'')+'</time></footer></section>';
}
function packingOption(s,source){
  const packed=!!s.envelope;
  return '<button class="pack-option" data-do="'+source+'" aria-pressed="'+packed+'">'+icon('gift')+'<span>'+(packed?uiString('포장 바꾸기'):uiString('선물 포장'))+'</span>'+
    (packed?'<strong>'+uiString('포장됨')+'</strong>':'')+icon('chevron')+'</button>';
}
async function openPacking(origin=null){
  await rendered();
  const s=state(),p=s.envelope?{...s.envelope}:{color:0,seal:0,note:''};
  const colors=[uiString('바닐라'),uiString('장미'),uiString('하늘'),uiString('숲')],seals=[uiString('레코드 봉인'),uiString('하트 봉인'),uiString('별 봉인'),uiString('꽃 봉인')];
  const small=canvasImage($('cover'),420,'image/jpeg',.92);
  const html='<div class="parcel-preview" id="parcelPreview"><div id="packLine"></div><div id="packStage"></div>'+
    uiString('<p class="note">봉투를 누르면 열리는 모습을 볼 수 있어요.</p></div>')+
    uiString('<div class="pack-config"><div class="pack-row"><h3>봉투 색</h3><div role="group" aria-label="봉투 색">')+colors.map((name,i)=>'<button class="paper-'+i+'" data-action="packColor" data-tone="'+i+'" aria-label="'+name+'" title="'+name+'"><span></span></button>').join('')+'</div></div>'+
    uiString('<div class="pack-row"><h3>봉인 스티커</h3><div role="group" aria-label="봉인 스티커">')+seals.map((name,i)=>'<button data-action="packSeal" data-seal="'+i+'" aria-label="'+name+'" title="'+name+'">'+sealArt(i)+'</button>').join('')+'</div></div>'+
    uiString('<label for="wrapNote"><span class="label-row">봉투에 쓸 한마디<span id="wrapLength" class="counter"></span></span>')+
    uiString('<input id="wrapNote" type="text" maxlength="42" placeholder="한 곡에 담아 보내는 마음" autocomplete="off"></label>')+
    uiString('<p class="note">링크와 음악 엽서 파일에 적용돼요.</p></div>')+
    uiString('<div class="wrap-actions"><button class="light" data-action="unwrap">포장 안 함</button>')+
    '<button class="primary" data-action="applyWrap">'+icon('gift')+uiString('포장하기</button></div>');
  showDialog(uiString('선물 포장'),html,'pack-room',async (action,target)=>{
    if(action==='packColor'){p.color=Number(target.dataset.tone);redraw();return}
    if(action==='packSeal'){p.seal=Number(target.dataset.seal);redraw();return}
    if(action!=='applyWrap'&&action!=='unwrap')return;
    closeDialog();
    change({envelope:action==='unwrap'?null:{...p,note:p.note.trim()}});
    if(origin)await exportOptions(origin);
  });
  function caption(){
    $('packLine').textContent=p.note.trim()||uiString('음악 편지가 도착했어요.');
    $('wrapLength').textContent=p.note.length+' / 42';
  }
  function redraw(){
    const box=$('parcelPreview');
    box.className='parcel-preview paper-'+p.color;
    const stage=$('packStage');
    stage.innerHTML=envelopeArt(p,small,uiString('봉투 열고 닫기'));
    const button=stage.firstElementChild;
    button.setAttribute('aria-pressed','false');
    button.onclick=()=>button.setAttribute('aria-pressed',String(box.classList.toggle('unfolded')));
    for(const b of $$('[data-tone]',modalBody))b.setAttribute('aria-pressed',String(Number(b.dataset.tone)===p.color));
    for(const b of $$('[data-seal]',modalBody))b.setAttribute('aria-pressed',String(Number(b.dataset.seal)===p.seal));
    caption();
  }
  $('wrapNote').value=p.note;
  $('wrapNote').oninput=e=>{p.note=e.target.value;caption()};
  redraw();
}


// Layouts are recipes built from the current cropped photo. No second copy of a photo goes into a link.
function coverLooks(){
  return [
    ['full',uiString('가득 채움'),'script','#fffaf0','top'],
    ['film',uiString('영화 필름'),'bold','#ffec9c','bottom'],
    ['orbit',uiString('오비트'),'serif','#fffaf0','middle'],
    ['post',uiString('에어메일'),'note','#fffaf0','top'],
    ['cuts',uiString('세 컷'),'bold','#fffaf0','middle'],
    ['journal',uiString('매거진'),'serif','#3a211f','top'],
    ['instant',uiString('즉석사진'),'note','#fffaf0','top'],
    ['frame',uiString('테두리'),'script','#fffaf0','middle']
  ];
}
function lookInset(layout){return {film:69,post:57,frame:32,instant:40}[layout]||0}
function printBorder(g,s){
  g.save();
  if(s.layout==='film'){
    g.fillStyle='#1b1817';g.fillRect(0,0,1000,1000);
    for(let row=0;row<2;row++){
      for(let i=0;i<16;i++){
        g.fillStyle='#f8efe1';g.beginPath();
        g.roundRect(18+i*62,19,34,32,6);g.fill();
      }
      g.fillStyle='#ffb65d';g.font='700 22px Grotesk,sans-serif';g.letterSpacing='6px';
      g.save();g.rotate(Math.PI/2);g.fillText('35 MM    ▸    RL  400',85,-27);
      g.fillText('24    ▸    24 A',710,-27);g.restore();
      g.translate(1000,1000);g.rotate(Math.PI);
    }
  }else{
    g.fillStyle='#fff6e3';g.fillRect(0,0,1000,1000);
    for(let n=0;n<4;n++){
      for(let i=0;i<16;i++){
        const x=12+61*i;
        g.fillStyle=i%2?'#d93b2d':'#215078';
        g.beginPath();g.moveTo(x+20,10);g.lineTo(x+60,10);g.lineTo(x+40,36);g.lineTo(x,36);g.fill();
      }
      g.translate(1000,0);g.rotate(Math.PI/2);
    }
    g.strokeStyle='#635b4e';g.lineWidth=1.3;g.strokeRect(51,51,898,898);
  }
  g.restore();
}
function printView(g,img,s){
  const {layout,ink}=s;
  const dark=luminance(ink)<.24;
  g.save();
  if(layout==='orbit'){
    // Offset paper cutout, with three concentric registration lines and a starburst.
    g.fillStyle=dark?'#fad17d':'#122b52';g.fillRect(0,0,1000,1000);
    g.fillStyle=dark?'#ffa55f':'#ee5935';g.beginPath();
    g.moveTo(0,310);g.lineTo(1000,30);g.lineTo(1000,690);g.lineTo(0,970);g.fill();
    for(let r=415;r<466;r+=15)ring(g,500,500,r,dark?'#4b281c':'#fff0bc',2);
    g.save();g.beginPath();g.arc(500,500,393,0,Math.PI*2);g.clip();
    g.drawImage(img,96,96,808,808);g.fillStyle=dark?'#fffce953':'#11172850';g.fillRect(0,0,1000,1000);
    g.restore();
    if(s.decor){
      for(const [x,y,n] of [[125,740,69],[858,231,75],[933,300,27]]){
        star(g,x,y,n*.72,n,ink);
      }
    }
  }else if(layout==='journal'){
    const paper=dark?'#f9eed4':'#152822';
    g.fillStyle=paper;g.fillRect(0,0,1000,1000);
    const bottom=s.position==='bottom';
    const y=bottom?94:s.position==='middle'?95:400,h=s.position==='middle'?805:498;
    fillCrop(g,img,43,y,914,h);
    if(s.position==='middle'){g.fillStyle=dark?'#fffcbe55':'#04062147';g.fillRect(43,y,914,h)}
    if(s.decor){
      const edge=bottom?y+h+22:y-16;
      line(g,43,edge,957,edge,ink,2);
      g.fillStyle=dark?'#e3431d':'#ffb765';
      g.fillRect(43,edge-4,169,8);
      if(s.position!=='middle'){
        g.textAlign='right';g.font='650 18px Grotesk,sans-serif';g.letterSpacing='5px';
        g.fillText('RECORD   LETTER   PRESS',958,bottom?edge+32:edge-14);
      }
    }
  }else if(layout==='cuts'){
    g.fillStyle=dark?'#fff6de':'#15141a';g.fillRect(0,0,1000,1000);
    for(let i=0;i<3;i++){
      const x=i*338,w=324;
      const crop=i===1?1:.76;
      g.drawImage(img,i===0?0:i===1?img.width*.338:img.width*(1-.324*crop),img.height*(1-crop)*.5,img.width*.324*crop,img.height*crop,x,0,w,1000);
      if(i!==1){
        g.save();g.globalCompositeOperation='saturation';g.fillStyle='#333';g.fillRect(x,0,w,1000);
        g.globalCompositeOperation='soft-light';g.fillStyle=i?'#ffb033':'#4cb4e3';g.fillRect(x,0,w,1000);g.restore();
      }
    }
    g.fillStyle=dark?'#fff5da65':'#150f283f';g.fillRect(0,0,1000,1000);
  }else g.drawImage(img,0,0,1000,1000);
  g.restore();
}
async function looksStudio(){
  await rendered();
  const original=state(),crop=cachedCrop,looks=coverLooks();
  let at=looks.findIndex(([k])=>k===original.layout),match=true;
  if(at<0)at=0;
  const html=uiString('<div class="look-stage"><button data-action="left" aria-label="이전 스타일">')+icon('arrowLeft')+'</button>'+
    uiString('<canvas id="lookLarge" width="920" height="920" role="img" aria-label="커버 미리보기"></canvas>')+
    uiString('<button data-action="right" aria-label="다음 스타일">')+icon('arrowLeft')+'</button></div>'+
    '<div class="look-status"><strong id="lookName" aria-live="polite"></strong><span id="lookIndex"></span></div>'+
    uiString('<div id="lookShelf" role="group" aria-label="커버 스타일">')+looks.map(([k,n],i)=>
      '<button data-action="pickLook" data-look="'+k+'" data-order="'+i+'"><canvas width="196" height="196"></canvas><span>'+n+'</span></button>').join('')+'</div>'+
    uiString('<label class="toggle">글꼴과 글자 색도 맞추기<input type="checkbox" id="lookMatch" role="switch" checked></label>')+
    '<div class="look-actions"><button class="light" id="lookCompare">'+icon('eye')+uiString('누르면 원본</button>')+
    '<button class="primary" id="lookApply" data-action="applyLook">'+icon('check')+uiString('스타일 적용</button></div>');
  showDialog(uiString('커버 스타일'),html,'looks',async (action,b)=>{
    if(action==='left'||action==='right')pick(at+(action==='left'?-1:1));
    if(action==='pickLook')pick(Number(b.dataset.order));
    if(action==='applyLook'){change(recipe(at));closeDialog();showSide('a');if(narrowScreen.matches)moveSheet(false)}
  });
  const large=$('lookLarge'),items=$$('#lookShelf button'),compare=$('lookCompare');
  for(const button of $$('.look-stage button,#lookShelf button,#lookApply',modalBody))bindGestureConfirm(button);
  function recipe(i){
    const [layout,,font,ink,position]=looks[i];
    if(!match||original.layout===layout)return {layout};
    const lettering=defaultLettering();
    if(layout==='journal'){lettering.scale=.68;lettering.y=-58}
    if(layout==='film')lettering.shade=.16;
    return {layout,ink,font,position,lettering};
  }
  function pick(i){
    at=(i+looks.length)%looks.length;
    paintCover(large,crop,{...original,...recipe(at)});
    $('lookName').textContent=looks[at][1];
    $('lookIndex').textContent=two(at+1)+' / '+two(looks.length);
    items.forEach((b,index)=>b.setAttribute('aria-pressed',String(at===index)));
  }
  function redraw(){
    items.forEach((b,i)=>paintCover(b.firstChild,crop,{...original,...recipe(i)}));
    pick(at);
  }
  $('lookMatch').onchange=e=>{match=e.target.checked;redraw()};
  let drag=null;
  large.onpointerdown=e=>{if(e.isPrimary&&!e.button){large.setPointerCapture(e.pointerId);drag=e.clientX}};
  large.onpointercancel=()=>{drag=null};
  large.onpointerup=e=>{
    if(drag!==null&&Math.abs(drag-e.clientX)>34)pick(at+(e.clientX<drag?1:-1));
    drag=null;
  };
  function preview(){paintCover(large,crop,original);compare.classList.add('showing')}
  function restore(){if(compare.classList.contains('showing')){compare.classList.remove('showing');pick(at)}}
  compare.onpointerdown=e=>{if(e.isPrimary){compare.setPointerCapture(e.pointerId);preview()}};
  compare.onlostpointercapture=compare.onpointercancel=compare.onpointerup=compare.onblur=restore;
  compare.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();preview()}};
  compare.onkeyup=restore;
  $('lookShelf').onkeydown=e=>{
    if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){
      e.preventDefault();pick(at+({ArrowLeft:-1,ArrowRight:1,ArrowUp:-4,ArrowDown:4})[e.key]);items[at].focus();
    }
  };
  redraw();
}


// A fixed seed keeps the pressed pattern identical in the editor and the receiver.
function paintResin(g,style,base,accent){
  if(!style)return;
  const rand=rng(9331);
  g.save();
  g.beginPath();g.arc(0,0,482,0,2*Math.PI);g.clip();
  if(style===1){
    for(let i=0;i<142;i++){
      const angle=rand()*Math.PI*2,dist=rand()*340+140,w=rand()**2*13+1;
      const color=[accent,'#fff1c8','#fc7354','#1c2541'][i%4];
      g.save();g.rotate(angle);g.fillStyle=color;
      g.globalAlpha=.5+rand()*.46;
      if(i%3){
        g.beginPath();g.moveTo(-w,-dist);
        g.quadraticCurveTo(-w*.34,-dist-42,w*.5,-dist-(rand()*146+56));
        g.quadraticCurveTo(w*.52,-dist-14,w,-dist);
        g.quadraticCurveTo(2,-dist+1.8*w,-w,-dist);g.fill();
      }
      for(let n=0;n<7;n++)ring(g,(rand()-.5)*54,-dist+(rand()-.5)*142,w*rand()*.6,color);
      g.restore();
    }
  }
  if(style===2){
    g.rotate(-.32);
    const tone=luminance(base)>.3?'#233565':'#f6b788';
    g.fillStyle=tone;g.fillRect(-500,-600,509,1200);
    g.fillStyle=accent;g.fillRect(-8,-550,16,1100);
    for(let n=0;n<650;n++){
      const x=(rand()-.5)*47;
      ring(g,x,rand()*998-499,rand()*4,x<0?base:tone);
    }
  }
  if(style===3){
    // Pulled streaks of colored resin follow a spiral from the label to the rim.
    for(let i=0;i<185;i++){
      const a=rand()*2*Math.PI;
      g.save();g.rotate(a);g.scale(1,rand()*.38+.72);
      g.fillStyle=[accent,base,'#fffeec','#ef695b','#101f40','#fff0c6'][Math.floor(rand()*6)];
      g.globalAlpha=.12+.62*rand();
      const w=rand()**3*98+4;
      g.beginPath();g.moveTo(0,-110);
      g.bezierCurveTo(48+w*.8,-210,263-w*.4,-273,620,-133);
      g.bezierCurveTo(485,-225-w,170,-365-w,0,-110);g.fill();g.restore();
    }
  }
  if(style===4){
    g.globalAlpha=.94;
    g.fillStyle=angular(g,[[0,'#7278e7'],[.12,'#382a8a'],[.22,'#f05e9f'],[.36,'#ffb094'],[.43,'#fde968'],[.5,'#f68489'],[.67,'#ba54bd'],[.76,'#443099'],[.87,'#44c5d4'],[1,'#7278e7']],-.85);
    g.fillRect(-500,-500,1000,1000);
    const glow=g.createRadialGradient(0,0,130,0,0,492);
    [[0,base],[.3,'#16204125'],[.68,'#fff3'],[1,base+'96']].forEach(([n,c])=>glow.addColorStop(n,c));
    ring(g,0,0,486,glow);
  }
  g.restore();
}
function paintSeal(g,s,photo,face,ink){
  const [,kind,text]=s.press;
  g.save();ring(g,0,0,169,face);
  if(kind===1&&photo){
    g.beginPath();g.arc(0,0,151,0,Math.PI*2);g.clip();
    g.drawImage(photo,-151,-151,302,302);
    ring(g,0,0,149,ink,2);
  }else{
    const t=text||'RL';
    g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';
    ring(g,0,0,158,ink,1.4);ring(g,0,0,129,ink,2.4);
    g.font='750 15px Grotesk, sans-serif';
    edgeType(g,'R E C O R D   L E T T E R',143,0,2.32);
    edgeType(g,'S T E R E O   •   3 3  ⅓   R P M',143,0,2.3,true);
    textFits(g,t,200,t==='RL'?58:47,'Display, Pretendard, sans-serif','680');
    g.fillText(t,0,-64,200);
    for(const x of [-115,65]){line(g,x,0,x+50,0,ink,2);ring(g,x+25,0,6,ink)}
    star(g,0,77,17,28,ink);star(g,-36,79,7,12,ink);star(g,36,79,7,12,ink);
  }
  g.restore();
}
async function pressStudio(){
  await rendered();
  const s=state(), crop=cachedCrop;
  let color=s.disc,[effect,label,word]=s.press||[0,0,''],frame=0,alive=true;
  const effects=[uiString('단색'),uiString('스플래터'),uiString('투톤'),uiString('마블'),uiString('오로라')];
  const labels=[uiString('클래식'),uiString('커버 사진'),uiString('이름 각인')];
  const html=uiString('<section class="platter"><div class="print-spindle"><canvas id="platterBase" width="990" height="990" role="img" aria-label="레코드 미리보기"></canvas>')+
    '<canvas id="platterShine" width="990" height="990"></canvas></div>'+
    uiString('<button id="pressSpin" aria-label="회전 미리보기" aria-pressed="false">')+icon('rotate')+'</button>'+
    uiString('<button id="pressPNG" aria-label="투명 PNG 저장" title="투명 PNG 저장">')+icon('download')+'</button></section>'+
    '<div class="press-controls"><div class="label-row"><strong id="pressColorName"></strong><small>33 ⅓ &nbsp; RPM</small></div>'+
    uiString('<div class="press-colors" role="group" aria-label="레코드 색상">')+vinyls.map(([n,c],i)=>'<button data-resin="'+i+'" aria-label="'+n+'" title="'+n+'"><i style="background:'+c+'"></i></button>').join('')+'</div>'+
    uiString('<div class="press-fx" role="group" aria-label="재질">')+effects.map((t,i)=>'<button data-finish="'+i+'"><canvas width="138" height="138"></canvas><span>'+t+'</span></button>').join('')+'</div>'+
    uiString('<h3>가운데 라벨</h3><div class="seg">')+labels.map((t,i)=>'<button data-label-type="'+i+'">'+t+'</button>').join('')+'</div>'+
    uiString('<label id="pressMonogram" hidden><span class="label-row">라벨에 넣을 이름<span id="pressCount"></span></span><input id="pressText" maxlength="10" type="text" placeholder="RL" autocomplete="off"></label></div>')+
    '<div class="press-footer"><button class="light" data-action="clearPress">'+icon('rotate')+uiString('초기화</button>')+
    '<button class="primary" data-action="usePress">'+icon('check')+uiString('LP 적용</button></div>');
  const value=()=>effect||label?[effect,label,label===2?word.trim():'']:null;
  showDialog(uiString('LP 꾸미기'),html,'press-lab',async key=>{
    if(key==='clearPress'){color=0;label=effect=0;word='';$('pressText').value='';draw(true)}
    if(key==='usePress'){
      const press=value();
      if(color!==s.disc||JSON.stringify(s.press||null)!==JSON.stringify(press))change({disc:color,press});
      closeDialog();showSide('a');if(narrowScreen.matches)moveSheet(false);
    }
  },()=>{alive=false;cancelAnimationFrame(frame)});
  const base=$('platterBase'),top=$('platterShine'),field=$('pressText');
  field.value=word;
  function paint(){drawVinyl(base,top,{disc:color,press:value()},crop)}
  function draw(tiles=false){
    if(tiles){
      const glare=canvasOf(138);
      $$('[data-finish]',modalBody).forEach((b,i)=>drawVinyl(b.firstChild,glare,{disc:color,press:[i,0,'']},crop));
    }
    for(const [attr,id] of [['resin',color],['finish',effect],['label-type',label]]){
      for(const b of $$('[data-'+attr+']',modalBody))b.setAttribute('aria-pressed',String(+b.getAttribute('data-'+attr)===id));
    }
    $('pressColorName').textContent=vinyls[color][0];
    $('pressMonogram').hidden=label!==2;
    $('pressCount').textContent=word.length+' / 10';paint();
  }
  $$('[data-resin]',modalBody).forEach((b,i)=>b.onclick=()=>{color=i;draw(true)});
  $$('[data-finish]',modalBody).forEach((b,i)=>b.onclick=()=>{effect=i;draw()});
  $$('[data-label-type]',modalBody).forEach((b,i)=>b.onclick=()=>{
    label=i;draw();if(label===2)field.scrollIntoView({block:'nearest'});
  });
  field.oninput=()=>{
    word=field.value;$('pressCount').textContent=word.length+' / 10';
    cancelAnimationFrame(frame);frame=requestAnimationFrame(paint);
    ensurePrintFonts({...s,press:value()})?.then(()=>{if(alive)paint()});
  };
  $('pressSpin').onclick=e=>{
    const running=base.classList.toggle('turning');
    e.currentTarget.setAttribute('aria-pressed',String(running));
  };
  $('pressPNG').onclick=async e=>{
    const button=e.currentTarget;button.disabled=true;
    try{
      const next={disc:color,press:value()};
      await ensurePrintFonts(next);
      if(!alive)return;
      const out=canvasOf(1600),light=canvasOf(1600);
      drawVinyl(out,light,next,crop);
      const g=out.getContext('2d');g.setTransform(1,0,0,1,0,0);g.drawImage(light,0,0);
      const png=await blobCanvas(out,'image/png');
      if(alive)download(png,filename(s.title)+' - LP.png');
    }catch(err){if(alive)onError(err)}finally{button.disabled=false}
  };
  draw(true);
}


// Only the built-in recordings may be combined in a portable recipe.
function tapeRecipe(t){
  return {parts:t.parts.map(pair=>pair.slice()),seconds:t.seconds,fade:t.fade};
}
function validTape(t){
  return !!t&&[8,15,24].includes(t.seconds)&&[0,2,4].includes(t.fade)&&
    Array.isArray(t.parts)&&[2,3].includes(t.parts.length)&&t.parts.every(pair=>
      Array.isArray(pair)&&pair.length===2&&musicList.some(x=>x.song===pair[0])&&
      Number.isInteger(pair[1])&&pair[1]>=0&&pair[1]+t.seconds<=media.waves[pair[0]].duration);
}
function tapeDuration(t){return t.parts.length*(t.seconds-t.fade)+t.fade}
function tapeMark(t,i){return i*(t.seconds-t.fade)}
function tapeAt(t,seconds){
  return clamp(Math.floor((seconds+t.fade*.5)/(t.seconds-t.fade)),0,t.parts.length-1);
}
async function pressTape(t,active=()=>true){
  if(!validTape(t))throw fail(uiString('선택한 구간을 다시 확인해 주세요.'));
  const rate=32000,span=t.seconds*rate,overlap=t.fade*rate;
  const out=new AudioBuffer({length:rate*tapeDuration(t),numberOfChannels:2,sampleRate:rate});
  let max=.98;
  for(const [i,[key,start]] of t.parts.entries()){
    if(!active())return;
    const pcm=await decodeAudio(await audioBytes(media.music[key]),rate);
    if(!active())return;
    const edge=(i?overlap:0)||Math.round(rate*(i?.028:.18));
    const tail=(i<t.parts.length-1?overlap:0)||Math.round(rate*(i===t.parts.length-1?.6:.028));
    const offset=rate*start,head=tapeMark(t,i)*rate;
    const l=pcm.getChannelData(0),r=pcm.getChannelData(Math.min(1,pcm.numberOfChannels-1));
    const left=out.getChannelData(0),right=out.getChannelData(1);
    // Sine envelopes give equal power over the shared section. Link the limiter across both channels.
    for(let j=0;j<span;j++){
      const v=Math.min(1,j/edge,(span-j-1)/tail);
      const gain=v===1?1:Math.sin(v*Math.PI/2);
      left[head+j]+=(l[offset+j]||0)*gain;
      right[head+j]+=(r[offset+j]||0)*gain;
      max=Math.max(max,Math.abs(left[head+j]),Math.abs(right[head+j]));
    }
  }
  if(max>.98)for(let c=0;c<2;c++){
    const data=out.getChannelData(c);
    for(let i=0;i<data.length;i++)data[i]*=.98/max;
  }
  const url=await readData(wavFromMic(out));
  return {name:'Mixtape · '+two(t.parts.length),genre:'Mix',url,duration:out.duration,peaks:samplePeaks(out)};
}
function tapeChapters(s){
  if(s.song!=='mix')return '';
  return s.tape.parts.map(([id],i)=>'<button data-chapter="'+tapeMark(s.tape,i)+'" data-track="'+esc(soundtrack(id).track)+'"><b>'+two(i+1)+'</b><span>'+esc(soundtrack(id).track)+'</span></button>').join('');
}
function tapeTrack(t,now){
  const i=tapeAt(t,now);
  return {name:soundtrack(t.parts[i][0]).track,index:two(i+1)+' / '+two(t.parts.length)};
}
function tapeStrip(){
  const s=state(),mixed=s.song==='mix',rail=$('tapeStrip');
  const available=!!(window.OfflineAudioContext||window.webkitOfflineAudioContext);
  $('startTape').hidden=!available;$('trimStrip').hidden=!available||mixed;
  $('startTape').setAttribute('aria-pressed',String(mixed));
  $('tapeInfo').textContent=mixed?s.tape.parts.length+' × '+s.tape.seconds+'s  ·  '+clock(tapeDuration(s.tape)):uiString('오리지널 음악을 두세 곡 이어 보세요.');
  rail.hidden=!mixed;rail.innerHTML=tapeChapters(s);
  for(const b of $$('button',rail))b.onclick=()=>{
    if(player.readyState){player.currentTime=Number(b.dataset.chapter)+(Number(b.dataset.chapter)?s.tape.fade/2:0);syncTime()}
    if(player.paused)startPlay();
  };
}
function syncTape(t,now){
  const i=tapeAt(t,now);
  const rail=$('tapeStrip');
  if(rail.children[i]?.getAttribute('aria-current')==='true')return;
  const {name,index}=tapeTrack(t,now);
  $('trackName').querySelector('span').textContent=name;$('genre').textContent=index;
  [...rail.children].forEach((b,j)=>b.setAttribute('aria-current',String(j===i)));
  drawTapeLabel(t,now);
}
function drawTapeLabel(t,now){
  if(!$('roomTrack'))return;
  const {name,index}=tapeTrack(t,now);
  $('roomTrack').textContent=name;$('roomLabel').textContent='MIXTAPE   ·   '+index;
}
function makeTape(){
  const s=state(),existing=s.song==='mix';
  const first=musicList.find(t=>t.song===s.song)||musicList[0];
  const parts=[first,...musicList.filter(t=>t!==first&&t!==musicList[0]),musicList[0]].slice(0,2).map(t=>[t.song,0]);
  const t=existing?tapeRecipe(s.tape):{parts,seconds:15,fade:2};
  let at=0,alive=true,busy=false,last=existing?s.tape.audio:null,loaded=null,stopAt=null;
  const preview=new Audio();
  player.pause();
  const selects=(k,title,values,init)=>'<div class="tape-options"><strong>'+title+'</strong><div role="group" aria-label="'+title+'">'+
    values.map(x=>'<button data-action="'+k+'" data-n="'+x+'" aria-pressed="'+(x===init)+'">'+(x?x+'s':uiString('없음'))+'</button>').join('')+'</div></div>';
  const html='<div class="tape-studio">'+
    '<section class="tape-first"><div class="tape-shell"><div class="tape-print"><div><b>RL</b><em id="tapeName"></em><b>A</b></div>'+
    '<div class="tape-reels" aria-hidden="true"><i></i><span></span><i></i></div></div>'+
    uiString('<div class="tape-transport"><button id="tryTape" data-action="playTape" aria-label="미리 듣기">')+icon('play')+'</button>'+
    '<div><div><span id="tapeSpot">MIXTAPE</span><time id="tapeClock"></time></div>'+
    uiString('<input id="tapeSeek" aria-label="재생 위치" type="range" min="0" step=".05" value="0"></div></div></div>')+
    '<div id="tapeOrder"></div></section><section class="tape-second">'+
    '<div class="tape-pick"><label for="tapeSong" id="tapeStep"></label><select id="tapeSong">'+musicList.map(x=>'<option value="'+x.song+'">'+x.track+'</option>').join('')+'</select></div>'+
    uiString('<div class="tape-crop"><div class="label-row"><label for="tapeFrom">시작 위치</label><output id="tapeTimes"></output></div>')+
    '<div class="tape-trim"><button id="tapeDown" aria-label="−1s">−1s</button>'+
    '<div class="tape-wave"><canvas id="tapeWave" width="850" height="116"></canvas><input type="range" id="tapeFrom" min="0" step="1"></div>'+
    '<button id="tapeUp" aria-label="+1s">+1s</button></div></div>'+
    selects('tapeSpan',uiString('곡마다'), [8,15,24],t.seconds)+selects('tapeFade',uiString('겹쳐 듣기'),[0,2,4],t.fade)+
    '<p class="note" id="tapeHelp" role="status"></p></section></div>'+
    '<div class="tape-end"><button class="light" data-action="transition" id="hearJoint">'+icon('phones')+uiString('연결부 듣기</button>')+
    '<button class="primary" data-action="applyTape" id="applyTape">'+icon('check')+uiString('이어 붙이기</button></div>');
  showDialog(uiString('믹스테이프'),html,'tape-lab',perform,()=>{
    alive=false;preview.pause();preview.removeAttribute('src');preview.load();
    document.removeEventListener('visibilitychange',hidden);
  });
  const order=$('tapeOrder'),start=$('tapeFrom'),source=$('tapeSong'),seek=$('tapeSeek'),status=$('tapeHelp');
  function hidden(){if(document.hidden)preview.pause()}
  document.addEventListener('visibilitychange',hidden);
  function help(){status.textContent=uiString('곡을 눌러 구간을 고르세요. 겹쳐 듣기를 늘리면 두 곡이 천천히 섞여요.')}
  function invalidate(){
    preview.pause();last=loaded=stopAt=null;seek.value=0;
    preview.removeAttribute('src');preview.load();modalBody.querySelector('.error')?.remove();help();
  }
  function meter(){
    if(!alive)return;
    const now=loaded?preview.currentTime||0:Number(seek.value);
    const i=tapeAt(t,now),d=tapeDuration(t);
    if(stopAt!==null&&now>=stopAt){stopAt=null;preview.pause()}
    if(loaded)seek.value=now;
    $('tapeName').textContent=soundtrack(t.parts[i][0]).track;
    $('tapeClock').textContent=clock(now)+' / '+clock(d);
    $('tapeSpot').textContent='MIXTAPE  '+two(i+1)+' / '+two(t.parts.length);
    $$('.tape-row',order).forEach((row,j)=>row.classList.toggle('sounding',i===j&&!preview.paused));
  }
  function transport(){
    if(!alive)return;
    $('tryTape').innerHTML=icon(preview.paused?'play':'pause');
    $('tryTape').setAttribute('aria-label',preview.paused?uiString('미리 듣기'):uiString('일시 정지'));
    modal.classList.toggle('rolling',!preview.paused);meter();
  }
  preview.ontimeupdate=meter;preview.onplay=preview.onpause=preview.onended=transport;
  function clip(){
    const [song,from]=t.parts[at],c=$('tapeWave'),g=c.getContext('2d'),wave=media.waves[song];
    start.max=Math.floor(wave.duration)-t.seconds;start.value=from;
    $('tapeDown').disabled=from===0;$('tapeUp').disabled=from===Number(start.max);
    $('tapeTimes').textContent=clock(from)+' – '+clock(from+t.seconds);
    const x=from/wave.duration*c.width,w=t.seconds/wave.duration*c.width;
    g.clearRect(0,0,c.width,c.height);
    g.fillStyle='#ffe5d8';g.fillRect(x,0,w,c.height);
    for(let i=0;i<100;i++){
      const h=Math.min(97,wave.peaks[Math.floor(wave.peaks.length*i/100)]||4),pos=(i+.5)*c.width/100;
      g.fillStyle=pos>=x&&pos<x+w?'#ef4a27':'#adaaa3';g.fillRect(pos-2.5,(116-h)/2,5,h);
    }
    g.fillStyle='#d33211';g.fillRect(x,0,4,116);g.fillRect(x+w-4,0,4,116);
    start.setAttribute('aria-valuetext',clock(from));
  }
  function render(){
    order.innerHTML=t.parts.map(([song],i)=>{
      const move=(key,symbol,disabled,label)=>'<button data-action="'+key+'" data-index="'+i+'" aria-label="'+label+'" '+(disabled?'disabled':'')+'>'+icon(symbol)+'</button>';
      return '<div class="tape-row"><button data-action="pickPart" data-index="'+i+'" aria-pressed="'+(at===i)+'">'+
        '<b>'+two(i+1)+'</b><img alt=""><span>'+esc(soundtrack(song).track)+'</span></button>'+
        move('earlier','arrowLeft',i===0,uiString('앞으로 이동'))+move('later','arrowLeft',i===t.parts.length-1,uiString('뒤로 이동'))+
        move('omit','x',t.parts.length===2,uiString('목록에서 빼기'))+'</div>';
    }).join('')+(t.parts.length===2?'<button data-action="addPart">'+icon('plus')+uiString('세 번째 곡 추가</button>'):'');
    $$('img',order).forEach((img,i)=>img.src=(media.thumbs||media.photos)[soundtrack(t.parts[i][0]).photo]);
    $('tapeStep').textContent=two(at+1)+'  /  '+t.parts.length;
    source.value=t.parts[at][0];
    for(const b of $$('[data-n]',modalBody))b.setAttribute('aria-pressed',String(+b.dataset.n===(b.dataset.action==='tapeSpan'?t.seconds:t.fade)));
    seek.max=tapeDuration(t);clip();meter();
  }
  function waiting(value){
    busy=value;modalBody.setAttribute('aria-busy',String(value));
    modalBody.inert=value;
    if(value)status.textContent=uiString('선택한 구간을 잇고 있어요…');
    else help();
  }
  async function perform(action,b){
    if(busy)return;
    const i=Number(b.dataset.index);
    if(action==='pickPart'){
      at=i;render();order.querySelectorAll('[data-action=pickPart]')[i].focus({preventScroll:true});
      return;
    }
    if(['applyTape','playTape','transition'].includes(action)){
      if(action==='playTape'&&!preview.paused){preview.pause();return}
      const pos=action==='transition'?Math.max(0,tapeMark(t,at===0?1:at)-2):Number(seek.value);
      if(!last){
        waiting(true);
        try{last=await pressTape(t,()=>alive)}
        catch(err){if(alive)throw err.userMessage?err:fail(uiString('음악을 불러오지 못했어요. 연결을 확인해 주세요.'));return}
        finally{if(alive)waiting(false)}
        if(!alive)return;
      }
      if(action==='applyTape'){
        if(last!==s.tape?.audio)change({song:'mix',tape:{...tapeRecipe(t),audio:last},segment:null});
        closeDialog();return;
      }
      if(loaded!==last){
        preview.src=last.url;loaded=last;
      }
      stopAt=action==='transition'?pos+4+t.fade:null;
      preview.currentTime=pos>=last.duration-.04?0:pos;
      if(!document.hidden){
        try{await preview.play()}
        catch(e){if(alive&&e.name!=='AbortError')status.textContent=uiString('재생을 다시 눌러 주세요.')}
      }
      return;
    }
    invalidate();
    if(action==='earlier'||action==='later'){
      const j=i+(action==='earlier'?-1:1);
      [t.parts[i],t.parts[j]]=[t.parts[j],t.parts[i]];at=j;
    }
    if(action==='omit'){t.parts.splice(i,1);at=Math.min(i,1)}
    if(action==='addPart'){
      const key=musicList.find(x=>!t.parts.some(([k])=>x.song===k)).song;
      t.parts.push([key,0]);at=2;
    }
    if(action==='tapeSpan'){
      t.seconds=+b.dataset.n;
      for(const row of t.parts)row[1]=Math.min(row[1],Math.floor(media.waves[row[0]].duration)-t.seconds);
    }
    if(action==='tapeFade')t.fade=+b.dataset.n;
    render();
    if(['omit','addPart','earlier','later'].includes(action))order.querySelectorAll('[data-action=pickPart]')[at].focus({preventScroll:true});
  }
  source.onchange=()=>{invalidate();t.parts[at]=[source.value,0];render()};
  start.oninput=()=>{
    if(loaded||last||+seek.value)invalidate();
    t.parts[at][1]=+start.value;clip();
  };
  for(const [id,delta] of [['tapeDown',-1],['tapeUp',1]])$(id).onclick=()=>{
    start.value=Number(start.value)+delta;start.oninput();
  };
  seek.oninput=()=>{stopAt=null;if(loaded)preview.currentTime=Number(seek.value);meter()};
  help();render();
}


// All formats share the cue list used by the reading room and the standalone player.
function verseSheet(opts,s,track){
  const lines=cueLines(s.message);
  const original=opts.mode==='movie'&&opts.timing==='track'&&s.cues&&validCues(s.cues,s.message);
  const stamps=original&&s.cues.length?s.cues:autoCues(lines);
  const seconds=opts.seconds||track.duration;
  const times=stamps.map(p=>p*(original?track.duration:seconds)/10000-(original?opts.start:0));
  const layout={...formats[opts.format],...({
    story:{top:238,y:379,size:564,marker:1100,line:1282,depth:223,credit:1484,wave:1601},
    feed:{top:109,y:210,size:476,marker:810,line:953,depth:198,credit:1110,wave:1223},
    square:{top:91,y:169,size:380,marker:640,line:762,depth:160,credit:900,wave:991}
  })[opts.format]};
  function at(t){
    let i=0;
    while(i+1<times.length&&times[i+1]<=t+.00001)i++;
    return i;
  }
  const start=at(0),end=at(Math.max(0,seconds-.001));
  const pageno=n=>String(n+1).padStart(2,'0');
  const hand=s.letterFont==='pen',serif=s.letterFont==='serif';
  const type=printFamily(hand?'Pen, SerifKR, serif':serif?'SerifKR,serif':'Pretendard,sans-serif');
  let ink,accent,glyphs;
  function mount(bg,fg,tint){
    ink=fg;accent=tint;
    const g=bg.getContext('2d');
    g.save();
    g.textAlign='center';g.textBaseline='middle';g.fillStyle=ink;
    const title=track.name;
    textFits(g,title,875,32,'Grotesk,Pretendard,sans-serif','600');
    g.globalAlpha=.82;g.fillText(title,540,layout.credit,875);
    g.globalAlpha=.24;g.strokeStyle=ink;g.lineWidth=2;
    for(const x of [110,690]){g.beginPath();g.moveTo(x,layout.marker);g.lineTo(x+280,layout.marker);g.stroke()}
    g.restore();
    // Break on grapheme boundaries and shrink until all lines fit the reserved type area.
    glyphs=lines.map(line=>{
      for(let px=hand?94:70;px>=12;px-=2){
        const font=(serif||hand?'400 ':'600 ')+px+'px '+type;
        g.font=font;
        const rows=wrap(g,line,880);
        const leading=px*(hand?1.18:1.39);
        if(rows.length*leading<=layout.depth||px===12)return {font,rows,leading};
      }
    });
  }
  function print(g,t,moving){
    const i=moving?at(t):clamp(opts.quote||0,0,lines.length-1);
    const {font,rows,leading}=glyphs[i];
    g.save();g.textAlign='center';g.textBaseline='middle';
    g.fillStyle=accent;g.font='italic 800 95px Brand,Georgia,serif';
    g.fillText('“',451,layout.marker+22);
    g.fillStyle=ink;g.font='700 25px Grotesk,sans-serif';
    g.fillText(pageno(i)+'   /   '+pageno(lines.length-1),567,layout.marker);
    const inTime=i===start?0:Math.min(.29,((times[i+1]??seconds)-times[i])*.22);
    const outTime=i===end?0:Math.min(.19,(times[i+1]-times[i])*.16);
    const appear=moving&&inTime?smooth((t-times[i])/inTime):1;
    const remain=moving&&outTime?smooth((times[i+1]-t)/outTime):1;
    g.globalAlpha=.12+.88*appear*remain;
    g.font=font;
    const top=layout.line-(rows.length-1)*leading*.5+(remain-appear)*23;
    rows.forEach((row,r)=>g.fillText(row,540,top+leading*r,892));
    g.restore();
  }
  return {layout,lines,times,at,mount,print,start,end};
}
function verseControls(opts,s,next){
  const movie=opts.mode==='movie';
  if(!s.message.trim())return '';
  let out='<div class="verse-tools"><label class="toggle">'+icon(movie?'film':'mail')+(movie?uiString('편지를 한 줄씩 영상에 표시'):uiString('편지 한 줄을 이미지에 표시'))+'<input type="checkbox" id="verseOn" role="switch" '+(opts.verse?'checked':'')+'></label>';
  if(opts.verse){
    if(movie&&s.cues)out+=next('timing',[['fit',uiString('영상 길이에 맞춤')],['track',uiString('원곡 타이밍')]],opts.timing);
    out+='<p class="note">'+(movie?(s.cues&&opts.timing==='track'?uiString('선택한 구간에 해당하는 문장만 나와요.'):uiString('영상에 편지 본문 전체가 나와요.')):uiString('선택한 문장과 앞면만 담아요. 소리는 포함되지 않아요.'))+'</p>';
  }
  return out+'</div>';
}
function versePreview(box,renderer,opts,play,stop){
  const {verse,canvas,draw}=renderer;
  const movie=opts.mode==='movie';
  const holder=document.createElement('div');
  holder.className='verse-scrub';
  const control=movie?uiString('<button type="button" class="circle" id="versePlay" aria-label="선택 구간 듣기">')+icon('play')+uiString('</button><input id="verseTime" type="range" aria-label="영상 미리보기 위치" min="0" max="')+Math.max(0,opts.seconds-1/FPS)+'" step="0.01" value="0"><output id="verseClock"></output>':
    uiString('<button id="verseLeft" aria-label="이전 문장">')+icon('chevron')+uiString('</button><b id="verseNumber"></b><button id="verseRight" aria-label="다음 문장">')+icon('chevron')+'</button>';
  holder.innerHTML='<div>'+control+'</div><span id="verseText" dir="auto"></span>';
  const zoom=document.createElement('button');
  zoom.className='verse-zoom';zoom.type='button';zoom.setAttribute('aria-label',uiString('미리보기 확대'));
  zoom.setAttribute('aria-pressed','false');
  zoom.onclick=()=>{zoom.setAttribute('aria-pressed',String(box.classList.toggle('enlarged')))};
  zoom.append(canvas);box.append(zoom,holder);
  let previous=-1;
  function show(t,animate=movie){
    draw(t,animate);
    const i=movie?verse.at(t):opts.quote;
    if(movie){
      $('verseTime').value=t;
      $('verseClock').value=clock(t);
    }else $('verseNumber').textContent=(i+1)+' / '+verse.lines.length;
    if(i!==previous){
      $('verseText').textContent=verse.lines[i];previous=i;
    }
  }
  if(movie){
    $('verseTime').oninput=e=>{stop();show(Number(e.target.value))};
    $('versePlay').onclick=play;
  }else{
    const move=d=>{opts.quote=(opts.quote+verse.lines.length+d)%verse.lines.length;show(0)};
    $('verseLeft').onclick=()=>move(-1);$('verseRight').onclick=()=>move(1);
    $('verseLeft').disabled=$('verseRight').disabled=verse.lines.length<2;
  }
  return show;
}


const letterFragment=/^#rl1=(ko|en|ja|zh|zh-CN)\.([dr])([\w-]{12,4096})$/;
// Received letters never use the editor's database. A visit only checks whether a bookmark exists.
function mailStore(action,entry){
  return new Promise((resolve,reject)=>{
    const req=indexedDB.open('recordletter.inbox.1',1);
    req.onupgradeneeded=()=>req.result.createObjectStore('letters',{keyPath:'hash'});
    req.onerror=req.onblocked=reject;
    req.onsuccess=()=>{
      const store=req.result;
      const tx=store.transaction('letters',['all','has'].includes(action)?'readonly':'readwrite');
      const letters=tx.objectStore('letters');
      let result;
      tx.oncomplete=()=>{store.close();resolve(result)};
      tx.onabort=()=>{store.close();reject(tx.error)};
      if(action==='all')letters.getAll().onsuccess=e=>{result=e.target.result.filter(m=>m.hash==='#bloom'||letterFragment.test(m.hash)||sealedFragment.test(m.hash))};
      else if(action==='has')letters.count(entry.hash).onsuccess=e=>{result=!!e.target.result};
      else{
        // One transaction keeps simultaneous saves or favorites in different tabs consistent.
        letters.get(entry.hash).onsuccess=e=>{
          const item=e.target.result;
          if(action==='save'&&!item)letters.add(entry);
          if(action==='like'&&item)letters.put({...item,liked:!item.liked});
          if(action==='remove'&&item){result=item;letters.delete(entry.hash)}
        };
      }
    };
  });
}
function inboxMark(saved){
  if(document.documentElement.dataset.view!=='letter')return;
  const btn=$('keepReceived');
  const title=saved?uiString('받은 편지함'):uiString('우편함에 저장');
  btn.setAttribute('aria-label',title);btn.title=title;
  btn.dataset.saved=String(saved);
  btn.innerHTML=icon('bookmark')+'<span>'+title+'</span>';
}
async function initInbox(s){
  const btn=$('keepReceived');
  const hash=location.hash;
  let locked=false;
  async function refreshMark(){
    if(locked||hash!==location.hash)return;
    try{const saved=await mailStore('has',{hash});if(!locked)inboxMark(saved)}
    catch{inboxMark(false)}
  }
  inboxMark(false);btn.hidden=false;
  btn.onclick=async ()=>{
    if(locked||hash!==location.hash)return;
    if(btn.dataset.saved==='true'){openInbox();return}
    locked=true;btn.disabled=true;
    try{
      const canvas=canvasOf(204,204);
      canvas.getContext('2d').drawImage($('cover'),0,0,204,204);
      const modern=usesAlbum(s)?4:!!(s.cinema||s.coda||(sealedFragment.test(hash)&&new URLSearchParams(location.search).get('gift')==='3'));
      await mailStore('save',{hash,modern,from:s.from.trim(),to:s.to.trim(),title:s.title.trim(),track:currentSong(s).name,
        image:canvas.toDataURL('image/jpeg',.87),liked:false,saved:Date.now()});
      inboxMark(true);
      toast(sealedFragment.test(hash)?uiString('링크만 보관했어요. 만료되기 전에 음악 엽서 파일로 저장하세요.'):uiString('이 브라우저에 보관했어요. 책갈피를 다시 누르면 우편함이 열려요.'),3900);
    }catch{toast(uiString('우편함을 사용할 수 없어요. 음악 엽서를 파일로 저장해 주세요.'),4200)}
    finally{locked=false;btn.disabled=false}
  };
  window.addEventListener('pageshow',refreshMark);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshMark()});
  await refreshMark();
}
function openInbox(){
  let list=[],liked=false,closed=false,busy=false,ticket=0;
  const removed=[];
  const header='<div class="in-find"><label>'+icon('search')+uiString('<input id="mailQuery" type="search" autocomplete="off" aria-label="이름, 제목, 곡 검색" placeholder="이름, 제목, 곡 검색"></label>')+
    '<button data-action="favorites" id="favMail" aria-pressed="false">'+icon('heart')+uiString('좋아요</button></div>')+
    '<div class="in-index"><b id="mailCount" aria-live="polite"></b><span>RECORD LETTER &nbsp; / &nbsp; INBOX</span></div>'+
    '<div id="mailNotice" role="status"></div><div id="mailItems"></div>'+
    '<p class="note in-note">'+icon('device')+uiString('링크와 표지는 이 브라우저에만 저장돼요. 브라우저 데이터를 지우면 사라져요. 링크를 가진 사람은 누구나 편지를 열 수 있어요.</p>');
  showDialog(uiString('받은 편지함'),header,'inbox-view',choose,()=>{closed=true});
  const items=$('mailItems'),query=$('mailQuery'),notice=$('mailNotice');
  const failMsg=uiString('우편함을 사용할 수 없어요. 음악 엽서를 파일로 저장해 주세요.');
  const refresh=async ()=>{
    const n=++ticket;
    try{
      const data=await mailStore('all');
      if(closed||n!==ticket)return;
      list=data.sort((a,b)=>b.saved-a.saved);render();
      inboxMark(list.some(m=>m.hash===location.hash));
    }catch{if(!closed)notice.textContent=failMsg}
  };
  function render(){
    const needle=query.value.trim().normalize().toLowerCase();
    const matches=[];
    list.forEach((m,i)=>{
      if(liked&&!m.liked)return;
      if(![m.from,m.to,m.title,m.track].join(' ').normalize().toLowerCase().includes(needle))return;
      const title=m.title||uiString('제목 없는 레코드');
      const saved=dateText(localDay(new Date(m.saved)));
      matches.push('<article class="in-letter" data-mail="'+i+'">'+
        '<button class="in-open" data-action="readMail"><img alt="" loading="lazy" width="82" height="82"><span><small>From. '+esc(m.from||uiString('나'))+'</small><strong dir="auto">'+esc(title)+'</strong><em>'+esc(m.track)+'</em></span>'+icon('chevron')+'</button>'+
        '<div class="in-actions"><time>'+esc(saved)+uiString('</time><button data-action="likeMail" aria-label="좋아요" title="좋아요" aria-pressed="')+!!m.liked+'">'+icon('heart')+'</button>'+
        uiString('<button data-action="linkMail" aria-label="링크 복사" title="링크 복사">')+icon('copy')+'</button>'+
        uiString('<button data-action="removeMail" aria-label="우편함에서 삭제" title="우편함에서 삭제">')+icon('delete')+'</button></div></article>');
    });
    $('mailCount').textContent=matches.length+' / '+list.length;
    items.innerHTML=matches.join('')||'<div class="in-empty">'+icon('mail')+'<strong>'+(list.length?uiString('검색 결과가 없어요.'):uiString('아직 보관한 편지가 없어요.'))+'</strong>'+
      (!list.length?uiString('<p>받은 링크에서 책갈피를 누르면 여기서 다시 열 수 있어요.</p>'):uiString('<button data-action="resetMail" class="light">전체 보기</button>'))+'</div>';
    for(const article of $$('[data-mail]',items)){
      const uri=list[+article.dataset.mail].image;
      if(/^data:image\/jpeg;base64,/.test(uri))article.querySelector('img').src=uri;
    }
    $('favMail').setAttribute('aria-pressed',String(liked));
    notice.replaceChildren();
    if(removed.length)notice.innerHTML=uiString('<span>우편함에서 지웠어요.</span><button data-action="undoMail">')+icon('undo')+uiString('실행 취소</button>');
  }
  async function choose(action,button){
    if(busy||closed)return;
    if(action==='favorites'){liked=!liked;render();return}
    if(action==='resetMail'){query.value='';liked=false;render();return}
    const card=button.closest('[data-mail]');
    const item=list[+card?.dataset.mail];
    if(action==='linkMail'&&item){
      let box=card.querySelector('.mail-address');
      if(!box){
        box=document.createElement('div');box.className='mail-address';
        box.innerHTML=uiString('<input readonly type="text" aria-label="음악 엽서 링크"><p class="note" role="status"></p>');
        card.append(box);
      }
      const input=box.firstElementChild;
      input.value=letterAddress(item.hash,item.modern);
      await copyField(input,box.lastElementChild,uiString('링크를 복사했어요.'),uiString('주소를 직접 선택해 복사해 주세요.'));
      return;
    }
    busy=true;
    try{
      if(action==='readMail'&&item){
        if(item.hash===location.hash){closeDialog();return}
        if(document.documentElement.dataset.view!=='letter'&&dirty&&!await flushDraft()){
          notice.textContent=uiString('초안을 저장하지 못했어요. 현재 작업을 먼저 파일로 내보내 주세요.');return;
        }
        if(!closed)location.hash=item.hash;
        return;
      }
      if(action==='likeMail'&&item)await mailStore('like',item);
      else if(action==='removeMail'&&item){
        const gone=await mailStore('remove',item);
        if(gone)removed.push(gone);
      }else if(action==='undoMail'&&removed.length){
        await mailStore('save',removed.at(-1));removed.pop();
      }else return;
      if(!closed)await refresh();
      if(!closed){
        const row=$$('[data-mail]',items).find(el=>list[+el.dataset.mail].hash===item?.hash);
        (row?.querySelector('[data-action=likeMail]')||notice.querySelector('button')||$('favMail')).focus({preventScroll:true});
        if(action==='removeMail')notice.scrollIntoView({block:'nearest'});
      }
    }catch{if(!closed)notice.textContent=failMsg}
    finally{busy=false}
  }
  query.oninput=render;
  refresh();
}


// Editor preferences stay on the device and never enter an album or its shared URL.
const shelfPrefs='record-letter.workbench.1';
const defaultPins=['weather','film','tone','prints'];
function workingTools(){
  const audio=!!(window.OfflineAudioContext||window.webkitOfflineAudioContext);
  return [
    ['hearts','heart',uiString('마음으로 시작'),'cover'],['coda','mic',uiString('비밀 트랙'),'music',!audio],
    ['memories','library',uiString('추억 앨범'),'keep'],['capsule','clock',uiString('타임캡슐'),'keep'],
    ['looks','layers',uiString('커버 스타일'),'cover'],['press','discCut',uiString('LP 꾸미기'),'cover'],
    ['lettering','type',uiString('제목 꾸미기'),'cover'],['adjust','sliders',uiString('사진 조정'),'cover'],
    ['film','film',uiString('필름 편지'),'cover'],['collage','tiles',uiString('콜라주'),'cover'],['stickers','sticker',uiString('스티커'),'cover'],
    ['weather','sparkles',uiString('움직이는 커버'),'cover'],['editions','grid',uiString('테마 모음'),'cover'],
    ['tone','pulse',uiString('사운드 스튜디오'),'music',!audio],
    ['tape','cassette',uiString('믹스테이프'),'music',!audio],['voice','mic',uiString('목소리 녹음'),'music',!audio],
    ['trim','scissors',uiString('구간 편집'),'music',!audio||state().song==='mix'],['listen','phones',uiString('감상실'),'music'],
    ['write','pen',uiString('크게 쓰기'),'letter'],['stamp','stamp',uiString('손그림 우표'),'letter'],
    ['cues','pulse',uiString('노래에 맞춰 읽기'),'letter',!state().message.trim()],['wrap','gift',uiString('선물 포장'),'letter'],
    ['verse','film',uiString('편지 영상'),'letter',!state().message.trim()],['prompts','sparkles',uiString('문구 추천'),'letter'],
    ['prints','printer',uiString('인화소'),'keep'],['inbox','mail',uiString('받은 편지함'),'keep'],['library','library',uiString('내 레코드'),'keep'],['preview','eye',uiString('받는 화면 미리보기'),'keep']
  ];
}
function deskPrefs(){
  let data={};
  try{data=JSON.parse(localStorage.getItem(shelfPrefs))||{}}catch{}
  const all=workingTools();
  const pins=Array.isArray(data.pins)?[...new Set(data.pins)].filter(k=>all.some(t=>k===t[0])).slice(0,4):defaultPins.slice();
  const tone=['auto','apricot','leaf','midnight'].includes(data.tone)?data.tone:'auto';
  return {pins,tone};
}
function initDesk(){
  document.documentElement.dataset.desk=deskPrefs().tone;
}
function openTools(){
  const pref=deskPrefs(),tools=workingTools();
  const groups=[['cover',uiString('커버')],['music',uiString('음악')],['letter',uiString('편지')],['keep',uiString('보관과 확인')]];
  const tones=[['auto',uiString('사진 색감')],['apricot',uiString('살구빛')],['leaf',uiString('숲 그늘')],['midnight',uiString('한밤')]];
  let editing=false,original=pref.pins.slice();
  const html='<div class="pin-head"><strong id="pinHeader"></strong><button class="plain" id="pinEdit" data-action="customize"></button></div>'+
    '<div id="pinned" class="kit-grid"></div><p class="note" role="status" id="pinGuide"></p>'+
    uiString('<div id="toolGroups"></div><div class="pin-head"><strong>작업대 색상</strong><button class="plain" data-action="deskReset">')+icon('restore')+uiString('초기화</button></div>')+
    '<div id="deskColors">'+tones.map(([id,n])=>'<button data-action="deskColor" data-tone-id="'+id+'"><i></i>'+n+'</button>').join('')+'</div>'+
    uiString('<p class="note desk-small">도구와 작업대 설정은 이 브라우저에만 남아요. 완성한 편지에는 표시되지 않아요.</p>');
  function save(){
    try{localStorage.setItem(shelfPrefs,JSON.stringify(pref))}
    catch{$('pinGuide').textContent=uiString('이 브라우저에서 설정을 저장하지 못했어요.')}
  }
  function entry(t,pinned=false){
    const [key,ic,label,tab,unavailable]=t;
    const index=pref.pins.indexOf(key);
    return '<button data-action="kit" class="kit-item" data-tool="'+key+'" data-kind="'+tab+'" '+
      (editing?'aria-pressed="'+(index>=0)+'"':unavailable?'disabled':'')+'>'+
      '<i>'+icon(ic)+'</i><span>'+label+'</span>'+(editing&&(index>=0)?'<b aria-hidden="true">'+(pinned?'−':index+1)+'</b>':'')+'</button>';
  }
  function render(){
    $('pinned').innerHTML=pref.pins.map(k=>entry(tools.find(t=>t[0]===k),true)).join('')+
      Array.from({length:4-pref.pins.length},()=>uiString('<button class="pin-blank" aria-label="바로가기 추가" data-action="addPin">')+icon('plus')+'</button>').join('');
    $('pinEdit').innerHTML=editing?icon('check')+uiString('완료'):icon('pen')+uiString('고정 편집');
    $('pinHeader').textContent=editing?uiString('도구 고정')+'   '+pref.pins.length+' / 4':uiString('자주 쓰는 도구');
    $('pinGuide').textContent=editing?uiString('원하는 순서대로 네 개까지 눌러요. 한 번 더 누르면 빠져요.'):'';
    $('toolGroups').innerHTML=groups.map(([tab,label])=>'<section><h3>'+label+'</h3><div class="kit-grid">'+
      tools.filter(t=>t[3]===tab).map(t=>entry(t)).join('')+'</div></section>').join('');
    for(const b of $$('#deskColors button'))b.setAttribute('aria-pressed',String(b.dataset.toneId===pref.tone));
    modal.classList.toggle('pinning',editing);
  }
  showDialog(uiString('빠른 도구'),html,'tool-kit',(action,b)=>{
    if(action==='kit'){
      const key=b.dataset.tool;
      if(!editing){
        closeDialog();
        const [, , ,section]=tools.find(t=>t[0]===key);
        if(section!=='keep'&&key!=='listen')switchTab(section);
        return actions[key]();
      }
      if(pref.pins.includes(key))pref.pins=pref.pins.filter(k=>k!==key);
      else if(pref.pins.length>=4){$('pinGuide').textContent=uiString('네 개가 모두 찼어요. 고정한 도구를 눌러 자리를 비워 주세요.');return}
      else pref.pins.push(key);
      const scroll=modalBody.scrollTop;
      render();modalBody.scrollTop=scroll;
      $('toolGroups').querySelector('[data-tool="'+key+'"]').focus({preventScroll:true});
      return;
    }
    if(action==='customize'||action==='addPin'){
      if(editing&&action==='customize'){
        editing=false;original=pref.pins.slice();render();save();
      }else{editing=true;render()}
      modalBody.scrollTop=0;
      return;
    }
    if(action==='deskReset'){
      pref.tone='auto';pref.pins=defaultPins.slice();original=pref.pins.slice();editing=false;
    }else if(action==='deskColor')pref.tone=b.dataset.toneId;
    else return;
    document.documentElement.dataset.desk=pref.tone;
    const temp=pref.pins;pref.pins=original;save();pref.pins=temp;render();
  });
  render();
}


// This pure renderer runs unchanged in the editor, movies, and self-contained gifts.
function drawWeather(g,side,setting,seconds){
  if(!setting)return;
  const [mode,density,speed]=setting;
  const t=seconds*[.52,1,1.64][speed];
  const rand=n=>{const v=Math.sin(n*78.233+11.733)*43758.54;return v-Math.floor(v)};
  const mod=(v,d)=>((v%d)+d)%d;
  const tau=Math.PI*2;
  // Fade particles away from the small type and date along the sleeve's edges.
  const quietEdge=y=>.09+.91*Math.min(1,Math.max(0,(Math.min(y,1000-y)-85)/105));
  const count=Math.round([43,40,26,21,65,21][mode-1]*[.55,1,1.6][density]);
  g.save();g.scale(side/1000,side/1000);
  g.beginPath();g.rect(0,0,1000,1000);g.clip();
  function halo(r,rgb){
    const aura=g.createRadialGradient(0,0,0,0,0,r);
    aura.addColorStop(0,'rgba('+rgb+',.7)');aura.addColorStop(.23,'rgba('+rgb+',.24)');aura.addColorStop(1,'rgba('+rgb+',0)');
    g.fillStyle=aura;g.fillRect(-r,-r,r*2,r*2);
  }
  if(mode===1||mode===3||mode===5){
    const wash=g.createLinearGradient(0,0,0,1000);
    wash.addColorStop(0,mode===1?'#15215538':mode===3?'#002b262f':'#19365831');wash.addColorStop(.55,'#12162500');wash.addColorStop(1,mode===3?'#1d251b55':'#1e21311f');
    g.fillStyle=wash;g.fillRect(0,0,1000,1000);
  }
  for(let i=1;i<=count;i++){
    const seed=i*17,a=rand(seed),b=rand(seed+1),d=rand(seed+2),u=rand(seed+3),phase=tau*u;
    let x=a*1000,y=b*1000;
    const flicker=.5+.5*Math.sin(phase+t*(.9+2*d));
    g.save();
    if(mode===1){
      const r=(.9+18*d*d)*(.48+.65*flicker);
      g.translate(x,y);g.rotate(.14*Math.cos(phase+t*.8)+d*.32);
      g.globalAlpha=quietEdge(y)*(.32+.67*flicker);
      halo(3.5*r,'255,225,155');
      g.fillStyle=i%4?'#fff8db':'#d6f8ff';g.beginPath();
      g.moveTo(0,-r*1.55);g.quadraticCurveTo(r*.09,-r*.12,r,0);g.quadraticCurveTo(r*.09,r*.05,0,r*1.55);
      g.quadraticCurveTo(-r*.1,r*.15,-r,0);g.quadraticCurveTo(-r*.08,-r*.12,0,-r*1.55);g.fill();
    }else if(mode===2){
      const r=2+d*d*12;
      y=mod(y+t*(44+68*d),1080)-40;g.translate(mod(x+17*t+24*Math.sin(t*(.6+d)+phase),1080)-40,y);
      g.globalAlpha=quietEdge(y)*(.4+.52*d);g.fillStyle='#fcfeff';
      if(d>.72)halo(r*2.7,'242,249,255');
      g.fillStyle='#f9fdff';g.beginPath();g.arc(0,0,r*.8,0,tau);g.fill();
    }else if(mode===3){
      y=mod(y-17*t+27*Math.sin(.93*t+phase),1080)-40;g.translate(mod(x+32*Math.cos(.6*t+phase),1080)-40,y);
      const r=3+d*5;g.globalAlpha=quietEdge(y)*(.22+.78*flicker);halo(r*7.8,i%4?'255,222,102':'126,255,204');
      g.fillStyle=i%4?'#fff8aa':'#d0ffef';g.beginPath();g.arc(0,0,r*(.62+.28*flicker),0,tau);g.fill();
    }else if(mode===4){
      const k=.45+1.14*d;
      y=mod(y+t*(55+61*d)+14*Math.sin(2*t+phase),1120)-60;g.translate(mod(x+t*51+65*Math.sin(t+phase),1100)-50,y);
      g.rotate(.7*Math.sin(t*1.6+phase)+phase+t*.75);g.scale(k*(.2+.8*Math.abs(Math.sin(t*1.8+phase))),k);
      g.globalAlpha=quietEdge(y)*(.58+.4*d);
      const petal=g.createLinearGradient(0,-17,0,16);
      petal.addColorStop(0,'#ffcad8');petal.addColorStop(.72,'#fff5f3');petal.addColorStop(1,'#ffafc9');
      g.fillStyle=petal;g.beginPath();g.moveTo(0,-11);g.bezierCurveTo(-15,-26,-18,4,0,17);
      g.bezierCurveTo(18,7,14,-25,5,-18);g.lineTo(0,-11);g.fill();
    }else if(mode===5){
      const k=400+560*d;
      y=mod(y+t*k,1130)-70;g.translate(mod(x-t*k*.22,1140)-70,y);
      g.globalAlpha=quietEdge(y)*(.15+d*.55);g.lineCap='round';g.strokeStyle='#dff7ff';g.lineWidth=1+d*2.6;
      g.beginPath();g.moveTo(0,0);g.lineTo(-4-d*8,19+d*39);g.stroke();
    }else{
      const k=.36+1.21*d;
      y=mod(y-t*(35+69*d),1140)-70;g.translate(mod(x+29*Math.sin(phase+t*.8),1110)-55,y);
      g.rotate(.33*Math.sin(phase+t*1.5));g.scale(k,k);g.globalAlpha=quietEdge(y)*(.34+u*.57);
      g.fillStyle=['#ff8d95','#ffe2bd','#fff2ed','#ff655e'][i%4];
      g.beginPath();g.moveTo(0,17);g.bezierCurveTo(-4,12,-26,-1,-14,-13);g.bezierCurveTo(-10,-16,-3,-16,0,-10);
      g.bezierCurveTo(5,-19,19,-17,17,-5);g.bezierCurveTo(15,5,4,13,0,17);g.fill();
    }
    g.restore();
  }
  if(mode===1){
    const flight=mod(t+1.1,5.6)/1.83;
    if(flight<1){
      const x=1120-flight*1240,y=-45+flight*485;
      const tail=g.createLinearGradient(x,y,x+212,y-83);
      tail.addColorStop(0,'#fff9cf');tail.addColorStop(1,'#ffefcd00');
      g.strokeStyle=tail;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x+212,y-83);g.stroke();
      g.translate(x,y);halo(32,'255,241,196');
    }
  }
  g.restore();
}
// The frame loop is dormant while a canvas is offscreen or the device requests less motion.
function weatherLayer(canvas,setting,show=()=>true,run=null){
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let id=0,prev=0,elapsed=0,visible=true,disposed=false;
  const paint=()=>{
    const g=canvas.getContext('2d');
    g.clearRect(0,0,canvas.width,canvas.height);drawWeather(g,canvas.width,setting,elapsed);
  };
  function tick(now){
    if(!prev||now-prev>=1000/25){
      if(show()){
        if(prev)elapsed+=Math.min(.12,(now-prev)*.001);
        paint();
      }
      prev=now;
    }
    id=requestAnimationFrame(tick);
  }
  function start(){
    cancelAnimationFrame(id);prev=0;
    if(!disposed&&visible&&setting&&!document.hidden&&(run??!reduced.matches))id=requestAnimationFrame(tick);
  }
  const watcher=window.IntersectionObserver?new IntersectionObserver(rows=>{visible=rows[0].isIntersecting;start()}):null;
  watcher?.observe(canvas);
  reduced.addEventListener?.('change',start);document.addEventListener('visibilitychange',start);
  paint();start();
  return {
    set(value){setting=value;paint();start()},
    play(value){run=value;start()},
    stop(){
      disposed=true;cancelAnimationFrame(id);watcher?.disconnect();
      reduced.removeEventListener?.('change',start);document.removeEventListener('visibilitychange',start)
    }
  };
}
const effects=translatedCatalog(()=>[uiString('없음'),uiString('별똥별'),uiString('첫눈'),uiString('반딧불'),uiString('꽃비'),uiString('소나기'),uiString('하트')]);
let coverWeather=null;
function weatherCover(s){
  coverWeather?.stop();coverWeather=null;
  const layer=$('weatherCover');
  layer.hidden=!s.weather;
  if(s.weather&&document.documentElement.dataset.view!=='letter'){
    coverWeather=weatherLayer(layer,s.weather,()=>!modal.open&&side==='a');
  }
  $('weatherName').textContent=effects[s.weather?.[0]||0];
  $('openWeather').setAttribute('aria-pressed',String(!!s.weather));
}
function weatherOK(p){
  return Array.isArray(p)&&p.length===3&&[1,2,3,4,5,6].includes(p[0])&&[0,1,2].includes(p[1])&&[0,1,2].includes(p[2]);
}
async function weatherStudio(){
  await rendered();
  const source=state(),selection=source.weather?.slice()||[1,1,1];
  let moving=animates();
  const group=(id,label,names)=>'<div class="weather-row"><strong>'+label+'</strong><div class="seg">'+names.map((n,i)=>'<button data-action="weatherValue" data-factor="'+id+'" data-step="'+i+'">'+n+'</button>').join('')+'</div></div>';
  const html='<div class="weather-paper"><div><canvas id="weatherPhoto" width="810" height="810"></canvas><canvas id="weatherPreview" width="810" height="810"></canvas></div>'+
    '<button id="weatherPause" data-action="weatherPause"></button></div>'+
    '<div class="weather-list">'+effects.map((n,i)=>'<button data-action="weatherChoice" data-weather="'+i+'"><canvas width="140" height="140" aria-hidden="true"></canvas>'+n+'</button>').join('')+'</div>'+
    group(1,uiString('양'),[uiString('은은하게'),uiString('보통'),uiString('가득')])+group(2,uiString('속도'),[uiString('느리게'),uiString('보통'),uiString('빠르게')])+
    '<div class="weather-end"><button class="light" data-action="cancel">'+icon('x')+uiString('취소</button><button data-action="weatherApply" class="primary">')+icon('check')+uiString('효과 적용</button></div>');
  let layer;
  showDialog(uiString('움직이는 커버'),html,'weather-view',(action,b)=>{
    if(action==='cancel'){closeDialog();return}
    if(action==='weatherApply'){
      change({weather:selection[0]?selection.slice():null});closeDialog();showSide('a');
      if(narrowScreen.matches)moveSheet(false);return
    }
    if(action==='weatherPause'){moving=!moving;layer.play(moving)}
    if(action==='weatherChoice')selection[0]=Number(b.dataset.weather);
    if(action==='weatherValue')selection[Number(b.dataset.factor)]=Number(b.dataset.step);
    draw();
  },()=>layer?.stop());
  layer=weatherLayer($('weatherPreview'),selection,()=>true,moving);
  $('weatherPhoto').getContext('2d').drawImage($('cover'),0,0,810,810);
  for(const b of $$('[data-weather]')){
    const g=b.firstChild.getContext('2d'),n=Number(b.dataset.weather);
    g.drawImage(cachedCrop,0,0,140,140);
    if(n){
      g.fillStyle='#11132e66';g.fillRect(0,0,140,140);g.scale(2,2);g.translate(-28,-12);
      drawWeather(g,140,[n,2,1],.65);
    }
  }
  function draw(){
    for(const b of $$('[data-weather]'))b.setAttribute('aria-pressed',String(Number(b.dataset.weather)===selection[0]));
    for(const b of $$('[data-factor]')){b.disabled=!selection[0];b.setAttribute('aria-pressed',String(+b.dataset.step===selection[+b.dataset.factor]))}
    const toggle=$('weatherPause');toggle.disabled=!selection[0];
    toggle.innerHTML=icon(moving?'pause':'play');
    toggle.setAttribute('aria-label',moving?uiString('일시 정지'):uiString('재생'));
    layer.set(selection[0]?selection:null);
  }
  draw();
}


// Each frame stores the selected source, its caption and a percentage offset. Blank captions stay blank.
function validFilm(r,files){
  if(!r||![0,1,2].includes(r.style)||!Array.isArray(r.frames)||r.frames.length<2||r.frames.length>6)return false;
  return r.frames.every(row=>{
    if(!Array.isArray(row)||row.length!==4)return false;
    const [src,text,x,y]=row;
    return typeof text==='string'&&text.length<=38&&[x,y].every(v=>Number.isInteger(v)&&v>=0&&v<=100)&&
      (themes.some(t=>t.photo===src)||(files&&typeof src==='string'&&src.length<2350000&&/^data:image\/jpeg;base64,\/9j\/[a-zA-Z0-9+/]+={0,2}$/.test(src)));
  });
}
function copyFilm(r){return {style:r.style,frames:r.frames.map(row=>row.slice())}}
function filmPoints(r,s){
  const n=r.frames.length;
  if(s.song==='mix'&&s.tape.parts.length===n){
    return r.frames.map((_,i)=>(tapeMark(s.tape,i)+(i?s.tape.fade/2:0))/tapeDuration(s.tape));
  }
  return r.frames.map((_,i)=>i/n);
}
function filmCard(c,r,i,img,s){
  const [src,caption,x,y]=r.frames[i],n=r.frames.length;
  const g=c.getContext('2d'),v=r.style,art=v===0,wide=v===2;
  const ink=art?'#fff6e2':wide?'#fff':'#322e26';
  const color=art?'#ff975f':wide?'#fef1ad':'#cd4d2c';
  g.save();g.scale(c.width/1080,c.height/1350);
  g.imageSmoothingQuality='high';
  g.fillStyle=art?'#211f21':'#fff9ec';g.fillRect(0,0,1080,1350);
  const pad=art?71:wide?0:47,top=wide?0:art?93:47,w=1080-pad*2,h=wide?1350:w;
  const scale=Math.max(w/img.width,h/img.height),sw=w/scale,sh=h/scale;
  g.drawImage(img,(img.width-sw)*x*.01,(img.height-sh)*y*.01,sw,sh,pad,top,w,h);
  if(art){
    for(let p=0;p<20;p++){
      g.fillStyle=p%5?'#fbefe1':'#fdaf73';
      for(const k of [21,1034]){
        g.beginPath();
        if(g.roundRect)g.roundRect(k,104+p*46.6,25,30,6);else g.rect(k,104+p*46.6,25,30);
        g.fill();
      }
    }
  }
  if(wide){
    const tint=g.createLinearGradient(0,0,0,1350);
    tint.addColorStop(0,'#13121f85');tint.addColorStop(.29,'#0f101b00');tint.addColorStop(.55,'#13092108');tint.addColorStop(.86,'#100b17b0');tint.addColorStop(1,'#100b17da');
    g.fillStyle=tint;g.fillRect(0,0,1080,1350);
  }
  if(!wide){
    g.save();g.globalAlpha=.07;g.fillStyle=g.createPattern(grain(),'repeat');g.fillRect(0,0,1080,1350);g.restore();
  }
  g.fillStyle=color;g.textAlign='left';g.textBaseline='middle';
  g.font='700 27px Grotesk,sans-serif';
  const pos=art?49:wide?73:1276;
  g.fillText('RL    /    FRAME   '+two(i+1)+'   —   '+two(n),art?70:55,pos);
  g.textAlign='right';g.fillStyle=ink;
  g.fillText(s.showDate?dateText(s.date):'RECORD LETTER',art?1010:1025,pos);
  const text=caption.trim()||s.title.trim()||'Record Letter';
  const font=printFamily(v===1?'Pen,SerifKR,serif':wide?'SerifKR,serif':'Pretendard,sans-serif');
  let lines=[],size=v===1?85:65;
  for(;size>=24;size-=2){
    g.font=(art?'640 ':'400 ')+size+'px '+font;
    lines=wrap(g,text,914);
    if(lines.length<=2&&lines.length*size*(v===1?1.13:1.4)<=182)break;
  }
  const step=size*(v===1?1.13:1.35),middle=[1152,1148,1110][v];
  g.textAlign=wide?'left':'center';
  lines.forEach((line,j)=>g.fillText(line,wide?66:540,middle+(j-(lines.length-1)*.5)*step,927));
  if(v!==1){
    g.fillStyle=color;g.textAlign='left';g.fillRect(68,1266,61,3);
    g.font='italic 800 36px Brand,Georgia,serif';g.fillText('Record Letter',156,1268);
    g.textAlign='right';g.font='640 25px Grotesk,sans-serif';g.fillText('MUSIC   /   PHOTO',1010,1268);
  }
  g.restore();
  return [w,h,sw,sh];
}
async function filmCards(r,s){
  const frames=[];
  await ensurePrintFonts({...s,reel:r});
  for(let i=0;i<r.frames.length;i++){
    const img=await loadCell(r.frames[i][0]);
    frames.push(filmCardCanvas(r,i,img,s));
  }
  return frames;
}
function filmCardCanvas(r,i,img,s){
  const c=canvasOf(1080,1350);filmCard(c,r,i,img,s);return c;
}
function filmDialog(r,s,cards){
  const points=filmPoints(r,s);
  return uiString('<dialog class="film-dialog" id="filmPage" aria-label="필름 편지">')+
    '<div class="film-top"><strong>Record Letter</strong><output id="filmNumber"></output>'+
    uiString('<button id="filmClose" aria-label="닫기">')+icon('x')+'</button></div>'+
    '<div class="film-bars">'+r.frames.map((row,i)=>'<button data-film-mark="'+points[i]+'" aria-label="'+esc(row[1]||s.title)+' '+(i+1)+'"><i></i></button>').join('')+'</div>'+
    '<div class="film-image" id="filmImage">'+cards.map((c,i)=>'<img draggable="false" src="'+c.toDataURL('image/jpeg',.94)+'" alt="'+esc(r.frames[i][1]||s.title)+'" aria-hidden="true">').join('')+'</div>'+
    '<div class="film-time"><time id="filmNow">0:00</time><input id="filmSeek" type="range" min="0" max="'+currentSong(s).duration+uiString('" value="0" step=".05" aria-label="재생 위치"><time>')+clock(Math.round(currentSong(s).duration))+'</time></div>'+
    uiString('<div class="film-keys"><button id="filmPrev" aria-label="이전 사진">')+icon('prev')+uiString('</button><button id="filmPlay"><span aria-label="재생">')+icon('play')+uiString('</span><span aria-label="일시 정지">')+icon('pause')+uiString('</span></button><button id="filmNext" aria-label="다음 사진">')+icon('next')+'</button></div>'+
    uiString('<p class="film-hint" data-quiet="소리 없이 사진을 넘겨 볼 수 있어요.">옆으로 넘기거나 길게 눌러 잠시 멈춰요.</p></dialog>');
}
// Standalone runtime. Only fixed code is included in a downloadable card.
function attachFilm(box,audio,opener){
  const by=id=>box.querySelector('#'+id);
  const shots=Array.from(by('filmImage').children);
  const marks=Array.from(box.querySelectorAll('[data-film-mark]'));
  const points=marks.map(b=>Number(b.dataset.filmMark));
  const seek=by('filmSeek'),play=by('filmPlay'),photo=by('filmImage');
  let current=-1,pending=0,hold=null,timer=0;
  let still=null;
  const time=()=>still??(audio.currentTime||0);
  function quiet(){
    if(still===null)still=audio.currentTime||0;
    const hint=box.querySelector('.film-hint');
    hint.textContent=hint.dataset.quiet;play.disabled=true;
    update();
  }
  function move(seconds){
    if(still===null){try{audio.currentTime=seconds}catch{quiet()}}
    if(still!==null)still=seconds;
    paint();
  }
  const duration=()=>Number.isFinite(audio.duration)&&audio.duration?audio.duration:Number(seek.max);
  function paint(){
    if(!box.open)return;
    const now=time(),ratio=now/duration();
    let k=0;while(k+1<points.length&&points[k+1]<=ratio+.00005)k++;
    if(current!==k){
      current=k;
      shots.forEach((im,i)=>im.setAttribute('aria-hidden',String(i!==k)));
      marks.forEach((b,i)=>b.setAttribute('aria-current',String(i===k)));
      by('filmNumber').textContent=String(k+1).padStart(2,'0')+' / '+String(shots.length).padStart(2,'0');
    }
    play.setAttribute('aria-label',play.children[audio.paused?0:1].getAttribute('aria-label'));
    play.dataset.run=String(!audio.paused);
    const fraction=(ratio-points[k])/((points[k+1]||1)-points[k]);
    marks.forEach((b,i)=>b.firstChild.style.transform='scaleX('+(i<k?1:i>k?0:Math.min(1,Math.max(0,fraction)))+')');
    by('filmNow').textContent=Math.floor(now/60)+':'+String(Math.floor(now%60)).padStart(2,'0');
    seek.value=now;
  }
  function update(){if(!pending&&box.open)pending=requestAnimationFrame(()=>{pending=0;paint()})}
  function start(){
    if(still!==null)return;
    audio.play().catch(e=>{if(e.name==='NotSupportedError')quiet();else update()});
  }
  function jump(i){
    const next=(i+shots.length)%shots.length;
    move(duration()*points[next]+(next ? .001 : 0));
  }
  function toggle(){if(audio.paused){if(audio.ended)jump(0);start()}else audio.pause()}
  const events=['timeupdate','play','pause','seeked','loadedmetadata','ended'];
  function show(){
    if(!box.open)box.showModal();
    events.forEach(key=>audio.addEventListener(key,update));
    audio.addEventListener('error',quiet);
    if(audio.error)quiet();
    if(audio.ended)jump(0);
    paint();start();
  }
  if(opener)opener.onclick=show;
  box.addEventListener('close',()=>{
    events.forEach(key=>audio.removeEventListener(key,update));
    audio.removeEventListener('error',quiet);
    clearTimeout(timer);hold=null;cancelAnimationFrame(pending);pending=0;
  });
  play.onclick=toggle;by('filmClose').onclick=()=>box.close();
  by('filmPrev').onclick=()=>jump(current-1);by('filmNext').onclick=()=>jump(current+1);
  marks.forEach((b,i)=>b.onclick=()=>jump(i));
  seek.oninput=()=>move(Number(seek.value));
  box.onkeydown=e=>{
    if(e.target===seek)return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();e.stopPropagation();jump(current+(e.key==='ArrowRight'?1:-1));
    }
    if(e.key===' '&&!e.target.closest('button')){e.preventDefault();e.stopPropagation();toggle()}
  };
  photo.onpointerdown=e=>{
    if(!e.isPrimary||e.button)return;
    hold={id:e.pointerId,x:e.clientX,y:e.clientY};photo.setPointerCapture(e.pointerId);
    timer=setTimeout(()=>{if(hold&&!audio.paused){hold.resume=true;audio.pause()}},290);
  };
  photo.onpointermove=e=>{if(hold&&e.pointerId===hold.id&&Math.abs(hold.x-e.clientX)>9)clearTimeout(timer)};
  photo.onpointerup=photo.onpointercancel=photo.onlostpointercapture=e=>{
    if(!hold||hold.id!==e.pointerId)return;
    const d=hold.x-e.clientX,dy=hold.y-e.clientY,resume=hold.resume;
    clearTimeout(timer);hold=null;
    if(e.type==='pointerup'&&Math.abs(d)>30&&Math.abs(d)>Math.abs(dy))jump(current+(d>0?1:-1));
    if(resume&&box.open&&!document.hidden)start();
  };
  if(!opener)show();
}
async function reelGift(s){
  if(!s.reel)return {ROLL:'',ROLLSTYLE:'',ROLLKEY:'',ROLLCODE:''};
  const cards=await filmCards(s.reel,s);
  return {
    ROLL:filmDialog(s.reel,s,cards),ROLLSTYLE:filmStyle,
    ROLLKEY:'<button id="filmShow">'+icon('film')+uiString('필름 편지 보기<span>')+two(cards.length)+'</span></button>',
    ROLLCODE:attachFilm.toString()+'\nattachFilm(get("filmPage"),audio,get("filmShow"));'
  };
}
function reelEntry(s){
  $('openFilm').setAttribute('aria-pressed',String(!!s.reel));
  $('filmSize').textContent=s.reel?two(s.reel.frames.length):'';
}


async function filmStudio(){
  await rendered();player.pause();
  const s=state(),main=themes.find(t=>t.photo===s.photo)?.photo||themes[0].photo;
  const defaults=[main,...['blossom','headlights','grove'].filter(k=>main!==k)].slice(0,3);
  const r=s.reel?copyFilm(s.reel):{style:0,frames:defaults.map(k=>[k,'',50,50])};
  const html='<div class="film-board"><canvas id="filmCard" width="864" height="1080"></canvas>'+
    uiString('<button data-action="filmSave" aria-label="사진 한 장 저장" title="사진 한 장 저장">')+icon('download')+'</button>'+
    uiString('<button data-action="filmTry" aria-label="필름 편지 보기" title="필름 편지 보기">')+icon('play')+'</button></div>'+
    '<div class="film-edit"><div class="strip-scroll" id="stripFrames"></div>'+
    uiString('<div class="frame-commands"><b id="frameCount"></b><button data-action="reelLeft" aria-label="앞으로 이동">')+icon('arrowLeft')+'</button>'+
    uiString('<button data-action="reelRight" aria-label="뒤로 이동">')+icon('arrowLeft')+'</button>'+
    uiString('<button data-action="reelRemove" aria-label="사진 빼기">')+icon('delete')+'</button></div>'+
    uiString('<div class="frame-select"><button id="filmFiles" aria-label="내 사진">')+icon('imagePlus')+'</button>'+
    themes.map(t=>'<button data-image-id="'+t.photo+'" data-action="reelPhoto" aria-label="'+esc(t.name)+'"><img alt="" draggable="false"></button>').join('')+'</div>'+
    '<input type="file" accept="image/*" id="filmFile" multiple hidden>'+
    uiString('<label class="frame-text"><span>이 사진의 한마디<small id="filmCounter"></small></span><input id="filmWords" type="text" autocomplete="off" maxlength="38" placeholder="비워 두면 앨범 제목이 나와요."></label>')+
    '<div class="seg">'+[uiString('필름'),uiString('인화지'),uiString('전면')].map((name,i)=>'<button data-action="reelStyle" data-frame-style="'+i+'">'+name+'</button>').join('')+'</div>'+
    '<p class="note frame-tip" id="filmTip"></p></div>'+
    '<div class="film-end">'+(s.reel?uiString('<button data-action="dropReel" class="light">필름 빼기</button>'):uiString('<button data-action="cancel" class="light">취소</button>'))+
    '<button data-action="applyReel" class="primary" id="filmApply" disabled>'+icon('check')+uiString('필름 담기</button></div>');
  let chosen=0,closed=false,busy=false,drag=null,images=[],box=null,temp=null,metrics;
  const count=()=>r.frames.length;
  const shutdown=()=>{
    temp?.pause();if(temp){temp.removeAttribute('src');temp.load()}
    box?.remove();box=null;temp=null;
  };
  function idle(){if(document.hidden)temp?.pause()}
  function release(){closed=true;shutdown();document.removeEventListener('visibilitychange',idle)}
  showDialog(uiString('필름 편지'),html,'film-lab',handle,release);
  document.addEventListener('visibilitychange',idle);
  const sheet=$('stripFrames'),words=$('filmWords'),canvas=$('filmCard'),file=$('filmFile');
  const buttons=$$('[data-image-id]',modalBody);
  for(const b of buttons)b.firstChild.src=(media.thumbs||media.photos)[b.dataset.imageId];
  function paint(){
    metrics=filmCard(canvas,r,chosen,images[chosen],s);
    $('filmCounter').textContent=words.value.length+' / 38';
  }
  function redraw(){
    const n=count(),row=r.frames[chosen];
    const before=sheet.scrollLeft;
    sheet.innerHTML=r.frames.map((entry,i)=>'<button data-action="reelFrame" data-frame="'+i+'" aria-pressed="'+(i===chosen)+'" aria-label="'+(i+1)+' / '+n+'"><img alt=""><b>'+two(i+1)+'</b></button>').join('')+
      (n>=6?'':uiString('<button id="newFrame" data-action="reelPlus" aria-label="사진 추가">')+icon('plus')+'</button>');
    $$('[data-frame]',sheet).forEach((b,i)=>b.firstChild.src=images[i].src);
    sheet.scrollLeft=before;
    const active=sheet.children[chosen],bounds=active.getBoundingClientRect(),area=sheet.getBoundingClientRect();
    if(bounds.right>area.right-5)sheet.scrollLeft+=bounds.right-area.right+6;
    if(bounds.left<area.left+5)sheet.scrollLeft-=area.left-bounds.left+6;
    $('frameCount').textContent=two(chosen+1)+' / '+two(n);
    for(const b of buttons)b.setAttribute('aria-pressed',String(row[0]===b.dataset.imageId));
    for(const b of $$('[data-frame-style]'))b.setAttribute('aria-pressed',String(r.style===Number(b.dataset.frameStyle)));
    modalBody.querySelector('[data-action=reelLeft]').disabled=chosen===0;
    modalBody.querySelector('[data-action=reelRight]').disabled=chosen===n-1;
    modalBody.querySelector('[data-action=reelRemove]').disabled=n===2;
    words.value=row[1];
    $('filmTip').textContent=(!validFilm(r,false)?uiString('내 사진은 음악 엽서 파일로 보낼 수 있어요.'):
      s.song==='mix'&&s.tape.parts.length===n?uiString('곡이 바뀔 때 사진도 바뀌어요.'):uiString('사진을 두 장부터 여섯 장까지 고르세요.'))+' '+uiString('큰 사진을 끌어 구도를 맞춰요.');
    paint();
  }
  async function prepare(fn){
    if(busy||closed)return;
    busy=true;$('filmApply').disabled=true;
    modalBody.inert=true;modalBody.setAttribute('aria-busy','true');
    modalBody.querySelector('.error')?.remove();
    try{await fn()}
    catch(e){if(!closed)onError(e.userMessage?e:fail(uiString('사진을 불러오지 못했어요. 다른 사진으로 다시 시도해 주세요.')))}
    finally{
      if(!closed){
        busy=false;modalBody.inert=false;modalBody.removeAttribute('aria-busy');
        $('filmApply').disabled=images.length!==count();
      }
    }
  }
  async function handle(action,b){
    if(closed||busy||box)return;
    if(action==='cancel'){closeDialog();return}
    if(action==='dropReel'||action==='applyReel'){
      change({reel:action==='dropReel'?null:copyFilm(r)});closeDialog();
      return;
    }
    if(action==='filmSave'){
      const card=filmCardCanvas(r,chosen,images[chosen],s);
      const blob=await blobCanvas(card);
      if(!closed)download(blob,filename(s.title)+' - '+two(chosen+1)+'.png');
      return;
    }
    if(action==='filmTry'){
      await prepare(async()=>{
        await ensurePrintFonts({...s,reel:r});
        if(closed)return;
        const cards=images.map((img,i)=>filmCardCanvas(r,i,img,s));
        const holder=document.createElement('div');
        holder.innerHTML=filmDialog(r,s,cards);
        box=holder.firstElementChild;
        document.body.appendChild(box);
        temp=new Audio(currentSong(s).url);temp.muted=player.muted;temp.volume=player.volume;
        box.addEventListener('close',shutdown,{once:true});
        attachFilm(box,temp,null);
      });
      return;
    }
    if(action==='reelPlus'||action==='reelPhoto'){
      const adding=action==='reelPlus';
      if(adding&&count()===6)return;
      const key=adding?(themes.find(t=>!r.frames.some(row=>row[0]===t.photo))||themes[0]).photo:b.dataset.imageId;
      return prepare(async()=>{
        const img=await loadCell(key);
        if(closed)return;
        if(adding){chosen=count();r.frames.push([key,'',50,50]);images.push(img)}
        else{r.frames[chosen]=[key,words.value,50,50];images[chosen]=img}
        redraw();
      });
    }
    if(action==='reelFrame')chosen=Number(b.dataset.frame);
    if(action==='reelRemove'&&count()>2){r.frames.splice(chosen,1);images.splice(chosen,1);chosen=Math.min(chosen,count()-1)}
    if(action==='reelStyle')r.style=Number(b.dataset.frameStyle);
    if(action==='reelLeft'||action==='reelRight'){
      const j=chosen+(action==='reelLeft'?-1:1);
      if(j<0||j>=count())return;
      for(const a of [r.frames,images])[a[chosen],a[j]]=[a[j],a[chosen]];
      chosen=j;
    }
    redraw();
    if(action==='reelFrame')sheet.children[chosen].focus({preventScroll:true});
  }
  words.oninput=()=>{
    r.frames[chosen][1]=words.value;
    paint();
    ensurePrintFonts({...s,reel:r})?.then(()=>{if(!closed)paint()});
  };
  canvas.onpointerdown=e=>{
    if(!e.isPrimary||e.button||busy||!metrics)return;
    const [,,x,y]=r.frames[chosen];drag=[e.clientX,e.clientY,x,y];canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove=e=>{
    if(!drag||!e.isPrimary)return;
    const [a,b,x,y]=drag,[w,h,sw,sh]=metrics,img=images[chosen],rect=canvas.getBoundingClientRect();
    const dx=w*(img.width/sw-1)*rect.width/1080,dy=h*(img.height/sh-1)*rect.height/1350;
    r.frames[chosen][2]=dx>=1?Math.round(clamp(x-100*(e.clientX-a)/dx,0,100)):50;
    r.frames[chosen][3]=dy>=1?Math.round(clamp(y-100*(e.clientY-b)/dy,0,100)):50;
    paint();
  };
  canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=()=>{drag=null};
  $('filmFiles').onclick=()=>file.click();
  file.onchange=()=>{
    const batch=Array.from(file.files);file.value='';
    if(!batch.length)return;
    prepare(async()=>{
      if(batch.length>6)throw fail(uiString('사진은 여섯 장까지 고를 수 있어요.'));
      const loaded=[];
      for(const raw of batch){
        if(closed)return;
        const key=await normalizedPhoto(raw,1200);
        if(key.length>=2350000)throw fail(uiString('사진 용량이 커요. 크기를 줄여 주세요.'));
        loaded.push([key,await loadCell(key)]);
      }
      if(closed)return;
      if(loaded.length>1){
        r.frames=loaded.map(([src])=>[src,'',50,50]);images=loaded.map(([,img])=>img);chosen=0;
      }else{r.frames[chosen]=[loaded[0][0],words.value,50,50];images[chosen]=loaded[0][1]}
      redraw();
    });
  };
  await prepare(async()=>{
    images=await Promise.all(r.frames.map(row=>loadCell(row[0])));
    if(!closed)redraw();
  });
}


// Effects are always rendered from the selected source, never from a previous treatment.
function toneList(){
  return [
    [uiString('포근한 LP'),uiString('고음을 부드럽게 낮추고 중저음을 살려요.'),'#fb9454'],
    [uiString('AM 라디오'),uiString('작은 라디오처럼 목소리가 가운데 모여요.'),'#e57975'],
    [uiString('또렷한 말'),uiString('낮은 울림을 줄여 말소리를 선명하게 해요.'),'#86c6c4'],
    [uiString('작은 극장'),uiString('짧은 잔향이 좌우로 퍼져요.'),'#c5a4ed'],
    [uiString('테이프 에코'),uiString('메아리가 점점 멀어져요.'),'#7eb8ef'],
    [uiString('깊은 저음'),uiString('베이스와 킥에 무게를 더해요.'),'#accc72']
  ];
}
function toneRecipe(t){return t?[t.kind,t.amount]:null}
function validTone(v){
  return Array.isArray(v)&&v.length===2&&v.every(Number.isInteger)&&v[0]>=1&&v[0]<=6&&v[1]>=1&&v[1]<=100;
}
function toneEntry(){
  const t=state().tone;
  $('openTone').hidden=!(window.OfflineAudioContext||window.webkitOfflineAudioContext);
  $('openTone').setAttribute('aria-pressed',String(!!t));
  $('toneInfo').textContent=t?toneList()[t.kind-1][0]+' · '+t.amount+'%':uiString('원본');
}
async function toneSource(song){
  if(song.duration>90.05)throw fail(uiString('90초 안으로 구간을 잘라 주세요.'));
  const b=await readTrack(song);
  if(!(b.duration>0&&b.duration<90.1))throw fail(uiString('90초 안으로 구간을 잘라 주세요.'));
  return b;
}
async function renderWet(dry,kind){
  const Off=window.OfflineAudioContext||window.webkitOfflineAudioContext;
  const ctx=new Off(2,dry.length,dry.sampleRate);
  const input=ctx.createBufferSource();
  input.buffer=dry;
  function eq(previous,type,freq,gain=0,q=.71){
    const node=ctx.createBiquadFilter();
    node.type=type;node.frequency.value=freq;node.gain.value=gain;node.Q.value=q;
    previous.connect(node);return node;
  }
  function send(node,value,dest=ctx.destination){
    const g=ctx.createGain();
    g.gain.value=value;node.connect(g);g.connect(dest);
  }
  function reflect(node,ms,strength,pan){
    const delay=ctx.createDelay(1.5);delay.delayTime.value=ms/1000;
    node.connect(delay);
    if(!ctx.createStereoPanner){send(delay,strength);return}
    const spread=ctx.createStereoPanner();spread.pan.value=pan;
    delay.connect(spread);send(spread,strength);
  }
  let line=eq(input,'highpass',28);
  if(kind===1){
    line=eq(line,'lowshelf',210,4);
    line=eq(line,'peaking',820,1.6);
    line=eq(line,'highshelf',3300,-7);
    line=eq(line,'lowpass',10800);
  }else if(kind===2){
    const mono=ctx.createGain();mono.channelCount=1;mono.channelCountMode='explicit';
    line.connect(mono);
    line=eq(eq(mono,'highpass',390),'highpass',370);
    line=eq(line,'peaking',1550,4,1.25);
    line=eq(eq(line,'lowpass',3080),'lowpass',3350);
  }else if(kind===3){
    line=eq(line,'highpass',120);
    line=eq(line,'peaking',360,-3.6,.85);
    line=eq(line,'peaking',3050,4.8,1);
    line=eq(line,'highshelf',7600,1.4);
  }else if(kind===4||kind===5){
    const dim=eq(eq(line,'highpass',180),'lowpass',kind===4?6000:4100);
    if(kind===4){
      for(let i=0;i<27;i++)reflect(dim,17+i*7.3+i*i*.46,.19*Math.exp(-i*.11),i%2?.68:-.68);
    }else{
      for(let i=0;i<4;i++)reflect(dim,235*(i+1),.54*Math.pow(.54,i),i%2?.54:-.54);
    }
  }else{
    line=eq(line,'lowshelf',150,7.5);
    line=eq(line,'peaking',84,2.1);
    line=eq(line,'peaking',310,-2);
  }
  line.connect(ctx.destination);
  input.start();
  const wet=await ctx.startRendering();
  // Match energy, cap boosts, and use the same gain for both stereo channels.
  let a=0,b=0,peak=0;
  for(let ch=0;ch<2;ch++){
    const ref=dry.getChannelData(Math.min(dry.numberOfChannels-1,ch)),v=wet.getChannelData(ch);
    for(let i=0;i<v.length;i++){
      a+=ref[i]*ref[i];b+=v[i]*v[i];peak=Math.max(peak,Math.abs(v[i]));
    }
  }
  const gain=Math.min(1.75,Math.sqrt(a/Math.max(b,1e-12)),.86/Math.max(.0001,peak));
  const tail=Math.min(Math.floor(wet.length*.1),Math.round(wet.sampleRate*.016));
  for(let ch=0;ch<2;ch++){
    const v=wet.getChannelData(ch);
    for(let i=0;i<v.length;i++)v[i]*=gain;
    for(let i=0;i<tail;i++)v[v.length-1-i]*=smooth(i/tail);
  }
  return wet;
}
function toneMix(dry,wet,amount){
  const result=new AudioBuffer({numberOfChannels:2,length:dry.length,sampleRate:dry.sampleRate});
  const mix=amount/100;
  let peak=.84;
  for(let ch=0;ch<2;ch++){
    const a=dry.getChannelData(Math.min(ch,dry.numberOfChannels-1)),b=wet.getChannelData(ch),out=result.getChannelData(ch);
    for(let i=0;i<out.length;i++){
      out[i]=(1-mix)*a[i]+mix*b[i];
      peak=Math.max(peak,Math.abs(out[i]));
    }
  }
  if(peak>.84)for(let ch=0;ch<2;ch++){
    const row=result.getChannelData(ch);
    for(let i=0;i<row.length;i++)row[i]*=.84/peak;
  }
  return result;
}
async function bakeTone(song,kind,amount,dry=null,wet=null){
  dry=dry||await toneSource(song);
  wet=wet||await renderWet(dry,kind);
  const out=toneMix(dry,wet,amount);
  const url=await readData(wavFromMic(out));
  return {kind,amount,audio:{name:song.name,genre:song.genre,duration:out.duration,peaks:samplePeaks(out),url}};
}
// A pair of mechanical meters in logical canvas units. Draw only while previewing.
function toneMeter(canvas,left,right){
  const g=canvas.getContext('2d');
  g.save();g.scale(canvas.width/700,canvas.height/216);
  for(let ch=0;ch<2;ch++){
    g.save();g.translate(175+ch*350,245);
    g.beginPath();if(g.roundRect)g.roundRect(-168,-239,336,202,18);else g.rect(-168,-239,336,202);g.clip();
    const panel=g.createLinearGradient(0,-239,0,-37);
    for(const [t,c] of [[0,'#d49754'],[.12,'#ffdc94'],[.63,'#f6d398'],[1,'#dba359']])panel.addColorStop(t,c);
    g.fillStyle=panel;g.fillRect(-170,-240,340,205);
    g.textAlign='center';g.fillStyle='#59422c';g.font='bold 21px system-ui';
    g.fillText(ch?'R':'L',0,-88);
    g.font='bold 17px system-ui';g.fillText('VU',0,-60);
    for(let i=0;i<=36;i++){
      g.save();g.rotate((i/36-.5)*1.46);
      g.fillStyle=i>25?'#b82d1b':'#372d26';
      g.fillRect(-1,-189,i>25?3.5:2,i%6===0?22:11);
      if(i%6===0)g.fillText(['−30','20','10','5','0','1','3'][i/6],0,-193);
      g.restore();
    }
    g.save();g.rotate(-.73+clamp(ch?right:left,0,1)*1.46);
    g.shadowBlur=4;g.shadowColor='#392b1b9c';g.shadowOffsetX=2;g.shadowOffsetY=4;
    g.fillStyle='#332c28';g.fillRect(-2,-204,4,210);g.restore();
    g.restore();
  }
  g.restore();
}


async function toneStudio(){
  const s=state(),song=rawSong(s),presets=toneList();
  player.pause();
  if(song.duration>90.05){
    showDialog(uiString('사운드 스튜디오'),uiString('<p class="copy">90초 안으로 구간을 잘라 주세요.</p><div class="button-row"><button class="primary" data-action="toneTrim">')+icon('scissors')+uiString('구간 편집</button></div>'),'compact',()=>{
      closeDialog();trimSong();
    });
    return;
  }
  let kind=s.tone?.kind||1,amount=s.tone?.amount||75,dry,wet,context,voices=[],gains=[],mixOut,closed=false;
  let at=player.currentTime||0,start=0,anim=0,waiting=false,listenDry=false,muted=player.muted;
  const body='<section class="stereo"><header><strong>'+esc(song.name)+'</strong><i>RL · 06</i></header>'+
    '<canvas width="700" height="216" id="toneMeter" aria-hidden="true"></canvas>'+
    uiString('<div class="tone-clock"><time id="tonePos"></time><input id="toneSeek" type="range" min="0" step=".01" aria-label="재생 위치"><time>')+clock(song.duration)+'</time></div>'+
    uiString('<div class="tone-buttons"><button data-action="tonePlay" id="tonePlay" aria-label="재생"></button>')+
    '<button data-action="toneCompare" id="toneCompare" aria-pressed="false"></button>'+
    '<button data-action="toneMute" id="toneMute"></button>'+
    uiString('<button data-action="toneWav" title="WAV 저장" aria-label="WAV 저장" id="toneWav">')+icon('download')+'</button></div></section>'+
    '<div class="tone-pads">'+presets.map(([title,,tint],i)=>'<button data-action="tonePreset" style="--tone-color:'+tint+'" data-effect="'+(i+1)+'"><span>0'+(i+1)+'</span>'+title+'</button>').join('')+'</div>'+
    '<p id="toneHint" class="note" role="status"></p>'+
    uiString('<label class="tone-slide"><b>효과 강도</b><output id="toneAmountText"></output><input type="range" id="toneAmount" min="1" max="100" step="1" value="')+amount+'"></label>'+
    uiString('<p class="note">곡이나 구간을 바꾸면 효과가 꺼져요.</p>')+
    '<div class="tone-end"><button data-action="toneReset" class="light">'+(s.tone?uiString('효과 빼기'):uiString('취소'))+'</button>'+
    '<button data-action="toneApply" class="primary" id="toneApply" disabled>'+icon('check')+uiString('효과 적용</button></div>');
  showDialog(uiString('사운드 스튜디오'),body,'tone-room',act,release);
  const meter=$('toneMeter'),seek=$('toneSeek'),play=$('tonePlay'),compare=$('toneCompare'),silent=$('toneMute'),slider=$('toneAmount');
  const hint=$('toneHint'),pads=$$('.tone-pads button',modalBody),apply=$('toneApply');
  const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  function level(){return muted?0:(player.volume||.75)}
  function elapsed(){return voices.length?Math.min(dry.duration,context.currentTime-start):at}
  function syncUI(){
    const active=voices.length>0;
    play.setAttribute('aria-label',active?uiString('일시 정지'):uiString('재생'));play.innerHTML=icon(active?'pause':'play');
    silent.setAttribute('aria-label',muted?uiString('소리 켜기'):uiString('음소거'));silent.innerHTML=icon(muted?'muted':'volume');
    compare.setAttribute('aria-pressed',String(listenDry));
    compare.innerHTML='<span>A</span> '+(listenDry?uiString('원본 듣는 중'):uiString('원본 듣기'));
    for(const pad of pads)pad.setAttribute('aria-pressed',String(+pad.dataset.effect===kind));
    $('toneAmountText').textContent=amount+'%';
    $('tonePos').textContent=clock(elapsed());
    seek.max=dry?.duration||song.duration;seek.value=elapsed();
    modal.style.setProperty('--tint',presets[kind-1][2]);
    modalBody.setAttribute('aria-busy',String(waiting));
    for(const b of [play,seek,compare,slider,apply,$('toneWav')])b.disabled=waiting||!wet;
    for(const b of pads)b.disabled=waiting;
    hint.textContent=waiting?uiString('소리를 다듬고 있어요…'):presets[kind-1][1];
  }
  function mixRatio(){return listenDry?0:amount/100}
  function adjust(){
    if(!voices.length)return;
    for(let i=0;i<2;i++)gains[i].gain.setTargetAtTime(i?mixRatio():1-mixRatio(),context.currentTime,.012);
    mixOut.gain.setTargetAtTime(level(),context.currentTime,.012);
  }
  function stop(){
    at=elapsed();cancelAnimationFrame(anim);
    for(const node of voices){node.onended=null;node.stop();node.disconnect()}
    for(const g of gains)g.disconnect();
    mixOut?.disconnect();mixOut=null;
    gains=[];voices=[];
    if(!closed){syncUI();toneMeter(meter,0,0)}
  }
  function tick(){
    if(closed||!voices.length)return;
    const t=elapsed();
    $('tonePos').textContent=clock(t);seek.value=t;
    if(motion){
      const offset=Math.floor(t*dry.sampleRate),r=mixRatio();
      const volume=ch=>{
        const a=dry.getChannelData(Math.min(ch,dry.numberOfChannels-1)),b=wet.getChannelData(ch);
        let power=0;
        for(let i=offset;i<Math.min(offset+1536,a.length);i+=4){
          const v=a[i]*(1-r)+b[i]*r;power+=v*v;
        }
        return muted?0:.78+Math.log10(Math.sqrt(power/384)+.0001)*.31;
      };
      toneMeter(meter,volume(0),volume(1));
    }
    anim=requestAnimationFrame(tick);
  }
  function startAt(){
    if(closed||!context||!wet||voices.length||document.hidden)return;
    if(at>=dry.duration-.015)at=0;
    mixOut=context.createGain();mixOut.gain.value=level();mixOut.connect(context.destination);
    for(const buffer of [dry,wet]){
      const voice=context.createBufferSource(),g=context.createGain();
      g.gain.value=voices.length?mixRatio():1-mixRatio();
      voice.buffer=buffer;voice.connect(g);g.connect(mixOut);
      voices.push(voice);gains.push(g);
    }
    voices[0].onended=()=>{stop();at=0;syncUI()};
    const now=context.currentTime;start=now-at;
    for(const v of voices)v.start(now,at);
    syncUI();tick();
  }
  function onHidden(){if(document.hidden)stop()}
  function release(){
    closed=true;stop();
    if(context&&context.state!=='closed')context.close().catch(()=>{});
    document.removeEventListener('visibilitychange',onHidden);
    window.removeEventListener('pagehide',stop);
    modal.style.removeProperty('--tint');
  }
  document.addEventListener('visibilitychange',onHidden);
  window.addEventListener('pagehide',stop);
  seek.oninput=()=>{
    const playing=voices.length>0,value=Number(seek.value);
    stop();at=value;syncUI();
    if(playing)startAt();
  };
  slider.oninput=()=>{amount=Number(slider.value);listenDry=false;syncUI();adjust()};
  async function choose(next){
    const resume=!!voices.length,old=kind;
    waiting=true;kind=next;stop();listenDry=false;
    try{
      dry=dry||await toneSource(song);
      if(closed)return;
      wet=await renderWet(dry,kind);
    }catch(e){
      if(closed)return;
      waiting=false;kind=old;syncUI();
      return onError(e.userMessage?e:fail(uiString('이 곡에 효과를 적용하지 못했어요.')));
    }
    if(closed)return;
    waiting=false;syncUI();if(resume)startAt();
  }
  async function act(action,b){
    if(closed)return;
    if(action==='toneReset'){
      if(s.tone)change({tone:null});
      closeDialog();return;
    }
    if(waiting)return;
    if(action==='tonePreset')return choose(+b.dataset.effect);
    if(action==='tonePlay'){
      if(voices.length){stop();return}
      const AC=window.AudioContext||window.webkitAudioContext;
      context=context||new AC();
      await context.resume();startAt();return;
    }
    if(action==='toneMute'){muted=!muted;adjust();syncUI();return}
    if(action==='toneCompare'){listenDry=!listenDry;adjust();syncUI();return}
    if(action==='toneWav'){
      const out=toneMix(dry,wet,amount);
      download(wavFromMic(out),filename(song.name)+' - '+presets[kind-1][0]+'.wav');
      return;
    }
    if(action==='toneApply'){
      if(s.tone?.kind===kind&&s.tone.amount===amount){closeDialog();return}
      waiting=true;stop();
      try{
        const tone=await bakeTone(song,kind,amount,dry,wet);
        if(!closed){change({tone});closeDialog()}
      }finally{if(!closed){waiting=false;syncUI()}}
    }
  }
  await choose(kind);
}


// One 300 dpi A4 sheet. PDF uses an embedded, full-page JPEG so all scripts and hand lettering print exactly as drawn.
async function sheetPDF(c){
  const jpg=await blobCanvas(c,'image/jpeg',.97);
  if(jpg.type!=='image/jpeg')throw fail(uiString('PDF로 만들 수 없어요. PNG로 저장해 주세요.'));
  const parts=[],offsets=[0],encoder=new TextEncoder();
  let position=0;
  function put(v){
    const b=typeof v==='string'?encoder.encode(v):v;
    parts.push(b);position+=b.size??b.byteLength;
  }
  function start(){offsets.push(position);put((offsets.length-1)+' 0 obj\n')}
  put('%PDF-1.4\n%');put(new Uint8Array([242,243,224,210,10]));
  start();put('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  start();put('<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');
  start();put('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.2756 841.8898] /Resources << /XObject << /Sheet 4 0 R >> >> /Contents 5 0 R >>\nendobj\n');
  start();put('<< /Type /XObject /Subtype /Image /Width '+c.width+' /Height '+c.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.size+' >>\nstream\n');
  put(jpg);put('\nendstream\nendobj\n');
  const draw='q\n595.2756 0 0 841.8898 0 0 cm\n/Sheet Do\nQ\n';
  start();put('<< /Length '+draw.length+' >>\nstream\n'+draw+'endstream\nendobj\n');
  const xref=position;
  put('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
  for(const start of offsets.slice(1))put(String(start).padStart(10,'0')+' 00000 n \n');
  put('trailer\n<< /Root 1 0 R /Size '+offsets.length+' >>\nstartxref\n'+xref+'\n%%EOF\n');
  return new Blob(parts,{type:'application/pdf'});
}
// Browsers usually emit 96 dpi. Replace any pHYs chunk with the intended 11,811 pixels per metre.
async function sheetPNG(c){
  const blob=await blobCanvas(c),bytes=new Uint8Array(await blob.arrayBuffer());
  const view=new DataView(bytes.buffer),out=[bytes.subarray(0,8)];
  const tag=new Uint8Array(21),data=new DataView(tag.buffer);
  data.setUint32(0,9);data.setUint32(4,0x70485973);data.setUint32(8,11811);data.setUint32(12,11811);tag[16]=1;
  let sum=-1;
  for(let i=4;i<=16;i++){
    sum^=tag[i];
    for(let k=0;k<8;k++)sum=(sum>>>1)^((sum&1)?0xedb88320:0);
  }
  data.setUint32(17,(sum^-1)>>>0);
  for(let i=8;i<bytes.length;){
    const type=view.getUint32(i+4),end=i+12+view.getUint32(i);
    if(type!==0x70485973)out.push(bytes.subarray(i,end));
    if(type===0x49484452)out.push(tag);
    i=end;
  }
  return new Blob(out,{type:'image/png'});
}
function printSheet(c,s,mode,qr,marks,photos){
  const g=c.getContext('2d'),x=177,w=2126,ink='#222120',paper='#fffbf2',orange='#da4226';
  g.imageSmoothingQuality='high';g.fillStyle='white';g.fillRect(0,0,c.width,c.height);
  function rect(X,Y,W,H,color){g.fillStyle=color;g.fillRect(X,Y,W,H)}
  function textAt(value,X,Y,size,width,color=ink,align='left',weight='650',font='Grotesk,Pretendard,sans-serif'){
    g.fillStyle=color;g.textBaseline='middle';g.textAlign=align;
    textFits(g,value,width,size,font,weight);g.fillText(value,X,Y);
  }
  function rule(x1,y1,x2,y2,color=ink,line=2,dash=[]){
    g.save();g.strokeStyle=color;g.lineWidth=line;g.setLineDash(dash);
    g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.restore();
  }
  function cut(X,Y,W,H){
    if(!marks)return;
    for(const u of [-1,1])for(const v of [-1,1]){
      const a=X+(u>0?W:0),b=Y+(v>0?H:0);
      rule(a+u*7,b,a+u*31,b,'#595655');rule(a,b+v*7,a,b+v*31,'#595655');
    }
  }
  function face(X,Y,side){
    g.drawImage($('cover'),X,Y,side,side);
    if(s.weather){g.save();g.translate(X,Y);drawWeather(g,side,s.weather,1.7);g.restore()}
  }
  function vinyl(X,Y,side){
    for(const name of ['disc','shine'])g.drawImage($(name),X,Y,side,side);
  }
  function code(cx,cy,limit){
    const n=+qr.dataset.cells,side=Math.floor(limit/n)*n;
    g.save();g.imageSmoothingEnabled=false;g.drawImage(qr,Math.round(cx-side/2),Math.round(cy-side/2),side,side);g.restore();
  }
  const date=s.showDate?dateText(s.date):'';
  function pass(y,h,i){
    const dark=i%2===1,fg=dark?paper:ink,red=dark?'#ff9868':orange;
    const tip=632,stub=x+w-tip;
    const ticketBg=['#f7e9cd',ink,'#e1ece3','#313643'][i];
    rect(x,y,w,h,ticketBg);rect(x,y,20,h,red);
    g.save();g.translate(x+67,y);
    const side=h-130,tx=side+55,max=w-tip-64-tx-60;
    face(0,65,side);
    textAt('RECORD  LETTER    /    LIVE  SESSION',tx,92,32,max,red);
    textAt(s.title.trim()||'Record Letter',tx,h*.37,93,max,fg,'left','700','SerifKR,Georgia,serif');
    textAt(s.caption.trim()||currentSong(s).genre,tx,h*.55,42,max,fg,'left','550');
    rule(tx,h*.68,tx+max,h*.68,dark?'#ffffff55':'#00000046',2);
    textAt('TO   '+(s.to.trim()||'YOU'),tx,h*.79,41,max,fg);
    textAt('FROM   '+(s.from.trim()||'ME'),tx,h-.093*h,32,max*.64,fg);
    textAt(date,tx+max,h-.093*h,31,max*.32,fg,'right');
    g.restore();
    rule(stub,y+20,stub,y+h-20,dark?'#f8ecdd8a':'#1f1a1882',3,[13,15]);
    for(const yy of [y,y+h]){
      g.beginPath();g.arc(stub,yy,26,0,Math.PI*2);g.fillStyle='#fff';g.fill();
    }
    const cx=stub+tip/2;
    if(qr)code(cx,y+(h-54)/2+6,Math.min(tip-54,h-104));
    else{
      const d=Math.min(475,h-150);
      vinyl(cx-d/2,y+(h-65-d)/2,d);
    }
    textAt((qr?'SCAN  TO  PLAY':'ADMIT  ONE')+'      /      Nº '+two(i+1),cx,y+h-54,30,tip-88,fg,'center');
    cut(x,y,w,h);
  }
  textAt('Record Letter',x,170,59,710,ink,'left','italic 800','Brand,Georgia,serif');
  const top=['FOLD-OVER CARD    /    90 × 90 mm','LISTENING PASS    /    180 × 56 mm','PHOTO STRIP    /    56 × 70 mm'];
  textAt(top[mode],x+w,174,34,1230,ink,'right');
  rule(x,232,x+w,232,'#b8b4ae');
  if(mode===0){
    const y=350,half=w/2;
    g.drawImage($('letter'),x,y,half,half);face(x+half,y,half);
    cut(x,y,w,half);
    if(marks){
      for(const [a,b] of [[y-60,y-4],[y+half+4,y+half+64]])rule(1240,a,1240,b,orange,3,[9,7]);
      textAt('FOLD',1270,y-39,25,150,orange);
    }
    pass(1557,756,0);
    for(let i=0;i<3;i++){
      const X=x+744*i,Y=2480;
      vinyl(X,Y,638);
      if(marks){
        g.beginPath();g.arc(X+319,Y+319,322,0,Math.PI*2);
        g.lineWidth=1.5;g.strokeStyle='#706d69';g.stroke();
      }
    }
  }else if(mode===1){
    for(let i=0;i<4;i++)pass(309+744*i,661,i);
  }else{
    const dx=732,dy=913;
    for(let i=0;i<6;i++){
      const a=x+(i%3)*dx,b=328+Math.floor(i/3)*dy;
      g.drawImage(photos[i%photos.length],a,b,662,828);cut(a,b,662,828);
    }
    pass(2255,756,0);
    textAt('01   —   06    /    RECORD LETTER PHOTO CLUB',1240,3128,34,w,'#65615d','center');
  }
  rule(x,3244,x+w,3244,'#b8b4ae');
  textAt('A4     /     300 DPI     /     100%',x,3308,32,880,'#595754');
  textAt('RL      +      ' +['CARD  KIT','TICKETS','FILM  PRINTS'][mode],x+w,3308,32,1000,'#595754','right');
}


async function printShop(){
  player.pause();
  const fromExport=modal.open&&!!$('exportControls'),s=state();
  let mode=0,qr=null,photos=null,alive=true,busy=false,zoom=false;
  const labels=[uiString('접는 카드'),uiString('입장권'),uiString('필름 인화')];
  const tips=[
    uiString('90 × 90 mm 카드 뒷면을 맞대어 접어요. 입장권 1장과 미니 LP 3장도 오려 보세요.'),
    uiString('180 × 56 mm 입장권 4장에 같은 편지를 담아요.'),
    uiString('56 × 70 mm 사진 6장과 입장권 1장이에요. 사진이 적으면 순서대로 반복해요.')
  ];
  await rendered();await ensurePrintFonts(s);
  const noFilm=uiString('먼저 필름 편지에 사진을 담아 주세요.');
  const qrHint=canLink(s)?uiString('QR을 찍으면 편지와 이름, 사진을 누구나 볼 수 있어요.'):uiString('개인 파일이 든 편지는 QR 없이 인화해요.');
  const html=uiString('<div class="press-proof"><div class="proof-frame" id="proofFrame" tabindex="0" aria-label="인화 미리보기">')+
    uiString('<canvas id="printPreview" width="2480" height="3508"></canvas></div><button id="printZoom" data-action="printZoom" aria-label="확대" aria-pressed="false">')+icon('expand')+'</button></div>'+
    '<div class="press-settings"><div class="seg">'+labels.map((l,i)=>'<button data-action="layoutPrint" data-sheet="'+i+'">'+l+'</button>').join('')+'</div>'+
    '<p class="note" id="sheetInfo"></p>'+
    '<button class="light wide" data-do="film" id="printFilm" hidden>'+icon('film')+uiString('필름 편지 만들기</button>')+
    uiString('<div class="sheet-toggles"><label><input type="checkbox" id="printMarks" checked>재단선</label>')+
    '<label><input type="checkbox" id="printQR" '+(canLink(s)?'':'disabled')+uiString('>편지 QR</label></div>')+
    '<p class="note" id="printPrivacy">'+qrHint+'</p>'+
    uiString('<div class="sheet-bar"><b>A4 · 300 dpi</b><span>실제 크기 100%로 인쇄하세요.</span></div>')+
    '<div class="print-actions"><button data-action="getPNG" class="light" id="printPng">'+icon('download')+'PNG</button>'+
    '<button data-action="getPDF" class="primary" id="printPdf">'+icon('download')+uiString('PDF 저장</button></div>')+
    (fromExport?'<button class="plain wide" data-do="export" id="backExport">'+icon('arrowLeft')+uiString('내보내기로 돌아가기</button>'):'')+'</div>';
  function clear(){alive=false;photos=null;qr=null}
  showDialog(uiString('인화소'),html,'print-lab',action,clear);
  const frame=$('proofFrame'),c=$('printPreview'),check=$('printQR'),marks=$('printMarks'),note=$('printPrivacy'),enlarge=$('printZoom');
  const chips=$$('[data-sheet]',modalBody),outputs=[$('printPdf'),$('printPng')];
  function setBusy(flag){
    busy=flag;modalBody.setAttribute('aria-busy',String(flag));
    for(const e of [...chips,marks,...outputs])e.disabled=flag;
    check.disabled=flag||!canLink(s);
  }
  function render(){
    const blank=mode===2&&!s.reel;
    $('sheetInfo').textContent=blank?noFilm:tips[mode];
    $('printFilm').hidden=!blank;
    for(const b of chips)b.setAttribute('aria-pressed',String(+b.dataset.sheet===mode));
    for(const e of outputs)e.disabled=blank||busy;
    enlarge.disabled=blank;
    frame.classList.toggle('empty',blank);
    if(blank){
      c.getContext('2d').clearRect(0,0,c.width,c.height);
      frame.dataset.prompt=noFilm;return;
    }
    printSheet(c,s,mode,check.checked?qr:null,marks.checked,photos);
  }
  async function work(task){
    if(busy||!alive)return;
    setBusy(true);
    try{await task()}
    catch(e){if(alive)onError(e)}
    finally{
      if(alive){
        setBusy(false);
        if(mode===2&&!s.reel)for(const e of outputs)e.disabled=true;
      }
    }
  }
  function zoomTo(flag){
    zoom=flag;frame.classList.toggle('zoom',flag);
    enlarge.setAttribute('aria-pressed',String(flag));
    enlarge.setAttribute('aria-label',flag?uiString('축소'):uiString('확대'));
    frame.scrollLeft=0;frame.scrollTop=0;
  }
  marks.onchange=render;
  check.onchange=()=>work(async()=>{
    note.textContent=qrHint;
    if(check.checked&&!qr){
      try{
        const link=await buildLetterLink(s);
        if(!alive)return;
        if(link.length>2850)throw Error('qr');
        qr=drawQR(link);
      }catch{
        if(!alive)return;
        check.checked=false;note.textContent=uiString('링크에 담기에는 내용이 많아요');
      }
    }
    if(alive)render();
  });
  async function action(key,b){
    if(key==='printZoom'){zoomTo(!zoom);return}
    if(key==='layoutPrint'){
      const target=+b.dataset.sheet;
      return work(async()=>{
        if(target===2&&s.reel&&!photos)photos=await filmCards(s.reel,s);
        if(!alive)return;
        mode=target;zoomTo(false);render();
      });
    }
    if(key==='getPNG'||key==='getPDF'){
      if(mode===2&&!s.reel)return;
      return work(async()=>{
        const pdf=key==='getPDF',file=await(pdf?sheetPDF(c):sheetPNG(c));
        if(alive)download(file,filename(s.title)+' - '+labels[mode]+' A4.'+(pdf?'pdf':'png'));
      });
    }
  }
  render();
}


// Frame changes line up with full-length mixtape chapters. Excerpts always show every photograph.
function filmMovie(opts,scale,s,track){
  const {w,h}=formats[opts.format],n=opts.slides.length,seconds=opts.seconds;
  const full=opts.start===0&&Math.abs(seconds-track.duration)<.15;
  const marks=full?filmPoints(s.reel,s).map(v=>v*seconds):opts.slides.map((_,i)=>i*seconds/n);
  const index=t=>marks.reduce((a,b,i)=>t>=b?i:a,0);
  const verse={at:index,lines:s.reel.frames.map((f,i)=>two(i+1)+' / '+two(n)+'    '+(f[1]||s.title))};
  const canvas=canvasOf(Math.round(w*scale),Math.round(h*scale)),g=canvas.getContext('2d',{alpha:false});
  g.scale(scale,scale);g.imageSmoothingQuality='high';
  const story=h>1500,short=h===1080,top=story?182:short?83:99;
  const {bg,ink,accent}=makeBackdrop({w,h,top},opts.look,s);
  const width=story?916:short?564:730,height=width*1.25,mid=story?893:short?496:619;
  const passY=story?1582:short?932:1162;
  const disc=canvasOf(198);
  const turn=disc.getContext('2d');turn.drawImage($('disc'),0,0,198,198);
  const shadow=canvasOf(width+120,Math.ceil(height)+120);
  const mat=shadow.getContext('2d');
  mat.shadowBlur=42;mat.shadowColor='#1c100e66';mat.shadowOffsetY=14;mat.fillStyle='#0c0804';mat.fillRect(64,64,width-8,height-8);
  const photos=opts.slides.map(f=>{
    const c=canvasOf(Math.round(width*scale),Math.round(height*scale)),p=c.getContext('2d');
    p.imageSmoothingQuality='high';p.drawImage(f,0,0,c.width,c.height);return c;
  });
  function paint(i,x,y,angle){
    g.save();g.translate(x,y);g.rotate(angle);
    g.drawImage(shadow,-width/2-60,-height/2-60);
    g.drawImage(photos[i],-width/2,-height/2,width,height);
    g.restore();
  }
  function draw(t=0){
    t=clamp(t,0,seconds);
    const i=index(t),start=marks[i],end=marks[i+1]??seconds;
    const pct=clamp((t-start)/(end-start),0,1),p=1-smooth((t-start)/Math.min(.48,(end-start)*.32));
    g.drawImage(bg,0,0,w,h);
    g.save();
    if(s.weather){
      // Keep the moving layer outside the header, track names and timeline.
      g.beginPath();g.rect(0,top+53,w,passY-top-143);g.clip();
      const side=Math.max(w,h);
      g.translate((w-side)/2,0);drawWeather(g,side,s.weather,t);
    }
    g.restore();
    const tilt=i%2?.036:-.036;
    if(i&&p>0)paint(i-1,w/2-(1-p)*w,mid+(1-p)*82,-tilt-(1-p)*.27);
    paint(i,w/2+(i?p*w:0),mid+Math.cos(Math.PI*pct)*11,tilt*(1-.65*pct)+(i?p*.22:0));
    g.save();g.translate(148,passY);g.rotate(t*1.27);g.drawImage(disc,-60,-60,120,120);g.restore();
    g.drawImage($('shine'),88,passY-60,120,120);
    g.textAlign='left';g.textBaseline='middle';g.fillStyle=ink;
    textFits(g,s.title||'Record Letter',540,49,'SerifKR,Georgia,serif','700');g.fillText(s.title||'Record Letter',241,passY-26);
    const song=s.tape?soundtrack(s.tape.parts[tapeAt(s.tape,opts.start+t)][0]).track:s.song==='custom'?translateKnown(track.genre):track.name;
    textFits(g,song,572,32,'Grotesk,Pretendard,sans-serif','560');g.fillText(song,243,passY+32);
    g.textAlign='right';g.font='700 38px Grotesk,sans-serif';
    g.fillText(two(i+1)+'  /  '+two(n),995,passY);
    const y=story?1722:short?1033:1291;
    const b=(w-172-12*(n-1))/n;
    for(let j=0;j<n;j++){
      const x=86+j*(b+12);
      g.fillStyle=ink;g.globalAlpha=.22;g.fillRect(x,y,b,9);g.globalAlpha=1;
      if(j<=i){g.fillStyle=accent;g.fillRect(x,y,j===i?pct*b:b,9)}
    }
    return canvas;
  }
  return {canvas,verse,draw};
}


// Only a fresh key in the URL fragment can open an encrypted letter. The
// service receives opaque bytes and a lifetime, never the key or an HTML file.
const sealedAPI='https://roky-record-letter.cokyroky.workers.dev/v1/letters';
const sealedFragment=/^#rl2=(ko|en|ja|zh-CN)\.([a-f0-9]{32})\.([a-f0-9]{64})$/;
const sealedMax=8*1024*1024;
const sealedTag=new Uint8Array([82,76,50,1]);
const sealedHex=bytes=>Array.from(bytes,n=>n.toString(16).padStart(2,'0')).join('');
const sealedKey=raw=>crypto.subtle.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt']);
function sealAvailable(){
  return !!(window.isSecureContext&&crypto.subtle&&/^https?:$/.test(location.protocol));
}
function sealedAudioLength(bytes){
  if(bytes.length<44)throw Error('wav');
  const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.length),ch=v.getUint16(22,true),rate=v.getUint32(24,true);
  if(v.getUint32(0)!==0x52494646||v.getUint32(8)!==0x57415645||v.getUint32(12)!==0x666d7420||
     v.getUint32(36)!==0x64617461||v.getUint32(4,true)!==bytes.length-8||v.getUint32(16,true)!==16||
     v.getUint16(20,true)!==1||![1,2].includes(ch)||![16000,24000].includes(rate)||v.getUint16(34,true)!==16||
     v.getUint32(40,true)!==bytes.length-44||v.getUint16(32,true)!==2*ch||v.getUint32(28,true)!==rate*ch*2)throw Error('wav');
  const d=(bytes.length-44)/(ch*rate*2);
  if(d<.35||d>92.1)throw Error('duration');
  return d;
}
function readCoda(url){
  const bytes=dataBytes(url),duration=sealedAudioLength(bytes);
  if(duration>15||bytes.length!==44+Math.round(duration*24000)*2||new DataView(bytes.buffer).getUint16(22,true)!==1)throw Error('coda');
  return {url,duration};
}
async function sealedSound(s,room){
  if(s.song!=='custom')return null;
  const song=currentSong(s);
  if(song.duration>92.05)throw fail(uiString('목소리와 음악은 90초 이내로 잘라 주세요.'));
  // Re-encode only the mix or edited interval the user can hear. No input
  // filenames, file tags, separate microphone takes or unused audio are packed.
  const sound=await decodeAudio(await audioBytes(song.url),24000);
  const stereo=sound.numberOfChannels===2&&sound.length*4+44<=room;
  if(stereo||sound.numberOfChannels===1&&sound.length*2+44<=room)return wavFromMic(sound);
  const rate=sound.length*2+44<=room?24000:16000;
  const mono=new OfflineAudioContext(1,Math.round(sound.duration*rate),rate);
  const input=mono.createBufferSource();
  input.buffer=sound;input.connect(mono.destination);input.start();
  return wavFromMic(await mono.startRendering());
}
async function sealedPicture(row,wide){
  if(!row[0].startsWith('data:'))return null;
  const img=await loadCell(row[0]),w=864,h=wide?1080:864;
  const c=canvasOf(w,h),g=c.getContext('2d');
  const k=Math.max(w/img.width,h/img.height),sw=w/k,sh=h/k;
  g.drawImage(img,(img.width-sw)*row[2]/100,(img.height-sh)*row[3]/100,sw,sh,0,0,w,h);
  return blobCanvas(c,'image/jpeg',.86);
}
async function packSealed(s){
  await rendered();
  if(state()!==s)throw Error('state');
  const cover=s.photo==='custom'||s.photo==='collage'&&!validCollage(s.collage,false);
  const voice=s.song==='custom';
  const parts=[cover?await blobCanvas(cachedCrop,'image/jpeg',.88):null];
  const proxy={...s,coda:null,reel:s.reel?copyFilm(s.reel):null};
  if(cover)Object.assign(proxy,{photo:'coast',collage:null,crop:defaultCrop()});
  if(voice)Object.assign(proxy,{song:themes[0].song,tone:null,segment:null,tape:null});
  if(proxy.reel)for(const row of proxy.reel.frames){
    const jpg=await sealedPicture(row,proxy.reel.style===2);
    parts.push(jpg);
    if(jpg){row[0]='coast';row[2]=row[3]=50}
  }
  const coda=s.coda?new Blob([dataBytes(readCoda(s.coda.url).url)]):null;
  const room=sealedMax-24000-(coda?.size||0)-parts.reduce((sum,b)=>sum+(b?.size||0),0);
  parts.push(await sealedSound(s,room));
  // Reuse the exact same strict, text-only allowlist as the original links.
  if(coda)parts.push(coda);
  const fields=[new TextDecoder().decode(letterPayload(proxy)),parts.map(p=>p?.size||0)];
  if(coda)fields.push(1);
  const header=new TextEncoder().encode(JSON.stringify(fields));
  const n=new Uint8Array(4);new DataView(n.buffer).setUint32(0,header.length);
  const file=new Blob([n,header,...parts.filter(Boolean)]);
  if(header.length>24576||file.size+32>sealedMax)throw fail(uiString('편지가 커요. 사진 수나 녹음 길이를 줄여 주세요.'));
  return file.arrayBuffer();
}
// Validate dimensions before asking the image decoder to allocate a bitmap.
function checkSealedJpeg(bytes,w,h){
  const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.length);
  if(v.getUint16(0)!==0xffd8)throw Error('jpeg');
  let i=2;
  while(i+10<bytes.length&&bytes[i]===255){
    const marker=bytes[i+1],len=v.getUint16(i+2);
    if(len<2||i+len+2>bytes.length)break;
    if([192,193,194].includes(marker)){
      if(v.getUint16(i+5)===h&&v.getUint16(i+7)===w)return;
      break;
    }
    if(marker===218)break;
    i+=len+2;
  }
  throw Error('size');
}
async function unpackSealed(buf){
  const head=new DataView(buf).getUint32(0);
  if(head>24576||head+4>buf.byteLength)throw Error('size');
  const [recipe,lengths,extra=0]=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(new Uint8Array(buf,4,head)));
  if(typeof recipe!=='string'||![0,1].includes(extra))throw Error('format');
  const s=readPayload(new TextEncoder().encode(recipe));
  if(!Array.isArray(lengths)||lengths.length!==2+extra+(s.reel?.frames.length||0)||
      !lengths.every(n=>Number.isSafeInteger(n)&&n>=0)||lengths.reduce((a,b)=>a+b,4+head)!==buf.byteLength)throw Error('parts');
  let pos=4+head;
  for(let i=0;i<lengths.length;i++){
    const len=lengths[i];
    if(!len)continue;
    const bytes=new Uint8Array(buf,pos,len);pos+=len;
    if(extra&&i===lengths.length-1){
      if(len>720044)throw Error('coda');
      s.coda=readCoda(await readData(new Blob([bytes],{type:'audio/wav'})));
    }else if(i===lengths.length-1-extra){
      const duration=sealedAudioLength(bytes);
      const url=await readData(new Blob([bytes],{type:'audio/wav'}));
      Object.assign(s,{song:'custom',tape:null,tone:null,segment:null,customSound:{name:uiString('음성 편지'),genre:uiString('음성 편지'),url,duration,peaks:[]}});
    }else{
      if(len>(i?1700000:3200000))throw Error('image');
      checkSealedJpeg(bytes,i?864:1400,i?s.reel.style===2?1080:864:1400);
      const src=await readData(new Blob([bytes],{type:'image/jpeg'}));
      if(i)s.reel.frames[i-1][0]=src;
      else Object.assign(s,{photo:'custom',customPhoto:src,collage:null,crop:defaultCrop()});
    }
  }
  if(s.reel&&!validFilm(s.reel,true))throw Error('film');
  return prepareReceived(s);
}
async function sealedRequest(path,options={},timeout=60000){
  const controller=new AbortController(),clockId=setTimeout(()=>controller.abort(),timeout);
  try{
    const resp=await fetch(sealedAPI+path,{...options,credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',redirect:'error',signal:controller.signal});
    if(options.method==='DELETE'&&(resp.status===204||resp.status===404))return;
    if(resp.status===423){
      const {opens}=await resp.json();
      if(Number.isSafeInteger(opens)&&opens>0&&opens<1e13)throw Object.assign(fail(uiString('아직 열 수 없는 편지예요.')),{opens});
    }
    if(options.method==='POST'&&resp.status===400)throw fail(uiString('공개 시간을 지금부터 30일 안으로 정해 주세요.'));
    if(resp.status===404)throw fail(uiString('만료되었거나 보낸 사람이 회수한 편지예요.'));
    if(resp.status===429)throw fail(uiString('요청이 많아요. 1분 후 다시 시도해 주세요.'));
    if(resp.status===507)throw fail(uiString('보관함이 가득 찼어요. 음악 엽서 파일로 보내거나 나중에 다시 시도해 주세요.'));
    if(!resp.ok)throw Error('offline');
    if(options.method==='POST')return await resp.json();
    const len=Number(resp.headers.get('Content-Length'));
    if(len>sealedMax)throw Error('size');
    return await resp.arrayBuffer();
  }catch(e){throw e.userMessage?e:fail(uiString('공유 서버에 연결하지 못했어요. 인터넷 연결을 확인하고 다시 시도해 주세요.'))}
  finally{clearTimeout(clockId)}
}
async function uploadSealed(s,days,progress,open=0){
  const raw=crypto.getRandomValues(new Uint8Array(32)),iv=crypto.getRandomValues(new Uint8Array(12));
  const data=await packSealed(s);
  const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:sealedTag},await sealedKey(raw),data);
  const body=new Blob([sealedTag,iv,cipher],{type:'application/octet-stream'});
  progress(body.size);
  const {id,owner,expiry,opens=0}=await sealedRequest('?days='+days+(open?'&open='+open:''),{method:'POST',body});
  if(!/^[a-f0-9]{32}$/.test(id)||!/^[a-f0-9]{64}$/.test(owner)||!Number.isSafeInteger(expiry))throw Error('receipt');
  if(opens!==open)throw Error('schedule');
  return {id,owner,expiry,opens,modern:usesAlbum(s)?4:!!(open||s.coda||s.cinema),hash:'#rl2='+uiLang+'.'+id+'.'+sealedHex(raw),made:Date.now(),bytes:body.size};
}
async function openSealed(){
  const match=sealedFragment.exec(location.hash);
  if(!match)throw fail(uiString('링크가 잘렸어요. 주소 전체를 다시 복사해 주세요.'));
  if(!sealAvailable())throw fail(uiString('최신 브라우저에서 링크를 열어 주세요.'));
  const file=await sealedRequest('/'+match[2]);
  try{
    if(file.byteLength>sealedMax||file.byteLength<64||new DataView(file).getUint32(0)!==0x524c3201)throw Error('format');
    const key=await sealedKey(Uint8Array.from(match[3].match(/../g),part=>parseInt(part,16)));
    const data=await crypto.subtle.decrypt({name:'AES-GCM',iv:new Uint8Array(file,4,12),additionalData:sealedTag},key,new Uint8Array(file,16));
    return await unpackSealed(data);
  }catch{throw fail(uiString('편지를 열 수 없어요. 보낸 사람에게 원래 링크를 다시 요청해 주세요.'))}
}


// Independent, device-local receipts. Revocation credentials never enter a link,
// QR, reply, project export or recipient's inbox.
const sentPrefix='recordletter.sent.v1.';
const sentSession=new Map();
const sealedDate=ms=>new Date(ms).toLocaleString(uiLang,{dateStyle:'medium',timeStyle:'short'});
function sentReceipts(){
  const all=new Map(sentSession);
  try{
    for(const key of Object.keys(localStorage)){
      if(!key.startsWith(sentPrefix))continue;
      const item=JSON.parse(localStorage.getItem(key));
      if(key===sentPrefix+item.id&&sealedFragment.exec(item.hash)?.[2]===item.id&&/^[0-9a-f]{64}$/.test(item.owner)&&Number.isSafeInteger(item.expiry))all.set(item.id,item);
    }
  }catch{}
  for(const [id,item] of all)if(item.expiry<=Date.now()){
    all.delete(id);sentSession.delete(id);
    try{localStorage.removeItem(sentPrefix+id)}catch{}
  }
  return [...all.values()].sort((a,b)=>b.made-a.made);
}
function keepReceipt(item){
  sentSession.set(item.id,item);
  try{localStorage.setItem(sentPrefix+item.id,JSON.stringify(item));return true}catch{return false}
}
function sendActions(){
  return '<div class="sealed-buttons">'+(navigator.share?'<button class="share-native" id="shareLink">'+icon('share')+uiString('공유하기</button>'):'')+
    '<button class="primary" id="copyLink">'+icon('copy')+uiString('링크 복사</button></div>')+
    '<p class="note" id="linkFeedback" role="status"></p>'+
    uiString('<input id="linkText" readonly aria-label="음악 엽서 링크" dir="ltr">');
}
function connectSend(item){
  const input=$('linkText'),feedback=$('linkFeedback');
  input.value=letterAddress(item.hash,item.modern);input.onfocus=()=>input.select();
  $('copyLink').onclick=()=>copyField(input,feedback,uiString('복사했어요. 카카오톡 대화창에 붙여넣어 주세요.'),uiString('주소를 직접 선택해 복사해 주세요.'));
  if($('shareLink'))$('shareLink').onclick=()=>shareLetterURL(input.value,feedback);
}
function sentDesk(selected=null){
  const list=sentReceipts();
  let pick=list.find(r=>r.id===selected),busy=false;
  const draw=()=>{
    const head=uiString('<p class="note">이 브라우저에서 만든 선물 링크예요. 회수하면 새로 열 수 없지만 이미 받은 사본은 남아요.</p>');
    const chosen=pick?'<div class="sent-pick"><b dir="auto">'+esc(pick.title)+'</b>'+capsuleTime(pick.opens)+'<small>'+esc(sealedDate(pick.expiry))+uiString(' · 만료</small>')+
      sendActions()+'<div class="sealed-buttons"><button class="light" data-action="sentBack">'+icon('arrowLeft')+uiString('목록</button>')+
      '<button class="light revoke" data-action="recall">'+icon('delete')+uiString('링크 회수</button></div></div>'):'';
    const rows=list.map((r,i)=>'<button data-action="chooseMail" data-row="'+i+'" class="sent-row">'+icon('mail')+
      '<span><b dir="auto">'+esc(r.title)+'</b>'+capsuleTime(r.opens)+'<small>'+esc(sealedDate(r.made))+' · '+(r.bytes/1048576).toFixed(1)+' MB</small></span>'+icon('chevron')+'</button>').join('');
    showDialog(uiString('보낸 링크'),head+(chosen||rows||uiString('<p class="sent-empty">사용 중인 선물 링크가 없어요.</p>')),'sealed-desk',select);
    if(pick)connectSend(pick);
  };
  async function select(action,btn){
    if(busy)return;
    if(action==='chooseMail'){pick=list[Number(btn.dataset.row)];draw()}
    if(action==='sentBack'){pick=null;draw()}
    if(action==='recall'){
      showDialog(uiString('이 링크를 회수할까요?'),uiString('<p class="copy">이 링크로는 편지를 다시 열 수 없어요. 내 레코드와 상대가 이미 저장한 사본은 그대로 남아요.</p>')+
        uiString('<div class="sealed-buttons"><button class="light" data-action="noRecall">취소</button><button class="primary" data-action="yesRecall">링크 회수</button></div>'),'sealed-desk',select);
    }
    if(action==='noRecall')draw();
    if(action==='yesRecall'&&pick){
      busy=true;lockDialog(true);btn.disabled=true;
      try{
        await sealedRequest('/'+pick.id,{method:'DELETE',headers:{Authorization:'Bearer '+pick.owner}},18000);
        sentSession.delete(pick.id);
        try{localStorage.removeItem(sentPrefix+pick.id)}catch{}
        list.splice(list.indexOf(pick),1);pick=null;
      }finally{busy=false;lockDialog(false);btn.disabled=false}
      draw();toast(uiString('링크를 회수했어요.'));
    }
  }
  draw();
}
function capsuleTime(opens){
  return opens?uiString('<small class="capsule-time">타임캡슐 · ')+esc(sealedDate(opens))+uiString(' · 공개</small>'):'';
}
function timeField(ms){
  const d=new Date(ms);
  return localDay(d)+'T'+two(d.getHours())+':'+two(d.getMinutes());
}
function sealedComposer(s,container,controls,capsule=false){
  const title=capsule?uiString('타임캡슐'):uiString('사진과 목소리를 링크 하나로');
  const intro='<div class="ex-intro"><b class="eyebrow">RECORD LETTER &nbsp; / &nbsp; GIFT</b><h3>'+title+'</h3></div>';
  if(!sealAvailable()){
    controls.innerHTML=intro+uiString('<p class="note">선물 링크는 온라인 편집기에서 만들 수 있어요. 작업 파일을 저장해 옮기거나 음악 엽서 파일을 보내세요.</p>')+
      '<a class="light wide" href="'+publicEditor+uiString('" target="_blank" rel="noopener noreferrer">온라인 편집기 열기 ')+icon('exit')+'</a>'+
      '<button class="primary wide" data-action="mode" data-value="gift">'+icon('mail')+uiString('음악 엽서로 이동</button>');
    return;
  }
  const expiry=uiString('<div class="sealed-expiry"><span>열 수 있는 기간</span><div class="seg" role="group" aria-label="열 수 있는 기간">')+
    [[1,uiString('하루')],[7,uiString('7일')],[30,uiString('30일')]].map(([n,label])=>'<button data-life="'+n+'" aria-pressed="'+(n===7)+'">'+label+'</button>').join('')+'</div></div>';
  const notice='<div class="sealed-note">'+icon('gift')+uiString('<div><b>링크를 가진 사람은 누구나 열 수 있어요.</b>')+
    uiString('<p>링크를 만들 때만 편지와 선택한 사진·소리를 기기에서 암호화해 Cloudflare에 보냅니다. 만료되면 열 수 없고 자동 삭제돼요.</p></div></div>');
  const recent='<button class="sent-manage" data-do="sent">'+icon('clock')+uiString('보낸 링크')+icon('chevron')+'</button>';
  const timing='<div class="capsule-box"><label class="toggle"><span>'+icon('clock')+uiString('타임캡슐</span><input id="capsuleOn" type="checkbox" role="switch" ')+(capsule?'checked':'')+'></label>'+
    uiString('<div id="capsulePick" hidden><label>편지를 여는 날<input id="capsuleDate" type="datetime-local" required></label>')+
    uiString('<div class="capsule-days"><button data-later="1">내일</button><button data-later="7">일주일 후</button><button data-later="30">30일 후</button></div>')+
    uiString('<p class="note">이 기기의 현지 시각 기준이에요. 링크는 지금 보내고, 열람 기간은 공개일부터 시작해요.</p></div></div>');
  controls.innerHTML='<div class="sealed-box">'+intro+timing+expiry+(capsule?'':packingOption(s,'wrapLink'))+notice+
    uiString('<p class="note">링크와 회수 권한은 이 브라우저에 저장돼요. 공용 기기에서는 주의하세요.</p>')+
    '<button class="primary wide" id="sealNow">'+icon('link')+uiString('선물 링크 만들기</button>')+
    '<p id="sealProgress" role="status" class="note"></p>'+recent+'</div>';
  let days=7;
  const go=$('sealNow'),info=$('sealProgress'),choices=$$('[data-life]',controls);
  const on=$('capsuleOn'),when=$('capsuleDate'),day=86400000;
  const showTime=()=>{
    $('capsulePick').hidden=!on.checked;
    const pack=controls.querySelector('.pack-option');
    if(pack)pack.hidden=on.checked;
    go.innerHTML=icon(on.checked?'clock':'link')+(on.checked?uiString('타임캡슐 링크 만들기'):uiString('선물 링크 만들기'));
    info.textContent='';
  };
  on.onchange=showTime;
  when.min=timeField(Date.now()+60000);when.max=timeField(Date.now()+30*day);when.value=timeField(Date.now()+day);
  for(const b of $$('[data-later]',controls))b.onclick=()=>{
    when.max=timeField(Date.now()+30*day);
    when.value=timeField(Date.now()+Number(b.dataset.later)*day);info.textContent='';
  };
  showTime();
  for(const b of choices)b.onclick=()=>{
    days=Number(b.dataset.life);
    for(const btn of choices)btn.setAttribute('aria-pressed',String(btn===b));
  };
  go.onclick=async()=>{
    if(modalLocked)return;
    when.max=timeField(Date.now()+30*day);
    const opens=on.checked?new Date(when.value).getTime():0;
    if(on.checked&&(!Number.isSafeInteger(opens)||opens<=Date.now()||opens>Date.now()+30*day||!when.validity.valid)){
      info.textContent=uiString('공개 시간을 지금부터 30일 안으로 정해 주세요.');
      info.classList.add('seal-error');when.focus();return;
    }
    lockDialog(true);
    const buttons=$$('button,#capsuleOn,#capsuleDate',modalBody);
    for(const b of buttons)b.disabled=true;
    info.classList.remove('seal-error');info.textContent=uiString('이 기기에서 편지를 암호화하고 있어요…');
    info.scrollIntoView({block:'nearest'});
    try{
      const entry=await uploadSealed(s,days,n=>{info.textContent=uiString('암호화한 편지를 보내고 있어요…')+' '+(n/1048576).toFixed(1)+' MB'},opens);
      entry.title=s.title.trim()||uiString('제목 없는 레코드');
      const saved=keepReceipt(entry);
      controls.innerHTML='<div class="sealed-box done"><div class="ex-intro"><b class="eyebrow">RECORD LETTER &nbsp; / &nbsp; READY</b>'+
        uiString('<h3>선물 링크가 준비됐어요</h3><p>')+(navigator.share?uiString('공유 메뉴에서 카카오톡을 선택하거나 링크를 복사해 보내세요.'):uiString('링크를 복사해 카카오톡 대화창에 붙여넣어 주세요.'))+'</p></div>'+
        capsuleTime(entry.opens)+'<div class="seal-time">'+icon('clock')+'<span>'+esc(sealedDate(entry.expiry))+uiString(' · 만료</span></div>')+
        sendActions()+uiString('<p class="note">링크와 QR을 받은 사람은 누구나 열 수 있어요.</p>')+
        (!saved?uiString('<p class="link-caution">기기에 저장하지 못했어요. 이 창을 닫으면 링크 회수 권한이 사라져요.</p>'):'')+
        '<div class="sealed-buttons"><button class="light" id="sealQR">'+icon('download')+uiString('QR 저장</button>')+
        '<button class="light" id="sealManage">'+icon('clock')+uiString('보낸 링크</button></div></div>');
      connectSend(entry);
      $('sealManage').onclick=()=>sentDesk(entry.id);
      $('sealQR').onclick=async()=>{
        try{download(await blobCanvas(squareQR(drawQR(letterAddress(entry.hash,entry.modern)))),'Record-Letter-QR.png')}catch(e){onError(e)}
      };
      modalBody.scrollTop=0;
      ($('shareLink')||$('copyLink')).focus({preventScroll:true});
    }catch(error){
      info.textContent=error.userMessage||uiString('선물 링크를 만들지 못했어요. 다시 시도하거나 음악 엽서 파일로 보내세요.');
      info.classList.add('seal-error');info.scrollIntoView({block:'nearest'});
    }finally{
      for(const b of buttons)b.disabled=false;
      lockDialog(false);
    }
  };
}


// Each invitation seeds an editable letter. Only replace the built-in example
// or a previous untouched suggestion. Personal media always wins.
function invitations(){
  return [
    [1,uiString('사랑해'),'Love, Slowly',uiString('네가 좋아하는 걸 외우게 돼.'),uiString('너에게 설렜던 작은 순간은?'),uiString('길을 걷다가 예쁜 걸 보면\n이제는 한 장 더 찍어.\n\n너한테도 보여 주려고.'),1,1,4],
    [3,uiString('고마워'),'For You',uiString('그날 내 옆에 있어 줘서'),uiString('친구가 건넨 어떤 말이 고마웠나요?'),uiString('네가 아무렇지 않게 건넨 말에\n하루가 조금 가벼워졌어.\n\n나도 네게 그런 친구일게.'),0,3,3],
    [0,uiString('생일 축하해'),'Birthday Wish',uiString('오늘 제일 먼저 하고 싶은 말'),uiString('함께 보내고 싶은 다음 생일은?'),uiString('초를 불기 전, 눈을 꼭 감은 너.\n무슨 소원을 빌었을까.\n\n올해는 그게 꼭 이루어졌으면 좋겠어.'),2,2,1],
    [2,uiString('응원해'),'Take Your Time',uiString('잠깐 쉬어 가도 돼'),uiString('오늘 가장 듣고 싶었을 한마디는?'),uiString('애썼다는 말부터 해 주고 싶었어.\n\n언제든 걸음이 느려지면\n내가 옆에서 같이 걸을게.'),3,3,3],
    [5,uiString('미래의 나'),'Dear Me',uiString('나중의 내가 이 노래를 들을 때'),uiString('미래의 나에게 남길 오늘의 풍경은?'),uiString('이 편지를 열어 본 너는\n어떤 창가에 앉아 있을까.\n\n거기까지 가 줘서 고마워.'),2,0,2],
    [4,uiString('오랜만이야'),'Still Here',uiString('문득 네 안부가 궁금한 밤'),uiString('자꾸 생각나는 둘만의 장소는?'),uiString('오늘 버스에서 이 노래가 나왔어.\n우리 참 자주 들었잖아.\n\n잘 지내고 있어?'),0,0,5]
  ];
}
function waitForCapsule(opens){
  $('getLetter').hidden=true;
  const box=$('opening');
  box.classList.add('capsule-wait');
  box.innerHTML='<div class="capsule-stamp">'+icon('mail')+'</div><small>RECORD LETTER &nbsp; / &nbsp; TIME CAPSULE</small>'+
    uiString('<h2>이 편지는 조금 늦게 도착해요.</h2><p>')+esc(sealedDate(opens))+uiString(' · 공개</p>')+
    uiString('<output id="capsuleClock" aria-live="off"></output><button class="dark" id="capsuleRetry">다시 확인</button>');
  const tick=()=>{
    const secs=Math.max(0,Math.ceil((opens-Date.now())/1000));
    $('capsuleClock').textContent=secs?(secs>=86400?Math.floor(secs/86400)+'d  ':'')+two(Math.floor(secs/3600)%24)+' : '+two(Math.floor(secs/60)%60)+' : '+two(secs%60):uiString('이제 편지를 열어 보세요.');
    if(!secs){
      clearInterval(timer);
      $('capsuleRetry').textContent=uiString('편지 열기');
    }
  };
  const timer=setInterval(tick,1000);tick();
  $('capsuleRetry').onclick=()=>location.reload();
  document.documentElement.dataset.ready='locked';
}
function heartStart(){
  const s=state(),base=defaults(),moods=invitations(),thumbs=media.thumbs||media.photos;
  let pick=0;
  const untouched=!s.message.trim()||s.message===base.message||moods.some(m=>m[5]===s.message);
  const ownName=s.to!==base.to&&s.to!==uiString('미래의 나')?s.to:'';
  const intro=uiString('<div class="heart-head"><small>SIDE A &nbsp; / &nbsp; DEAR YOU</small><h3>오늘은 누구에게 마음을 전할까요?</h3></div>');
  const tiles=moods.map(([i,name],j)=>'<button data-action="chooseMood" data-mood="'+j+'"><img alt="" src="'+thumbs[themes[i].photo]+'"><span>'+name+'</span>'+icon('check')+'</button>').join('');
  const html=intro+'<div class="heart-tiles">'+tiles+'</div>'+
    '<div class="mood-post"><div class="mood-song"><i></i><strong></strong><small></small></div>'+
    uiString('<label><em>To.</em><input id="heartTo" maxlength="20" autocomplete="off" placeholder="받는 사람" aria-label="받는 사람"></label>')+
    '<label class="mood-copy"><span id="heartPrompt"></span><textarea id="heartLine" rows="3" maxlength="360"></textarea></label></div>'+
    uiString('<p class="note">직접 올린 사진과 소리, 작성한 글은 그대로 두고 커버와 봉투를 맞춰요.</p>')+
    '<div class="heart-next"><button class="light" data-action="tryMood">'+icon('eye')+uiString('미리보기</button><button class="primary" data-action="useMood">')+icon('pen')+uiString('이어서 쓰기</button></div>');
  let lastName=ownName;
  function choose(index){
    const to=$('heartTo'),line=$('heartLine');
    const prior=moods[pick][5];
    pick=index;
    const [i,,,note,question,text]=moods[index],t=themes[i];
    for(const el of $$('[data-mood]'))el.setAttribute('aria-pressed',String(+el.dataset.mood===index));
    if(!to.value.trim()||to.value===lastName)to.value=lastName=index===4?uiString('미래의 나'):ownName;
    if(!line.value||line.value===prior)line.value=untouched?text:s.message;
    $('heartPrompt').textContent=question;
    const card=modalBody.querySelector('.mood-post');
    card.style.setProperty('--mood',t.bg);
    card.style.setProperty('--disc',vinyls[t.disc][1]);
    card.querySelector('strong').textContent=note;
    card.querySelector('small').textContent=(s.song==='custom'||s.song==='mix'?currentSong(s).name:t.track);
  }
  showDialog(uiString('마음으로 시작'),html,'heart-view',async(a,b)=>{
    if(a==='chooseMood'){choose(+b.dataset.mood);return}
    if(!['useMood','tryMood'].includes(a))return;
    const [i,,,note,,,color,seal,fx]=moods[pick],t=themes[i];
    const message=$('heartLine').value.trim(),to=$('heartTo').value.trim()||uiString('너에게');
    const changes=applyTheme(s,t,s.song!=='custom'&&s.song!=='mix'&&!s.segment&&!s.tone);
    if(['custom','collage'].includes(s.photo))for(const k of ['photo','crop','ink','font','lettering'])delete changes[k];
    for(const [k,n] of [['title',2],['caption',3]]){
      if(!s[k]||k in changes||moods.some(row=>row[n]===s[k]))changes[k]=moods[pick][n];
    }
    Object.assign(changes,{message,to,cinema:true,weather:[fx,0,0],envelope:{color,seal,note},cues:message?[]:null});
    closeDialog();change(changes);switchTab('letter');
    if(a==='tryMood')await previewGift();
    else if(narrowScreen.matches)visitPanel(true);
  });
  choose(0);
}
// Read old records lazily. The timeline and its groupings are only in memory.
async function memoryBook(){
  let closed=false,filter='',rows=[];
  showDialog(uiString('추억 앨범'),uiString('<div class="heart-head"><small>RECORDS &nbsp; / &nbsp; TOGETHER</small><h3>우리가 나눈 마음</h3></div>')+
    '<div id="albumPeople"></div><div id="albumList" aria-live="polite"></div>'+
    uiString('<p class="note">이 기기에 저장한 레코드와 받은 편지를 이름별로 모았어요. 만료된 링크는 다시 열 수 없어요.</p>'),'memory-book',act,()=>{closed=true});
  function render(){
    const people=[...new Set(rows.map(r=>r.person))];
    $('albumPeople').innerHTML=['',...people].map((p,i)=>'<button data-person="'+i+'" data-action="person" aria-pressed="'+(filter===p)+'">'+esc(p||uiString('전체'))+' <small>'+rows.filter(r=>!p||r.person===p).length+'</small></button>').join('');
    let month='',html='';
    rows.forEach((r,i)=>{
      if(filter&&filter!==r.person)return;
      const date=new Date(r.at),group=date.getFullYear()+'. '+two(date.getMonth()+1);
      if(month!==group){month=group;html+='<h4>'+month+'</h4>'}
      html+='<button class="memory-entry" data-action="openMemory" data-memory="'+i+'"><time>'+two(date.getDate())+'</time><img alt="">'+
        '<span><small>'+(r.hash?'From. ':'To. ')+esc(r.person)+'</small><strong dir="auto">'+esc(r.title||uiString('제목 없는 레코드'))+'</strong><small>'+esc(r.track)+'</small></span>'+icon(r.star?'heart':'chevron')+'</button>';
    });
    $('albumList').innerHTML=html||uiString('<p class="copy">첫 편지를 저장하면 여기에 추억이 쌓여요.</p><button class="primary wide" data-do="hearts">')+icon('heart')+uiString('마음으로 시작</button>');
    for(const b of $$('[data-memory]')){
      const src=rows[+b.dataset.memory].image;
      if(/^data:image\/jpeg;base64,/.test(src))b.querySelector('img').src=src;
    }
  }
  async function act(a,b){
    if(a==='person'){
      filter=['',...new Set(rows.map(r=>r.person))][+b.dataset.person];
      const pos=$('albumPeople').scrollLeft;
      render();$('albumPeople').scrollLeft=pos;
      $('albumPeople').querySelector('[aria-pressed=true]').focus({preventScroll:true});
    }
    if(a==='openMemory'){
      const row=rows[+b.dataset.memory];
      if(!row.hash)return askLoad(row.id);
      if(dirty&&!await flushDraft())throw fail(noSave());
      if(!closed)location.hash=row.hash;
    }
  }
  const incoming=await mailStore('all').catch(()=>[]);
  for(const m of incoming)rows.push({hash:m.hash,at:m.saved,person:m.from||uiString('나'),image:m.image,title:m.title,track:m.track,star:m.liked});
  for(const m of metadata){
    if(closed)return;
    if(m.trashAt)continue;
    const to=m.to??(await storeRequest('albums','get',m.id))?.to;
    rows.push({id:m.id,at:m.updated,person:to?.trim()||uiString('너에게'),image:m.thumb,title:m.title,track:m.track,star:m.favorite});
  }
  rows.sort((a,b)=>b.at-a.at);
  if(!closed)render();
}


// A tutorial letter lives apart from the editor, even while the preview plays.
// Only the explicit copy, share and download buttons hand its contents off.
const inviteKey='recordletter.tutorial.1';
function dismissInvitation(){
  $('firstInvite').hidden=true;
  try{localStorage.setItem(inviteKey,'1')}catch{}
}
function offerTutorial(fresh){
  let skipped=false;
  try{skipped=localStorage.getItem(inviteKey)==='1'}catch{}
  $('firstInvite').hidden=!fresh||skipped;
  if(new URLSearchParams(location.search).get('start')==='1'){
    firstLetter();
    try{
      const url=new URL(location.href);url.searchParams.delete('start');
      history.replaceState(null,'',url);
    }catch{}
  }
}
async function tutorialCard(s){
  const [img]=await Promise.all([picture(s),readyFonts(s)]);
  const art={cover:canvasOf(1400),letter:canvasOf(1400),disc:canvasOf(960),shine:canvasOf(680)};
  const crop=canvasOf(1400);
  cropImage(crop,img,s.crop);
  paintCover(art.cover,crop,s);paintLetter(art.letter,crop,s);
  drawVinyl(art.disc,art.shine,s,crop);
  return composeGift(s,id=>art[id]);
}
function firstLetter(){
  player.pause();
  const clips=new Audio();
  let step=0,selected=musicList.find(t=>t.song==='rose')||musicList[1],ticket=0,closed=false;
  const labels=[uiString('편지 쓰기'),uiString('음악 고르기'),uiString('확인하고 보내기')];
  const starters=[
    [uiString('고마워'),uiString('그날 내 얘기를 끝까지 들어줘서 고마워. 덕분에 마음이 한결 가벼워졌어.')],
    [uiString('사랑해'),uiString('오늘도 좋은 걸 보자마자 네가 생각났어. 이 노래도 같이 듣고 싶어.')],
    [uiString('응원해'),uiString('여기까지 온 것만으로도 참 대단해. 언제든 네 편이라는 거, 잊지 마.')]
  ];
  const picks=['rose','hush','lime','subway'].map((k,i)=>musicList.find(t=>t.song===k)||musicList[i]);
  const heading=(n,title)=>'<div class="debut-title"><small>0'+n+' / 03</small><h3>'+title+'</h3></div>';
  const header='<div class="debut-steps">'+labels.map((l,i)=>'<span><b>0'+(i+1)+'</b>'+l+'</span>').join('')+'</div>';
  const write='<section id="debutWrite">'+heading(1,uiString('누구에게 어떤 마음을 전할까요?'))+
    uiString('<div class="debut-post"><div class="debut-paper"><label><em>To.</em><input maxlength="20" id="debutTo" placeholder="받는 사람" aria-label="받는 사람" autocomplete="off"></label>')+
    '<img src="'+(media.thumbs||media.photos).blossom+'" alt=""></div>'+
    uiString('<textarea id="debutText" maxlength="140" rows="4" aria-label="편지 내용" placeholder="짧은 한마디면 충분해요."></textarea>')+
    uiString('<label class="debut-from"><em>From.</em><input id="debutFrom" maxlength="20" placeholder="보내는 사람" aria-label="보내는 사람" autocomplete="off"></label></div>')+
    uiString('<p class="note">막막하다면 아래 문구로 시작해 보세요.</p>')+
    '<div class="debut-starters">'+starters.map(([label],i)=>'<button data-action="line" data-index="'+i+'">'+label+'</button>').join('')+'</div>'+
    uiString('<p class="note">이 편지는 따로 만들어요. 닫기 전에 링크를 복사해 두세요.</p></section>');
  const listen='<section id="debutMusic" hidden>'+heading(2,uiString('편지와 함께 들을 노래를 골라요.'))+
    uiString('<p class="note">노래를 누르면 음악이 흐르고 커버가 함께 정해져요.</p>')+
    '<div class="debut-picks">'+picks.map((t,i)=>'<button data-action="listen" data-pick="'+i+'"><img src="'+(media.thumbs||media.photos)[t.photo]+'" alt=""><i></i><span><small>'+moodLabels()[t.mood]+'</small><strong>'+esc(t.track)+'</strong></span></button>').join('')+'</div>'+
    uiString('<div class="debut-select"><button data-action="sample" id="sampleChoice" aria-label="재생"></button>')+
    uiString('<select id="debutSong" aria-label="전체 음악에서 고르기">')+musicList.map(t=>'<option value="'+t.song+'">'+esc(t.track+' · '+t.genre)+'</option>').join('')+'</select></div></section>';
  const send='<section id="debutSend" hidden>'+heading(3,uiString('봉투를 열어 보고 링크를 보내세요.'))+
    uiString('<div id="debutView"></div><p class="note">카카오톡 대화창에 링크를 붙여넣고 전송하세요. 이름과 글은 링크에 담겨 누구나 읽을 수 있어요.</p>')+
    uiString('<input readonly id="debutLink" hidden aria-label="음악 엽서 링크" dir="ltr">')+
    '<div class="debut-extra"><button data-action="saveCard" id="saveCard">'+icon('download')+uiString('음악 엽서 저장</button>')+
    (navigator.share?'<button data-action="shareCard" id="shareCard">'+icon('share')+uiString('공유하기</button>'):'')+'</div></section>';
  const foot='<p id="debutInfo" role="status" class="note"></p><div class="debut-footer">'+
    '<button id="debutBack" class="light" data-action="back">'+icon('arrowLeft')+uiString('이전</button>')+
    '<button id="debutNext" class="primary" data-action="next"></button></div>';
  function cleanup(){
    closed=true;ticket++;clips.pause();clips.removeAttribute('src');clips.load();
    document.removeEventListener('visibilitychange',pause);
    window.removeEventListener('message',fromGift);
  }
  function pause(){if(document.hidden)clips.pause()}
  function fromGift(e){
    if(e.source===$('debutFrame')?.contentWindow&&e.data==='recordletter:close')go(1);
  }
  showDialog(uiString('첫 편지 따라 하기'),header+write+listen+send+foot,'debut',handle,cleanup);
  const to=$('debutTo'),from=$('debutFrom'),message=$('debutText'),info=$('debutInfo'),url=$('debutLink');
  const next=$('debutNext'),select=$('debutSong'),screen=$('debutView');
  let exported='';
  function refreshAudio(){
    if(closed)return;
    select.value=selected.song;
    for(const b of $$('[data-pick]',modalBody)){
      const chosen=picks[+b.dataset.pick]===selected;
      b.setAttribute('aria-pressed',String(chosen));
      b.querySelector('i').innerHTML=icon(chosen&&!clips.paused?'pause':'play');
    }
    $('sampleChoice').innerHTML=icon(clips.paused?'play':'pause');
    $('sampleChoice').setAttribute('aria-label',clips.paused?uiString('재생'):uiString('일시 정지'));
  }
  function audition(t){
    info.textContent='';
    if(t===selected&&!clips.paused){clips.pause();return}
    selected=t;
    if(clips.dataset.song!==t.song){
      clips.src=media.music[t.song];clips.dataset.song=t.song;
    }
    refreshAudio();
    clips.play().catch(e=>{if(!closed&&step===1&&selected===t&&e.name!=='AbortError')info.textContent=uiString('음악을 불러오지 못했어요. 연결을 확인해 주세요.')});
  }
  function go(n){
    step=n;ticket++;clips.pause();
    exported='';screen.replaceChildren();url.value='';url.hidden=true;info.textContent='';
    ['debutWrite','debutMusic','debutSend'].forEach((id,i)=>$(id).hidden=i!==n);
    $$('.debut-steps span').forEach((b,i)=>b.setAttribute('aria-current',i===n?'step':'false'));
    $('debutBack').hidden=n===0;
    next.disabled=false;
    next.innerHTML=n===2?icon('copy')+uiString('링크 복사'):labels[n+1]+icon('chevron');
    if(n===1)refreshAudio();
    modalBody.scrollTop=0;
    if(n===2)preview(ticket);
  }
  async function preview(id){
    const example=defaults(),t=selected;
    const s={...example,...applyTheme(example,t),to:to.value.trim()||uiString('너에게'),from:from.value.trim()||uiString('나'),
      message:message.value.trim(),title:t.track,caption:uiString('너에게 들려주고 싶은 노래'),cinema:true,
      envelope:{color:[2,1,3,0][t.mood],seal:[3,1,2,0][t.mood],note:uiString('이 노래를 들으면 네가 생각나.')}};
    const buttons=[next,$('saveCard'),$('shareCard')].filter(Boolean);
    for(const b of buttons)b.disabled=true;
    screen.textContent=uiString('편지를 준비하고 있어요…');
    try{
      const link=await buildLetterLink(s);
      if(closed||ticket!==id)return;
      url.value=link;next.disabled=false;
      if($('shareCard'))$('shareCard').disabled=false;
      const html=await tutorialCard(s);
      if(closed||ticket!==id)return;
      exported=html;
      const frame=document.createElement('iframe');
      frame.id='debutFrame';frame.title=uiString('받는 화면 미리보기');frame.setAttribute('sandbox','allow-scripts');frame.srcdoc=html;
      screen.replaceChildren(frame);
      $('saveCard').disabled=false;
    }catch{
      if(!closed&&ticket===id)screen.textContent=uiString('미리보기를 열지 못했어요. 연결을 확인하고 이전 단계에서 다시 시도하세요.');
    }
  }
  async function handle(a,b){
    if(a==='line'){
      if(!message.value.trim()||starters.some(row=>row[1]===message.value))message.value=starters[+b.dataset.index][1];
      else{
        const more=message.value+'\n'+starters[+b.dataset.index][1];
        if(more.length>140){info.textContent=uiString('140자 안에 담아 주세요.');return}
        message.value=more;
      }
      info.textContent='';message.focus();return;
    }
    if(a==='back'){go(step-1);return}
    if(a==='listen')audition(picks[+b.dataset.pick]);
    if(a==='sample')audition(selected);
    if(a==='saveCard'&&exported)download(new Blob([exported],{type:'text/html;charset=utf-8'}),filename(selected.track)+' - Record Letter.html');
    if(a==='shareCard'&&url.value){await shareLetterURL(url.value,info);return}
    if(a!=='next')return;
    if(step===0&&!message.value.trim()){info.textContent=uiString('편지를 한 줄 쓰거나 아래 문구를 골라 주세요.');message.focus();return}
    if(step!==2){go(step+1);return}
    if(!url.value)return;
    const id=ticket;
    url.hidden=false;
    const copied=await copyField(url,info,uiString('복사했어요. 카카오톡 대화창에 붙여넣어 주세요.'),uiString('주소를 직접 선택해 복사해 주세요.'));
    if(closed||id!==ticket)return;
    if(copied){dismissInvitation();url.hidden=true;next.innerHTML=icon('check')+uiString('다시 복사')}
    info.scrollIntoView({block:'nearest'});
  }
  message.oninput=()=>info.textContent='';
  url.onfocus=()=>url.select();
  select.onchange=()=>audition(soundtrack(select.value));
  clips.onplay=clips.onpause=clips.onended=refreshAudio;
  document.addEventListener('visibilitychange',pause);
  window.addEventListener('message',fromGift);
  go(0);
}


let activeTab='cover', side='a', customImage=null;
const modal=$('dialog'), modalBody=$('dialogBody');
let disposeDialog=null, modalLocked=false, panelCallback=null;
function cleanPanel(){
  const fn=disposeDialog;
  disposeDialog=null; panelCallback=null;
  fn?.();
  modalBody.inert=false;modalBody.removeAttribute('aria-busy');
  modalBody.replaceChildren();
}
function showDialog(title,html,kind='',callback=null,dispose=null){
  if(modalLocked)return;
  cleanPanel();
  $('dialogTitle').textContent=title;
  modal.className=kind;
  modalBody.innerHTML=html;
  for(const button of modalBody.querySelectorAll('#filmApply,#toneApply,#mixApply,[data-action=applyStickers],[data-action=useStamp]'))bindGestureConfirm(button);
  panelCallback=callback;disposeDialog=dispose;
  if(!modal.open)modal.showModal();
  drawIcons(modalBody);
  modalBody.scrollTop=0;
  modal.querySelector('[data-do="close"]').focus({preventScroll:true});
}
function closeDialog(){
  if(modalLocked)return;
  modal.close();cleanPanel();
}
function lockDialog(value){
  modalLocked=value;
  modal.querySelector('[data-do="close"]').disabled=value;
}
function choice(id,key,items){
  const area=$(id);
  area.innerHTML=items.map(([value,label,inside,style])=>'<button data-key="'+key+'" data-value="'+value+'" title="'+esc(label)+'" aria-label="'+esc(label)+'" style="'+(style||'')+'">'+(inside||esc(label))+'</button>').join('');
}
function renderOptions(){
  const grid=$('photos');
  grid.replaceChildren();customImage=null;
  for(const t of themes){
    const btn=document.createElement('button');
    btn.className='shot';btn.title=t.name;btn.dataset.photo=t.photo;
    btn.setAttribute('aria-label',t.name);
    btn.innerHTML='<img alt="">'+icon('check');
    btn.firstChild.src=(media.thumbs||media.photos)[t.photo];grid.append(btn);
  }
  choice('fonts','font',fonts.map(([k,l,f])=>[k,l,'<span style="font-family:'+f+'">Aa</span>']));
  choice('ink','ink',inks.map(([l,c])=>[c,l,' ','background:'+c]));
  $$('#ink button').forEach(b=>b.className='dot');
  choice('colors','disc',vinyls.map(([n,c,center],i)=>[i,n,'<i aria-hidden="true"></i>','--sw:'+c+';--center:'+center]));
  $$('#colors button').forEach(b=>b.className='swatch');
  choice('layouts','layout',coverLooks().map(([key,name])=>[key,name]));
  choice('positions','position',[['top',uiString('위')],['middle',uiString('가운데')],['bottom',uiString('아래')]]);
  choice('papers','paper',papers.map(([n,bg,ink],i)=>[i,n,icon('check'),'background:'+bg+';color:'+ink]));
  $$('#papers button').forEach(b=>b.className='paper');
  choice('letterFonts','letterFont',[['serif',uiString('명조')],['sans',uiString('고딕')],['pen',uiString('손글씨')]]);
}
function refreshFields(){
  const s=state();
  $('studio').style.setProperty('--album-tone',s.photo==='custom'?'#efe9e0':artwork(s.photo).bg);
  if(customImage!==s.customPhoto) {
    customImage=s.customPhoto;
    document.querySelector('.shot.custom')?.remove();
    if(customImage){
      const b=document.createElement('button');
      b.className='shot custom';b.dataset.photo='custom';b.setAttribute('aria-label',uiString('내 사진'));
      b.innerHTML='<img alt="">'+icon('check');b.firstChild.src=customImage;
      $('photos').append(b);
    }
  }
  for(const b of $$('[data-photo]'))b.setAttribute('aria-pressed',String(b.dataset.photo===s.photo));
  for(const b of $$('[data-key]')){
    const {key,value}=b.dataset;
    b.setAttribute('aria-pressed',String(String(s[key])===value));
    if(key==='position')b.disabled=s.layout==='instant';
  }
  for(const input of $$('[data-field]')){
    const newValue=s[input.dataset.field];
    if(input.type==='checkbox')input.checked=newValue;
    else if(input.value!==newValue)input.value=newValue;
  }
  $('titleCount').textContent=s.title.length+' / 36';
  $('mixPhotos').setAttribute('aria-pressed',String(s.photo==='collage'));
  $('wrapLetter').setAttribute('aria-pressed',String(!!s.envelope));
  $('captionCount').textContent=s.caption.length+' / 48';
  $('letterCount').textContent=s.message.length+' / 360';
  $('cinemaSwitch').checked=!!s.cinema;
  $('codaState').textContent=s.coda?clock(Math.max(1,Math.round(s.coda.duration))):uiString('15초');
  $('codaStart').setAttribute('aria-pressed',String(!!s.coda));
  reelEntry(s);
  $('setCues').disabled=!s.message.trim();
  $('verseStart').disabled=!s.message.trim();
  $('setCues').setAttribute('aria-pressed',String(!!s.cues));
  $('cueState').textContent=s.cues?.length?uiString('직접 맞춤'):s.cues?uiString('자동'):uiString('꺼짐');
  $('stampLabel').textContent=s.stampArt?.length?uiString('손그림 우표 붙이기'):uiString('사진 우표 붙이기');
  $('discName').textContent=vinyls[s.disc][0];
  $('stickerCount').hidden=!s.stickers?.length;
  $('stickerCount').textContent=s.stickers?.length||'';
  document.querySelector('[data-do=undo]').disabled=!model.canUndo;
  document.querySelector('[data-do=redo]').disabled=!model.canRedo;
  document.querySelector('[data-do=match]').disabled=s.song==='custom';
}
function miniature(){
  if(window.innerWidth>820)return;
  const c=$('mini'),g=c.getContext('2d');
  g.clearRect(0,0,248,160);g.imageSmoothingQuality='high';
  g.drawImage($('disc'),93,3,154,154);
  g.drawImage($('shine'),93,3,154,154);
  g.drawImage($(side==='a'?'cover':'letter'),0,0,160,160);
  $('whichFace').textContent=side==='a'?uiString('앞면 보기'):uiString('뒷면 보기');
}
function showSide(value){
  side=value;
  $('deck').dataset.side=side;
  for(const b of $$('[data-side]',document.querySelector('.sides')))b.setAttribute('aria-pressed',String(side===b.dataset.side));
  $('sleeve').setAttribute('aria-label',side==='a'?uiString('뒤집어서 편지 보기'):uiString('뒤집어서 커버 보기'));
  miniature();
}
function switchTab(tab,focus=false,reset=true){
  activeTab=tab;
  $$('.tabs button').forEach(b=>{
    const current=tab===b.dataset.tab;
    b.setAttribute('aria-selected',String(current));b.tabIndex=current?0:-1;
    $('panel-'+b.dataset.tab).hidden=!current;
    if(current&&focus)b.focus();
  });
  if(reset)$('panels').scrollTop=0;
  if(tab!=='music')showSide(tab==='cover'?'a':'b');
  if(reset && narrowScreen.matches && scrollY>sheetTop()-15)moveSheet(true,false);
}
function flipTo(next){
  if(activeTab==='music')showSide(next);
  else switchTab(next==='a'?'cover':'letter');
}
function refresh(){
  refreshFields();repaint();renderCustom();loadTrack();ensurePrintFonts(state());
}
function edited(){
  refresh();queueDraft();
}
function change(fields,key=''){
  if(fields.cinema&&!state().envelope&&!fields.envelope)fields={...fields,envelope:{color:0,seal:0,note:''}};
  if(fields.envelope===null&&state().cinema)fields={...fields,cinema:false};
  if(fields.song&&fields.song!=='mix'&&state().tape)fields={...fields,tape:null};
  if(state().tone&&fields.tone===undefined&&['song','segment','customSound','tape'].some(k=>k in fields&&fields[k]!==state()[k]))fields={...fields,tone:null};
  if(state().cues&&fields.cues===undefined&&['message','song','segment','customSound','tape'].some(k=>k in fields&&fields[k]!==state()[k])){
    fields={...fields,cues:(fields.message??state().message).trim()?[]:null};
  }
  if(!model.update(fields,key))return;
  edited();
}
function revert(forward=false){
  const playing=!player.paused;
  if(forward?model.redo():model.undo()){edited();if(playing&&player.paused)startPlay()}
}
let drawBag=[];
function shuffle(){
  if(!drawBag.length)drawBag=themes.filter(t=>t.photo!==state().photo);
  let choices=drawBag.filter(t=>t.photo!==state().photo);
  if(!choices.length)choices=themes.filter(t=>t.photo!==state().photo);
  const t=choices[Math.floor(Math.random()*choices.length)];
  drawBag=drawBag.filter(other=>other!==t);
  const playing=!player.paused;
  change(applyTheme(state(),t));showSide('a');
  if(playing)startPlay();
  toast(t.name+' · '+t.track);
}
const actions={
  jumpVoice:()=>{$('voiceTools').scrollIntoView({block:'center'});document.querySelector('#voiceTools button').focus({preventScroll:true})},
  tutorial:()=>firstLetter(),skipInvite:()=>dismissInvitation(),
  hearts:()=>heartStart(),memories:()=>memoryBook(),coda:()=>recordVoice(true),capsule:()=>exportOptions('capsule'),
  prints:()=>printShop(),tools:()=>openTools(),weather:()=>weatherStudio(),film:()=>filmStudio(),
  looks:()=>looksStudio(),
  press:()=>pressStudio(),
  tone:()=>toneStudio(),
  tape:()=>makeTape(),
  listen:()=>listeningRoom(),
  collage:()=>collageStudio(),
  cues:()=>cueStudio(),
  verse:()=>exportOptions('verse'),
  inbox:()=>openInbox(),sent:()=>sentDesk(),
  wrap:()=>openPacking(),wrapExport:()=>openPacking('gift'),wrapLink:()=>openPacking('link'),
  stickers:()=>stickerStudio(),
  write:()=>writeLetter(),stamp:()=>stampStudio(),
  offline:()=>prepareOffline(),
  trim:()=>trimSong(),untrim:()=>change({segment:null}),
  menu:()=>studioMenu(),updates:()=>updates(),support:()=>supportOptions(),
  editions:()=>chooseEdition(),
  return:()=>window.scrollTo({top:0,behavior:animates()?'smooth':'instant'}),
  camera:()=>$('cameraPhoto').click(),
  'project-save':()=>saveProject(),'project-open':()=>$('projectFile').click(),
  close:closeDialog, play:togglePlay, prev:()=>navigateTrack(-1), next:()=>navigateTrack(1),
  mute:setMute, repeat:()=>{player.loop=!player.loop;document.querySelector('[data-do=repeat]').setAttribute('aria-pressed',String(player.loop));toast(player.loop?uiString('한 곡 반복 켜짐'):uiString('한 곡 반복 꺼짐'))},
  flip:()=>flipTo(side==='a'?'b':'a'), undo:()=>revert(), redo:()=>revert(true), shuffle,
  music:()=>{switchTab('music');$('musicShelf').scrollIntoView({block:'start',behavior:'instant'})},
  match:()=>{if(state().song!=='custom'){change(applyTheme(state(),soundtrack(state().tape?.parts[0][0]||state().song),false));showSide('a');toast(uiString('곡에 어울리는 커버를 적용했어요.'))}},
  library:()=>openShelf(),keep:()=>saveRecord(),export:()=>exportOptions(),help:()=>help(),
  preview:()=>previewGift(),photo:()=>$('uploadPhoto').click(),sound:()=>$('uploadMusic').click(),
  adjust:()=>adjust(),lettering:()=>designTitle(),voice:()=>recordVoice(),prompts:()=>phrases()
};
async function clicked(event){
  const b=event.target.closest('button');
  if(!b||b.disabled)return;
  const d=b.dataset;
  if(d.do){await actions[d.do]?.();return}
  if(modal.open){if(d.action)await panelCallback?.(d.action,b);return}
  if(d.side)flipTo(d.side);
  if(d.tab){
    const repeated=d.tab===activeTab;
    switchTab(d.tab);
    if(narrowScreen.matches)visitPanel(repeated);
  }
  if(d.photo) {
    if(state().photo!==d.photo)change({photo:d.photo,crop:defaultCrop()});
    showSide('a');
  }
  if(d.song)chooseSong(d.song);
  if(d.key){
    const value=typeof state()[d.key]==='number'?Number(d.value):d.value;
    const fields={[d.key]:value};
    if(d.key==='position')fields.lettering={...state().lettering,x:0,y:0};
    change(fields);
    showSide(activeTab==='letter'?'b':'a');
  }
}
function keyboard(event) {
  if(modal.open||event.defaultPrevented||event.isComposing)return;
  const form=event.target.matches('input,textarea,select,[contenteditable="true"]');
  const key=event.key.toLowerCase();
  if((event.ctrlKey||event.metaKey)&&key==='s'){event.preventDefault();Promise.resolve(actions.keep()).catch(onError);return}
  if(form)return;
  if((event.ctrlKey||event.metaKey)&&['y','z'].includes(key)){event.preventDefault();revert(event.shiftKey||key==='y');return}
  if(event.target.matches('[role=tab]')&&['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){
    const choices=['cover','music','letter'], dir=event.key==='ArrowLeft'?-1:1;
    event.preventDefault();
    switchTab(choices[event.key==='Home'?0:event.key==='End'?2:(choices.indexOf(activeTab)+dir+3)%3],true);return;
  }
  if(event.target.closest('button,summary,a'))return;
  if(event.code==='Space'){event.preventDefault();if(!event.repeat)togglePlay()}
  if(!event.metaKey&&!event.ctrlKey&&!event.altKey&&key==='f')actions.flip();
}
function initEvents(){
  const focusAlbum=new IntersectionObserver(([entry])=>{
    const collapse=!entry.isIntersecting&&entry.boundingClientRect.bottom<90;
    document.querySelector('.mast').classList.toggle('condensed',collapse);
    if(collapse)miniature();
  },{rootMargin:'-75px 0px 0px'});
  focusAlbum.observe($('deck'));
  initDialog();
  document.addEventListener('keydown',keyboard);
  $$('[data-field]').forEach(field=>{
    const key=field.dataset.field;
    field.addEventListener('input',()=>{
      if(field.type==='date' && (!field.value||!field.validity.valid))return;
      change({[key]:field.type==='checkbox'?field.checked:field.value},field.type==='checkbox'?'':key);
      showSide(activeTab==='letter'?'b':'a');
    });
    if(field.type==='date')field.addEventListener('blur',()=>{field.value=state().date});
  });
}
function initDialog(){
  fitDialogKeyboard();
  document.addEventListener('click',event=>clicked(event).catch(onError));
  modal.addEventListener('cancel',e=>{e.preventDefault();closeDialog()});
  modal.addEventListener('click',event=>{
    if(event.target!==modal)return;
    const r=modal.getBoundingClientRect();
    if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)closeDialog();
  });
}
function readyFonts(s){
  return Promise.allSettled([...Array.from(document.fonts).map(f=>f.load()),ensurePrintFonts(s)]);
}
let expandedFonts=null;
function ensurePrintFonts(s){
  if(!media.fullFonts||expandedFonts)return expandedFonts;
  const text=[s.to,s.from,s.message,s.title,s.caption,s.press?.[2],...(s.reel?.frames||[]).map(row=>row[1])].join('');
  if(!Array.from(text).some(ch=>/[가-힣]/.test(ch)&&!media.glyphs.includes(ch)))return;
  expandedFonts=Promise.allSettled(media.fullFonts.map(async ([family,url,weight])=>{
    const f=new FontFace(family,'url("'+url+'")',{weight,display:'swap'});
    await f.load();
    document.fonts.add(f);
  })).then(()=>{if(drawnState)repaint(true)});
  return expandedFonts;
}
async function boot(){
  initLanguage();
  window.addEventListener('hashchange',async ()=>{
    if(document.documentElement.dataset.view==='letter'||location.hash==='#bloom'||/^#rl[12]=/.test(location.hash)){
      if(db&&draftTimer)await flushDraft();
      location.reload();
    }
  });
  if(document.documentElement.dataset.view==='letter'){
    initDialog();
    return receiveLetter();
  }
  drawIcons();renderOptions();initDesk();
  document.documentElement.style.setProperty('--grain','url('+grain().toDataURL()+')');
  const fontsReady=readyFonts(state());
  initAudio();initEvents();initPhoneControls();switchTab('cover');
  refreshFields();
  const old=await openStorage();
  if(old)model.reset(old);
  else initialRecord=state();
  await Promise.all([fontsReady,ensurePrintFonts(state())]);
  refresh();
  await rendered();
  initFiles();
  document.documentElement.dataset.ready='true';
  offerTutorial(!old&&!metadata.length);
}
boot().catch(onError);

})();