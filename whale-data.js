// INX Whale Tracker Data
// Source: Etherscan V2 — Auto-refreshed every 6h via GitHub Actions
// Whale threshold: 100,000 INX | Last 24h window

const WHALE_LAST_UPDATED      = "December 13, 2026 at 03:43 AM UTC";
const WHALE_THRESHOLD         = 100000;
const WHALE_TRANSFERS_SCANNED = 213;
const WHALE_TOTAL_VOLUME      = 3435121;
const WHALE_BIGGEST_SINGLE    = 339816;

const WHALE_TRANSFERS = [
    { hash: "0xc12b1ddb3eac0e85b4cadfb3025cde7e12d3b12936fa9103fe9a5fc84ee6ae88", ts: 1797128003, from: "0x000000000004444c5dc75cb358380d2e3de08a90", to: "0x0dcfbef3099ee33265f8dd7f21ac7f72db9dc995", amount: 155510, block: 26618266, type: "buy" },
    { hash: "0x2fc45dea1fc4a6eb132636653579fd244fb2486bcd5c97c3138e6526437c3f96", ts: 1797124835, from: "0x000000000004444c5dc75cb358380d2e3de08a90", to: "0x51c72848c68a965f66fa7a88855f9f7784502a7f", amount: 111366, block: 26618004, type: "buy" },
    { hash: "0xc21aa1ef6b6b7cea7bc0d9b11e832c5f59857f121db60fc19e81ddd8e9a5e0cc", ts: 1797122819, from: "0xc78974d8943d9bb43726c7e24bc762c740bc150c", to: "0x2d01fc265c78b1fafe1211616bae5951725fc8ed", amount: 109589, block: 26617837, type: "transfer" },
    { hash: "0xaa56bb91e6a62b4cba134812cbee9c57d99a393ee037c11bf1996d148bc93ddb", ts: 1797117251, from: "0x51c72848c68a965f66fa7a88855f9f7784502a7f", to: "0x000000000004444c5dc75cb358380d2e3de08a90", amount: 107221, block: 26617376, type: "sell" },
    { hash: "0x0f40ea4562498c906dbbd2cead66e24a27c52841bab7a3cea3021247fd42fe39", ts: 1797110675, from: "0xa3222357a0eccf60c73606170be6c99adecb59b3", to: "0xa6a6a9e08be79392699d9c7d9475663efed8e81f", amount: 100267, block: 26616829, type: "transfer" },
    { hash: "0x8ebe1ee46f7520ffaaff1bda8b6197414be05072b2312b9625ab5a2237c6b391", ts: 1797104063, from: "0x295fc34f1742c4e8bd1bfeb3711be567919fa72d", to: "0x000000000004444c5dc75cb358380d2e3de08a90", amount: 157101, block: 26616280, type: "sell" },
    { hash: "0x52602f19151c1e63f846a3273897c9c75a43e66e09595b0c2a73533efb8e44a0", ts: 1797102047, from: "0x295fc34f1742c4e8bd1bfeb3711be567919fa72d", to: "0x000000000004444c5dc75cb358380d2e3de08a90", amount: 156596, block: 26616112, type: "sell" },
    { hash: "0x97ded10d44f8c1b5da50fdf94eb3b590519b52ab785a3160f94c47bb597cd901", ts: 1797099443, from: "0x51c72848c68a965f66fa7a88855f9f7784502a7f", to: "0x000000000004444c5dc75cb358380d2e3de08a90", amount: 128021, block: 26615897, type: "sell" },
    { hash: "0x14a33b6184613a90302ebb30c0b76dbd8711486de0c7c163d8e2ed45cc6cbb89", ts: 1797095171, from: "0x82a365858b4a82eed80e5473c6f698f93b48617f", to: "0x9642b23ed1e01df1092b92641051881a322f5d4e", amount: 126983, block: 26615541, type: "transfer" },
    { hash: "0x9dcd3947c7ad30349b58d5448d3f3e1c41bfe63f1807f067666748103178498e", ts: 1797095111, from: "0x000000000004444c5dc75cb358380d2e3de08a90", to: "0x82a365858b4a82eed80e5473c6f698f93b48617f", amount: 126983, block: 26615536, type: "buy" },
    { hash: "0xd500d690dcb27d9be3e0b569a2c0df5efb085967be4e11a93a2870013a3ab040", ts: 1797089447, from: "0x8ca0a5d199f81775fc19da348828f2dc872eab44", to: "0x000000000004444c5dc75cb358380d2e3de08a90", amount: 155689, block: 26615065, type: "sell" },
    { hash: "0x6486581efad2d6e1f5b9fbb37faa14b7c654e8f6bd9a55fbadbc163e451d481f", ts: 1797079631, from: "0x295fc34f1742c4e8bd1bfeb3711be567919fa72d", to: "0x000000000004444c5dc75cb358380d2e3de08a90", amount: 154659, block: 26614248, type: "sell" },
    { hash: "0x561e59987268b1e8c71761a7fcc5265d7971588dc1257665061f1e699d375afb", ts: 1797078707, from: "0x95ef63fe9acc3e0bd5a44f4cd878ba730d93365f", to: "0x000000000004444c5dc75cb358380d2e3de08a90", amount: 153895, block: 26614171, type: "sell" },
    { hash: "0xad6998e0641f33bc17f66504b07ec5ebdfdf10ef72add3e51412c6ee112a953c", ts: 1797077243, from: "0x000000000004444c5dc75cb358380d2e3de08a90", to: "0x95ef63fe9acc3e0bd5a44f4cd878ba730d93365f", amount: 154885, block: 26614049, type: "buy" },
    { hash: "0x96d15835dfd2748cdcb62d48f70ebd86379dc4b0593419d0763be072ffb7c344", ts: 1797075071, from: "0x8ca0a5d199f81775fc19da348828f2dc872eab44", to: "0x000000000004444c5dc75cb358380d2e3de08a90", amount: 154102, block: 26613868, type: "sell" },
    { hash: "0x07853a557d434fb524bd0087dcdbaf46319c504368676f80177586c112b07dd4", ts: 1797075047, from: "0xe41698520e4817b55c1841859a36847d50f0c82f", to: "0x000000000004444c5dc75cb358380d2e3de08a90", amount: 116821, block: 26613866, type: "sell" },
    { hash: "0xdc7706fa13ff1dec7f134673e71b57039dd2a3b82b00c4d735c745044bcff407", ts: 1797073307, from: "0x939e398d2c31b0757d009222de99c6e461d3de15", to: "0x000000000004444c5dc75cb358380d2e3de08a90", amount: 117989, block: 26613723, type: "sell" },
    { hash: "0xdc7706fa13ff1dec7f134673e71b57039dd2a3b82b00c4d735c745044bcff407", ts: 1797073307, from: "0x0729e2a4716d9f7dd17858d5d504426d228697f7", to: "0x939e398d2c31b0757d009222de99c6e461d3de15", amount: 117989, block: 26613723, type: "transfer" },
    { hash: "0xdc7706fa13ff1dec7f134673e71b57039dd2a3b82b00c4d735c745044bcff407", ts: 1797073307, from: "0x03c44e0485e0cfa4977f0f89c41d269a766362f5", to: "0x0729e2a4716d9f7dd17858d5d504426d228697f7", amount: 117989, block: 26613723, type: "transfer" },
    { hash: "0xe1ca11ea777ab14cb9acf7a0f4746af55e4d92f935676988c5b4561a643bfc0e", ts: 1797069155, from: "0x000000000004444c5dc75cb358380d2e3de08a90", to: "0xe41698520e4817b55c1841859a36847d50f0c82f", amount: 119029, block: 26613377, type: "buy" },
    { hash: "0xe91d7399ef83535b5dd3bcafdc75afc4ee4229392eae6e5ceb56b401e86110ef", ts: 1797061715, from: "0x000000000004444c5dc75cb358380d2e3de08a90", to: "0x51c72848c68a965f66fa7a88855f9f7784502a7f", amount: 339816, block: 26612758, type: "buy" },
    { hash: "0xcdf550e49ae05ddfe0e5860a4961319c576ca45a1c23bef7e51ec647f6740ac5", ts: 1797053171, from: "0xe41698520e4817b55c1841859a36847d50f0c82f", to: "0x000000000004444c5dc75cb358380d2e3de08a90", amount: 145499, block: 26612047, type: "sell" },
    { hash: "0x5eca0d8f28aae05685357e34d03fd377b11acb6cb82183ae6994f8f47d7c3f1d", ts: 1797049523, from: "0x295fc34f1742c4e8bd1bfeb3711be567919fa72d", to: "0x000000000004444c5dc75cb358380d2e3de08a90", amount: 154005, block: 26611743, type: "sell" },
    { hash: "0xff499beea73c3775fa3b6e43efe25ff4d2e92d8a055d583f0ba1a784464563c8", ts: 1797048887, from: "0x295fc34f1742c4e8bd1bfeb3711be567919fa72d", to: "0x000000000004444c5dc75cb358380d2e3de08a90", amount: 153117, block: 26611690, type: "sell" }
];

const WHALE_ACCUMULATORS = [
    { wallet: "0x5618ec2a0accfe92ea6c2b77676dee7342225797", net: 388230, received: 611130, sent: 222900, txs: 17 },
    { wallet: "0x51c72848c68a965f66fa7a88855f9f7784502a7f", net: 323629, received: 626254, sent: 302624, txs: 7 },
    { wallet: "0x9642b23ed1e01df1092b92641051881a322f5d4e", net: 193800, received: 193800, sent: 0, txs: 2 },
    { wallet: "0x0dcfbef3099ee33265f8dd7f21ac7f72db9dc995", net: 155510, received: 155510, sent: 0, txs: 1 },
    { wallet: "0x2d01fc265c78b1fafe1211616bae5951725fc8ed", net: 109589, received: 109589, sent: 0, txs: 1 },
    { wallet: "0xa6a6a9e08be79392699d9c7d9475663efed8e81f", net: 100267, received: 100267, sent: 0, txs: 1 },
    { wallet: "0xe41698520e4817b55c1841859a36847d50f0c82f", net: 53120, received: 1195554, sent: 1142434, txs: 51 },
    { wallet: "0xe29bbf09fae143386e1beb340be522a84526d0f6", net: 41918, received: 41918, sent: 0, txs: 2 },
    { wallet: "0x77664634f36ecffc00045b25f0ad5f8a8512e702", net: 27397, received: 27397, sent: 0, txs: 1 },
    { wallet: "0xa3222357a0eccf60c73606170be6c99adecb59b3", net: 13609, received: 113875, sent: 100267, txs: 3 },
    { wallet: "0x41538728b94846fbaef558c485ecc12699a5ab2d", net: 9315, received: 9315, sent: 0, txs: 1 },
    { wallet: "0x948c937f299790bdfaad1fa67079eeedc2445105", net: 7829, received: 7829, sent: 0, txs: 1 },
    { wallet: "0xf631bebca82f2998c7ed085675a43a48c4bbb9fb", net: 5479, received: 5479, sent: 0, txs: 1 },
    { wallet: "0x6f3f1c8909123a22e94d87f8efb373817bd05b4f", net: 5479, received: 5479, sent: 0, txs: 1 },
    { wallet: "0xaea86ac3a1639d8e3734861d3ffbe75a27124f5b", net: 3823, received: 100267, sent: 96443, txs: 3 },
    { wallet: "0x8e92d28216ac924bbf01f2e7fe4fffd575ec3f17", net: 3356, received: 3356, sent: 0, txs: 1 },
    { wallet: "0x80d9dbcc168f36324507fd355530e692a20deb86", net: 3288, received: 3288, sent: 0, txs: 1 },
    { wallet: "0xce7219393216eee8f9768809494f1d2fb84d89ee", net: 3123, received: 3123, sent: 0, txs: 1 },
    { wallet: "0x8e4a9eaf1d9f77251cb4d1a2403f623f4898afd6", net: 1370, received: 1370, sent: 0, txs: 1 },
    { wallet: "0xa0952edc243077c05148828cc5432c37486858c3", net: 1233, received: 1233, sent: 0, txs: 1 },
    { wallet: "0x95ef63fe9acc3e0bd5a44f4cd878ba730d93365f", net: 990, received: 154885, sent: 153895, txs: 2 },
    { wallet: "0x11ba910dad5d2f04f3e4790252213fd3e545a1c9", net: 959, received: 959, sent: 0, txs: 1 },
    { wallet: "0xd32c062c12c2d10bec0187dd334cc15e0367f9ac", net: 756, received: 756, sent: 0, txs: 8 },
    { wallet: "0x4c654d89e95a3fc24d9dd51f4dc85c0cdc5761e2", net: 411, received: 411, sent: 0, txs: 1 },
    { wallet: "0xb1a78eea2125efcf4c9153c551b3ece73e8a3ca7", net: 306, received: 306, sent: 0, txs: 1 },
    { wallet: "0xd9934e17ba7e6a415dfd87442df0b9b09f08af78", net: 274, received: 274, sent: 0, txs: 2 },
    { wallet: "0x1b8574dd35db41fa8bce680bc7fd4f59edf89192", net: 274, received: 274, sent: 0, txs: 1 },
    { wallet: "0x2cf2763188b3aa9a393f31e951f6de01f86d1ab3", net: 274, received: 274, sent: 0, txs: 1 },
    { wallet: "0x51977fa122ace87edf8afd024a854b1be918f7a6", net: 12, received: 12, sent: 0, txs: 1 },
    { wallet: "0x5f1c5951c5b1cc112ba9e89b9467edca33063453", net: 0, received: 66817, sent: 66817, txs: 4 },
    { wallet: "0x939e398d2c31b0757d009222de99c6e461d3de15", net: 0, received: 190753, sent: 190753, txs: 12 },
    { wallet: "0x0729e2a4716d9f7dd17858d5d504426d228697f7", net: 0, received: 201949, sent: 201949, txs: 16 },
    { wallet: "0x44926d92979d022991a31ed8ba12580bb9edaac8", net: 0, received: 3288, sent: 3288, txs: 3 },
    { wallet: "0x747dd095f8b63a66d7c31f41bb22afb698224e36", net: 0, received: 3288, sent: 3288, txs: 2 },
    { wallet: "0x8feab81d36e7576107d5de0758c1b839be31b4f6", net: 0, received: 174312, sent: 174312, txs: 14 },
    { wallet: "0xf3ac9dedc57181aa2807e2248a3ddbbc53765a3b", net: 0, received: 27397, sent: 27397, txs: 3 },
    { wallet: "0x005f9baf886ee6ef143d063bf025df5faf1facac", net: 0, received: 27397, sent: 27397, txs: 2 },
    { wallet: "0x195627f03fe2668d65c763cd39eec45b1d76c8ee", net: 0, received: 12336, sent: 12336, txs: 4 },
    { wallet: "0xb300000b72deaeb607a12d5f54773d1c19c7028d", net: 0, received: 306, sent: 306, txs: 2 },
    { wallet: "0x74de5d4fcbf63e00296fd95d33236b9794016631", net: 0, received: 1657, sent: 1657, txs: 2 },
    { wallet: "0xfe36d8ad2d4fbc2f27c4982dbf81b881bf8b2b07", net: 0, received: 1657, sent: 1657, txs: 2 },
    { wallet: "0x562130d8c7a5e6937a9ba8d6359317a2494e3284", net: 0, received: 1657, sent: 1657, txs: 2 },
    { wallet: "0xcaf0beadeaefc66fef60ac6526ab566d58c8647a", net: 0, received: 176738, sent: 176738, txs: 10 },
    { wallet: "0x48e2b5d6af0953ce3150dcbd98a995da0a2ac585", net: 0, received: 9213, sent: 9213, txs: 3 },
    { wallet: "0x82a365858b4a82eed80e5473c6f698f93b48617f", net: 0, received: 126983, sent: 126983, txs: 2 },
    { wallet: "0x111117da07cd15dd3d6e0919d3503fec3242ca11", net: 0, received: 56876, sent: 56876, txs: 2 },
    { wallet: "0xa3ac61766167abf822cadd4f6f9f4a3f4e44eabb", net: 0, received: 56986, sent: 56986, txs: 3 },
    { wallet: "0x048d306d6d53ff73e5a37364ecb8dacab96de2af", net: 0, received: 56986, sent: 56986, txs: 2 },
    { wallet: "0xfb9bf2dde6dcdc44d3b89ddb477f8503a3b9d0bb", net: 0, received: 42040, sent: 42040, txs: 2 },
    { wallet: "0x912a549c34f445af21299ac940c9e76d03f3404c", net: 0, received: 57064, sent: 57064, txs: 2 }
];

const WHALE_LABELS = {

};
