// INX Whale Tracker Data
// Source: Etherscan V2 — Auto-refreshed every 6h via GitHub Actions
// Whale threshold: 100,000 INX | Last 24h window

const WHALE_LAST_UPDATED      = "December 25, 2026 at 12:56 PM UTC";
const WHALE_THRESHOLD         = 100000;
const WHALE_TRANSFERS_SCANNED = 154;
const WHALE_TOTAL_VOLUME      = 4568249;
const WHALE_BIGGEST_SINGLE    = 413677;

const WHALE_TRANSFERS = [
    { hash: "0x594306fba636744c6db35b8d14ad8974e698b9c7be848d26bb2afb94c9fd2fe6", ts: 1798200383, from: "0x4c654d89e95a3fc24d9dd51f4dc85c0cdc5761e2", to: "0xd2dd7b597fd2435b6db61ddf48544fd931e6869f", amount: 356539, block: 26707267, type: "transfer" },
    { hash: "0x171e615d942bf9d249d6252bfbd9a92e7019612c3f3acda88676be8c85fb0037", ts: 1798190147, from: "0x4c654d89e95a3fc24d9dd51f4dc85c0cdc5761e2", to: "0x2b2477745137d7d9bd445950d413975af844b274", amount: 195778, block: 26706423, type: "transfer" },
    { hash: "0x6323c1098e560052b0447b7bf6dd040e69dc509fc8460444bc555b659396efc8", ts: 1798172555, from: "0x8ca0a5d199f81775fc19da348828f2dc872eab44", to: "0x000000000004444c5dc75cb358380d2e3de08a90", amount: 155269, block: 26704968, type: "sell" },
    { hash: "0x8f727df6723dd0e931cf0c7a900ad5f555579d2c72796dcec756402fe7c3b327", ts: 1798157831, from: "0xe29bbf09fae143386e1beb340be522a84526d0f6", to: "0x051a038f87d765334405f2c0b64efa7e5a625d4f", amount: 251507, block: 26703753, type: "transfer" },
    { hash: "0xff90d37b739cc349e526a28cf89bea1467108e26815bdd9868ef320d0dc83c0e", ts: 1798153403, from: "0x295fc34f1742c4e8bd1bfeb3711be567919fa72d", to: "0x000000000004444c5dc75cb358380d2e3de08a90", amount: 152522, block: 26703388, type: "sell" },
    { hash: "0xbc2df769671811614985fd3de301a97637922ff091bf5ece7fd993915859831c", ts: 1798150595, from: "0x000000000004444c5dc75cb358380d2e3de08a90", to: "0x295fc34f1742c4e8bd1bfeb3711be567919fa72d", amount: 124187, block: 26703155, type: "buy" },
    { hash: "0x75ec56b4d7be4ff238f228dc34307bfcce553df509d35350565a161308e3e636", ts: 1798140251, from: "0x000000000004444c5dc75cb358380d2e3de08a90", to: "0xe41698520e4817b55c1841859a36847d50f0c82f", amount: 183633, block: 26702296, type: "buy" },
    { hash: "0xdb1f7b6ccc6c2afbda3103096bbfce60d9a76a23845097b775ff6e0fcb104dc0", ts: 1798138079, from: "0x58edf78281334335effa23101bbe3371b6a36a51", to: "0x7b1d11818c42c0b37306e7d8bb8879fd323a81b1", amount: 127612, block: 26702117, type: "transfer" },
    { hash: "0x769d2ee959df71601077d186c8cd8c08a6403a59b992c01dbe6c879a0d685122", ts: 1798138067, from: "0x58edf78281334335effa23101bbe3371b6a36a51", to: "0xd862cdcfeb856c32b3c4f7563f4811d8ddfd42e2", amount: 138950, block: 26702116, type: "transfer" },
    { hash: "0x06fba8d47954926069a08ac8e6ca963e64b17f1b7fdfab6e1699400d7b4a84f6", ts: 1798138055, from: "0x7b1d11818c42c0b37306e7d8bb8879fd323a81b1", to: "0x000000000004444c5dc75cb358380d2e3de08a90", amount: 127610, block: 26702115, type: "sell" },
    { hash: "0x2a81c60c6c1d2cf6ee13a87a06555b84dc96e8d88cd6a8fb745d9d18d854a873", ts: 1798138043, from: "0xd862cdcfeb856c32b3c4f7563f4811d8ddfd42e2", to: "0x000000000004444c5dc75cb358380d2e3de08a90", amount: 138950, block: 26702114, type: "sell" },
    { hash: "0xc19d40b80bd047e70a687756fe4705ab22ca879cea1702c0cab4697c6375d872", ts: 1798138031, from: "0x51c72848c68a965f66fa7a88855f9f7784502a7f", to: "0x000000000004444c5dc75cb358380d2e3de08a90", amount: 413677, block: 26702113, type: "sell" },
    { hash: "0xe2afdaccaa71989c3001319baab4f5bca481aff396542cd95a1a238b6c55512a", ts: 1798137347, from: "0x8ca0a5d199f81775fc19da348828f2dc872eab44", to: "0x000000000004444c5dc75cb358380d2e3de08a90", amount: 152963, block: 26702056, type: "sell" },
    { hash: "0xc36b2db97857bd3f953650fee38a4b59f9074c5aceddf32cccf08d9777fced28", ts: 1798136219, from: "0x0dcfbef3099ee33265f8dd7f21ac7f72db9dc995", to: "0x000000000004444c5dc75cb358380d2e3de08a90", amount: 152249, block: 26701963, type: "sell" },
    { hash: "0xa6c6b9f065ce89a705bb9db842475b0acc37470f4f3cd128fd5163aa29ba281f", ts: 1798135739, from: "0x51c72848c68a965f66fa7a88855f9f7784502a7f", to: "0x000000000004444c5dc75cb358380d2e3de08a90", amount: 131727, block: 26701923, type: "sell" },
    { hash: "0x8c847acbd823b04a339f373cde0e678857182daeff0304b458058bb9c8b7a747", ts: 1798134023, from: "0x000000000004444c5dc75cb358380d2e3de08a90", to: "0x8ca0a5d199f81775fc19da348828f2dc872eab44", amount: 133029, block: 26701782, type: "buy" },
    { hash: "0x5ef459665fa41a2dc0f418f9492e3d1c1f2eb08e5c6ef0c8420e5cf0b3b8c11f", ts: 1798132895, from: "0x51c72848c68a965f66fa7a88855f9f7784502a7f", to: "0x000000000004444c5dc75cb358380d2e3de08a90", amount: 338413, block: 26701690, type: "sell" },
    { hash: "0x1e06e519306f255084b961a21c251215eef2742e3e57379c50bbfa6ed421a389", ts: 1798125491, from: "0x295fc34f1742c4e8bd1bfeb3711be567919fa72d", to: "0x000000000004444c5dc75cb358380d2e3de08a90", amount: 149858, block: 26701078, type: "sell" },
    { hash: "0x092b040d3a3d81f513075b8e5da791f135cd2140df65c75138b7a09ed0bc3201", ts: 1798125383, from: "0x8ca0a5d199f81775fc19da348828f2dc872eab44", to: "0x000000000004444c5dc75cb358380d2e3de08a90", amount: 149387, block: 26701069, type: "sell" },
    { hash: "0x8fd60fed7210cd21eb8a3cfbc47991e0d25d68eb4fb06bc8e9d298a6768b4336", ts: 1798123955, from: "0x000000000004444c5dc75cb358380d2e3de08a90", to: "0x8ca0a5d199f81775fc19da348828f2dc872eab44", amount: 149985, block: 26700952, type: "buy" },
    { hash: "0x94ec9a5ad3488412e2718fd881c8f557f06a089220730e7a6d60d9b821f6be8a", ts: 1798123631, from: "0x000000000004444c5dc75cb358380d2e3de08a90", to: "0x95ef63fe9acc3e0bd5a44f4cd878ba730d93365f", amount: 143646, block: 26700925, type: "buy" },
    { hash: "0xc2d2bc7e07f855e83f88a0236ac9b3c2bade785882eceb9ed8a98fc659443567", ts: 1798122839, from: "0x5618ec2a0accfe92ea6c2b77676dee7342225797", to: "0x000000000004444c5dc75cb358380d2e3de08a90", amount: 103290, block: 26700859, type: "sell" },
    { hash: "0x3e345ffcde342b6d1f89b3d5b4b87932e6f0d7f1623c8c62ccd336f511e90073", ts: 1798122599, from: "0x000000000004444c5dc75cb358380d2e3de08a90", to: "0x8ca0a5d199f81775fc19da348828f2dc872eab44", amount: 150897, block: 26700839, type: "buy" },
    { hash: "0x7458920eacf509f46a2b046ef1f29e1ac10ae943bd67d66f9ce827cbc0a009a0", ts: 1798122575, from: "0x000000000004444c5dc75cb358380d2e3de08a90", to: "0x0dcfbef3099ee33265f8dd7f21ac7f72db9dc995", amount: 151379, block: 26700837, type: "buy" },
    { hash: "0xfc16e4011d3d81d5aff84cbe67f90be889e2a352e1a49a179392c7c4ef97728f", ts: 1798122059, from: "0x000000000004444c5dc75cb358380d2e3de08a90", to: "0x95ef63fe9acc3e0bd5a44f4cd878ba730d93365f", amount: 142713, block: 26700794, type: "buy" },
    { hash: "0xebac1a8a0bb1840517fc1470ba8bd4df1d78b642c4c0ab3328a1851585847bd5", ts: 1798118159, from: "0x000000000004444c5dc75cb358380d2e3de08a90", to: "0x295fc34f1742c4e8bd1bfeb3711be567919fa72d", amount: 152479, block: 26700470, type: "buy" }
];

const WHALE_ACCUMULATORS = [
    { wallet: "0xd2dd7b597fd2435b6db61ddf48544fd931e6869f", net: 356539, received: 356539, sent: 0, txs: 1 },
    { wallet: "0x95ef63fe9acc3e0bd5a44f4cd878ba730d93365f", net: 286359, received: 286359, sent: 0, txs: 2 },
    { wallet: "0x051a038f87d765334405f2c0b64efa7e5a625d4f", net: 251507, received: 251507, sent: 0, txs: 1 },
    { wallet: "0x2b2477745137d7d9bd445950d413975af844b274", net: 195778, received: 195778, sent: 0, txs: 1 },
    { wallet: "0x5618ec2a0accfe92ea6c2b77676dee7342225797", net: 144375, received: 1062105, sent: 917730, txs: 39 },
    { wallet: "0xe96ea5fa60fa8cc01e55ad670a63ff6dc38b09df", net: 82192, received: 82192, sent: 0, txs: 1 },
    { wallet: "0x45856439f71fd12ceb99d186b5544b2da7b5de30", net: 69863, received: 69863, sent: 0, txs: 1 },
    { wallet: "0xdb2bd65155a631c990dbccd2a095039c6f0e10d9", net: 65753, received: 65753, sent: 0, txs: 1 },
    { wallet: "0x2d3ad81db81a9c83688e63f97b5da9b931275ced", net: 49315, received: 49315, sent: 0, txs: 1 },
    { wallet: "0x0d0707963952f2fba59dd06f2b425ace40b492fe", net: 46178, received: 46178, sent: 0, txs: 1 },
    { wallet: "0x7cf626900639615d37676002acefa59630031669", net: 35616, received: 35616, sent: 0, txs: 2 },
    { wallet: "0x005f9baf886ee6ef143d063bf025df5faf1facac", net: 27397, received: 27397, sent: 0, txs: 1 },
    { wallet: "0xdb7447930892f9b58be64a511da4d0452b5f7a30", net: 6575, received: 6575, sent: 0, txs: 1 },
    { wallet: "0x6f3f1c8909123a22e94d87f8efb373817bd05b4f", net: 5479, received: 5479, sent: 0, txs: 1 },
    { wallet: "0xf631bebca82f2998c7ed085675a43a48c4bbb9fb", net: 5479, received: 5479, sent: 0, txs: 1 },
    { wallet: "0xc9f43acbb44f3631c8edc8d347227a0b98bca707", net: 5146, received: 5146, sent: 0, txs: 1 },
    { wallet: "0x29b71fd85d1148098e7400b23880cafbaf19342f", net: 4658, received: 4658, sent: 0, txs: 1 },
    { wallet: "0x311f520e51b3f5a6354d4e620443edb7ad59e996", net: 3699, received: 3699, sent: 0, txs: 1 },
    { wallet: "0x80d9dbcc168f36324507fd355530e692a20deb86", net: 3288, received: 3288, sent: 0, txs: 1 },
    { wallet: "0x26e74d15a5c6d6f89a2e9d8cc2da3260f953c95b", net: 1781, received: 1781, sent: 0, txs: 1 },
    { wallet: "0x23b59cf3e07c9cf1b5fd9a450ced9c9d67835588", net: 1604, received: 1604, sent: 0, txs: 1 },
    { wallet: "0xde2b49aa480dd2eaf663a59426ee43f37e72a1a4", net: 1096, received: 1096, sent: 0, txs: 1 },
    { wallet: "0xcc282e2004428939ee5149a9e7872f0b4d5d5ec7", net: 1005, received: 1005, sent: 0, txs: 1 },
    { wallet: "0x9f54e12331cc17d0082a333c2fa9e5f3c26c048a", net: 972, received: 972, sent: 0, txs: 1 },
    { wallet: "0x9e95a7b56d70cb5619a2811ecd79d2c190ae70a7", net: 822, received: 822, sent: 0, txs: 1 },
    { wallet: "0xde93720d9e834a3f786839bc327746df8c1f3727", net: 822, received: 822, sent: 0, txs: 1 },
    { wallet: "0x3c9108700724d9d96cff2ac8979d6ad2a8d469ae", net: 548, received: 548, sent: 0, txs: 1 },
    { wallet: "0xe7ff8186307f7781bce361dbe7245e1330550c52", net: 411, received: 411, sent: 0, txs: 1 },
    { wallet: "0xd32c062c12c2d10bec0187dd334cc15e0367f9ac", net: 150, received: 150, sent: 0, txs: 2 },
    { wallet: "0x1b8574dd35db41fa8bce680bc7fd4f59edf89192", net: 137, received: 137, sent: 0, txs: 1 },
    { wallet: "0xd4ecca8f08ac6fadaed2cb141637c95ee4c74d43", net: 137, received: 137, sent: 0, txs: 1 },
    { wallet: "0x7b1d11818c42c0b37306e7d8bb8879fd323a81b1", net: 2, received: 127612, sent: 127610, txs: 2 },
    { wallet: "0x7764c8727dab012fce187df0736dab2b00ef691c", net: 0, received: 9863, sent: 9863, txs: 3 },
    { wallet: "0xdaffdcbca50c6c35505460db58c0fc29ca19534f", net: 0, received: 9863, sent: 9863, txs: 2 },
    { wallet: "0x66a9893cc07d91d95644aedd05d03f95e1dba8af", net: 0, received: 3350, sent: 3350, txs: 2 },
    { wallet: "0x006d0e0d006109f0020f3050000a713780b7b000", net: 0, received: 3350, sent: 3350, txs: 2 },
    { wallet: "0x1231deb6f5749ef6ce6943a275a1d3e7486f4eae", net: 0, received: 10405, sent: 10405, txs: 4 },
    { wallet: "0xd0d4d0c8a03029cb434868cadc81c9500a7f0468", net: 0, received: 10405, sent: 10405, txs: 4 },
    { wallet: "0xd7ac4973177c5b08a78e7d24a28c729cad408de7", net: 0, received: 3350, sent: 3350, txs: 2 },
    { wallet: "0x23617e59a5925b2a4bf75d73ff6711cd0b29de85", net: 0, received: 16827, sent: 16827, txs: 2 },
    { wallet: "0x129dc22323ba529362446676862ec70d6fce1bd6", net: 0, received: 16827, sent: 16827, txs: 2 },
    { wallet: "0x2f00007aa800286e002f7600a500cd924d00d359", net: 0, received: 2580, sent: 2580, txs: 2 },
    { wallet: "0xa3752af0d28549a04b2bb90c9fb5533d380c8ffa", net: 0, received: 2580, sent: 2580, txs: 2 },
    { wallet: "0x188b3a5e6c8d1a7e035e71b8cde1d89b514c1778", net: 0, received: 6575, sent: 6575, txs: 2 },
    { wallet: "0x7782cf9033832342c66e9a289a457ff0655c60af", net: 0, received: 65753, sent: 65753, txs: 2 },
    { wallet: "0xd862cdcfeb856c32b3c4f7563f4811d8ddfd42e2", net: 0, received: 138950, sent: 138950, txs: 2 },
    { wallet: "0xcaf0beadeaefc66fef60ac6526ab566d58c8647a", net: 0, received: 40440, sent: 40440, txs: 4 },
    { wallet: "0x82595fc9b72c0a3e5e0d4d83759cb3e56191befb", net: 0, received: 7055, sent: 7055, txs: 2 },
    { wallet: "0x2c73ff677a6297c70e8bd22f8e50e58f0e6e37af", net: 0, received: 7055, sent: 7055, txs: 2 },
    { wallet: "0x0729e2a4716d9f7dd17858d5d504426d228697f7", net: 0, received: 3790, sent: 3790, txs: 2 }
];

const WHALE_LABELS = {

};
