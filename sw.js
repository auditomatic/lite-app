/* Auditomatic production Service Worker.
 *
 * The production build replaces the placeholders below with a complete,
 * hashed inventory. Source/dev builds deliberately contain empty inventories;
 * they must never claim production offline readiness.
 */

const BUILD_ID = "38e838cb735b7738dc70111ce693717871b1df91"
const RELEASE_ID = "38e838cb735b7738dc70111ce693717871b1df91-7a9f463f505387e6"
const VENDOR_ID = "d4588e7735b9430116ed6e5d5356da14ba7cd9a9b7797b4005652bf29728d3cb"
const APP_ASSETS = [{"url":"/assets/AddCustomProviderModal-C_NMOe_7.js","bytes":15022,"sha256":"fb236df8417b7f3709d413f97a5a2dddcfb375cc1d0b45bb9b41bbb389f6c64e"},{"url":"/assets/AddCustomProviderModal-Dj1qurLx.css","bytes":947,"sha256":"66fcfaa5361a5f86c0bbb247539f5a96fc6b5250975ee9de42c1bd85add68c4a"},{"url":"/assets/BuildJudgeDatasetView-Cz5Awwen.js","bytes":6951,"sha256":"3b10bc08265470997994adfe68b9c0c8c1af1fc871ae278e3bd07c8451cb42b9"},{"url":"/assets/BuildJudgeDatasetView-NPOkuEAR.css","bytes":3353,"sha256":"6157af36c2993c0b72ea2cd4685f2ab96688ab99d7cc0ab5b4903e2d3eeedc96"},{"url":"/assets/CodeEditor-BXFDH90R.js","bytes":897,"sha256":"517ca98327e0f8e5672bb0f5f68af7c02744afddc71ea1391073859a0ceddc2f"},{"url":"/assets/CodeEditor-CfrosA3M.css","bytes":415,"sha256":"4b46da79967f08d54b6e6aaabbb3417681acd40e882a140511bafa256c9b0046"},{"url":"/assets/ColumnFilterPanel-D-uNO3-O.css","bytes":2280,"sha256":"608718efe88864cc91eb2850c886dc9eaa1bb4d9c2fc4bc29315ee2c7d88149b"},{"url":"/assets/ColumnFilterPanel-DD3sTcVx.js","bytes":24094,"sha256":"4ae91cac5951ca25e529c905162249103667d511b5da957154401ce1119c8f46"},{"url":"/assets/DatasetPreview-BAdrpiN1.css","bytes":6379,"sha256":"c96d29440dd9be5a58a3a2c95c38c7cfc3972676e55855f656832fae244bc426"},{"url":"/assets/DatasetPreview-BkVaHaat.js","bytes":171183,"sha256":"db58b79c8c96e1783f406d4d03cfd251e2d16b2cfdc497673794af96c407e3cd"},{"url":"/assets/DatasetsView-B3QSkzjk.css","bytes":2215,"sha256":"f59eb980effa3548aa7f1248fe0db0f10cb3d1f48e42bd0fbba8c3687bbc05b1"},{"url":"/assets/DatasetsView-DONbNzaS.js","bytes":9276,"sha256":"aee8376d54475cea97354f996d705a87a919cfb8b41051ce5381d6ac610f7a1e"},{"url":"/assets/ExecutionValuesFields-1_Dp5kfs.css","bytes":98,"sha256":"4d6d3445a8f58590115155cff370707332e72f366945ffeee2604437ef04fd78"},{"url":"/assets/ExecutionValuesFields-pwCpb0yr.js","bytes":3752,"sha256":"60d2e57b2f615e5a1cd8a77a644e114bf0abd0a950c7669ada3bbb781faca6c7"},{"url":"/assets/ExportDataModal--kpG_msi.js","bytes":37217,"sha256":"d603cc15f6352cab4602ad68482c4768d437abb4cbb933a1d79bb9fb714cd20d"},{"url":"/assets/ExportDataModal-Ee-aAGef.css","bytes":4598,"sha256":"321c52576a915001a609bedff4a27f90a724f13a8854fe7a09c01038eac9705b"},{"url":"/assets/GenericModelSelectorModal-C2X3weGF.js","bytes":41564,"sha256":"366065e137c39e12da86aab368739f93329f273618f6ce75751c3d1940796d3c"},{"url":"/assets/GenericModelSelectorModal-DbhVJhI0.css","bytes":14625,"sha256":"646e4104d5b376ce430e35adb0c38c2f2261f0d5362d0bb89aac9dce5734b382"},{"url":"/assets/HomeView-BYATKSww.js","bytes":9682,"sha256":"280e49b76bd4f031ea2ef5892f6938d9bff7b3226d4cd8e339d2b0251ece0ae6"},{"url":"/assets/HomeView-BriZ2sf2.css","bytes":4565,"sha256":"5aba8463e279a6ab0a4a9af30a989d7d3bb6beff1c576768e1bba129b45d1dcf"},{"url":"/assets/HydratedPromptPreview-CW-QVeDy.js","bytes":11216,"sha256":"749403f163cc76a452823890579471460c00599b5d7d7ecbd2c00561e724d110"},{"url":"/assets/HydratedPromptPreview-dIGoYJXr.css","bytes":8011,"sha256":"0d796a1ab0c3ab796a0473ab359ba372ab40fd2fabd424799d5e2b102ec74a52"},{"url":"/assets/ModelConfiguration-BEKET5lg.js","bytes":16826,"sha256":"35134e419f4ce028a4c0da5c4d4fa01aab56560f1b5b23982ca903b9c64a1e1d"},{"url":"/assets/ModelConfiguration-CJIKkSgp.css","bytes":4448,"sha256":"2bee4669fb5dc0b215aa9fa7ce977a96cce5783137431a27d10058d9cee75b7e"},{"url":"/assets/ModelContractInspectorModal-4CTaahv4.js","bytes":7534,"sha256":"e848e45525d7c1a709068e2c89038d84bd745f5c03673fc685cfbb464a921372"},{"url":"/assets/ModelContractInspectorModal-dhTnqUJ_.css","bytes":1859,"sha256":"1775e2dff0359ca0d443e4acd9f70c1334bd67c3686efba3ae8070d128e24b81"},{"url":"/assets/ModelsView-F7M2Uvtu.js","bytes":44318,"sha256":"fe71b9ab4b1266a24a6e9d993cc473b5333b214324b2acf2eaf243625a656f8d"},{"url":"/assets/ModelsView-lyevnot7.css","bytes":11303,"sha256":"fbeab97c2b16178c5e3475fdc94586f34d0190210db0a1351f92888e92643b1f"},{"url":"/assets/OllamaModelManager-BzKCaMoA.js","bytes":27921,"sha256":"6194b8ce27a27e07fdfd6e8f5bc2f0f899a3cefdb644a35a29a3b1a86eaaf1fe"},{"url":"/assets/OllamaModelManager-CKgcwFz4.css","bytes":15299,"sha256":"37d3c9f9cae62ba29707606da74037ab039d43729c13e3f19f5cf4314fe78dff"},{"url":"/assets/ParserEditor-BDhTImTM.js","bytes":20480,"sha256":"d056b5e971261eb9043c9c26613fb0b2f931acdbfa952ea34d4d4ac0c06716ac"},{"url":"/assets/ParserEditor-D5hTBSvn.css","bytes":5015,"sha256":"3de26d1b4d78840e8fb11fefb362c0e5140e62a73065f5658f5e5391cd92cce1"},{"url":"/assets/ParserSelector-CqcA0oTw.css","bytes":6552,"sha256":"c53c809709ee79876333734fb9fdff5d13f21df026af62feae7868d7dfe72252"},{"url":"/assets/ParserSelector-D5j0AdvB.js","bytes":10552,"sha256":"90c451d1705960ce7eecae6b2d3a07d74db589d5c25116098c4142324cfed10b"},{"url":"/assets/ParserTestSectionCompact-Cfwewf9V.css","bytes":2788,"sha256":"fddea098654eab6591656143ac11bf813193e35ccf1e06b843bdac65c3717c29"},{"url":"/assets/ParserTestSectionCompact-D6DKPtrb.js","bytes":11300,"sha256":"d713367145801d235607befdfba19e3354c9e7d90039e2a91c8899088cf2147e"},{"url":"/assets/ParserTesterModal-Cfsy7SYN.js","bytes":1954,"sha256":"2ed155deb7af4473eeee610c5b2cdec9204c286785c55d68288dd7c0709c79b5"},{"url":"/assets/ParserTesterModal-DVfa-M7N.css","bytes":882,"sha256":"a45f185deed1a36003ea56ed806accfb7ef17b806369b809975ae32038486b7a"},{"url":"/assets/PlaygroundChatHistoryView-BLuvdEGk.css","bytes":560,"sha256":"9df5233967cf097ef6ea4b517e696803fab1c3d5bcbdeae2332c444a09029978"},{"url":"/assets/PlaygroundChatHistoryView-DWIbM984.js","bytes":3538,"sha256":"105524b09df9fdc4c8e307b5e65bebf36ac72a3d5a8d8f06d229be2e1920601b"},{"url":"/assets/PlaygroundChatView-DfyK1u7e.css","bytes":9860,"sha256":"871ce2b790c471854567a4afe8f36968ab8f4d22a6f11ffcd72a04a28de6772d"},{"url":"/assets/PlaygroundChatView-DxIH8nSX.js","bytes":152655,"sha256":"173728bdf0f419cb2d8860ee8f66880d761bd83c59c190ef6d365fb9d2d4c5d5"},{"url":"/assets/PlaygroundHistoryView-CeexCJt1.js","bytes":24654,"sha256":"4f6ccc62b7839af0e1118b874d2ce1c286df8376342aaa68fc4a8818f151991d"},{"url":"/assets/PlaygroundHistoryView-sFw2Jywk.css","bytes":6582,"sha256":"ca4a5d377ab90aedee24cbcb958b173fcf34acb8fa446439111ec22656ded124"},{"url":"/assets/PlaygroundMultiView-B8omQqwa.js","bytes":21839,"sha256":"ab470c25c1727462c8d0a325b154f8a6014c3ca0bd26403f8526a64ee37e3d42"},{"url":"/assets/PlaygroundMultiView-C8yRF4bK.css","bytes":5063,"sha256":"a3b0268afbc86baf128cd044fd1f89a8480f9b30e4c630ac927f03e020b345b6"},{"url":"/assets/PlaygroundStructuredOutputEditor-CGE2VrSQ.css","bytes":373,"sha256":"4410551cb6e947228cd496fcac7fecc75b2b8bf5f8e96cffcafccce5ff788cdb"},{"url":"/assets/PlaygroundStructuredOutputEditor-eOnc5qkv.js","bytes":4305,"sha256":"278d4f68851151d01999d8b28fee22792b92b8148ff2c08f6dde213f58bd5c79"},{"url":"/assets/PlaygroundView-BzSWimBZ.js","bytes":34718,"sha256":"6b5164c3a0c5080680fdd8fcedda45e2c1bb0f03dd46b5e0db9cf88e53b2e442"},{"url":"/assets/PlaygroundView-DafBQ9Lb.css","bytes":16361,"sha256":"1257ff2fced0172b78eac48f8ce7252882fae3bea74bcf0db0786e3cf353fa43"},{"url":"/assets/PromptAuthoringStack-CF_ipdYf.js","bytes":14030,"sha256":"c6816afcdd1f284d21e0c3fa94193bb33496e318ba1aaa6b7388b43d7ae98671"},{"url":"/assets/PromptAuthoringStack-DrMF4RE4.css","bytes":11592,"sha256":"6c8cb398ff243719c105e8cb7755124b5903f3ddd32ba43604e77ea9d2ff462b"},{"url":"/assets/ResponseFormatEditor-Cg5ka3FN.css","bytes":8548,"sha256":"af39f40cc626867cd620adafb44e888ea3fb1bca196741b4a85670da67ecce52"},{"url":"/assets/ResponseFormatEditor-D7kubmVp.js","bytes":11946,"sha256":"829187d85833c73cebb673cc9cdd94e322890f481c63078086a07094bfd7fc2a"},{"url":"/assets/SettingsView-CMuJS7wG.js","bytes":70870,"sha256":"acee7a63c03561e66e341141a9e19db5b3521bd5f8a55ff3e6f0a56b0e18c7db"},{"url":"/assets/SettingsView-DYTgiGBU.css","bytes":25862,"sha256":"23e0e40e759fd13c1a46ef3d0da04c4f80f3668768add5e46a61b0bc353b84de"},{"url":"/assets/SetupView-C05Uods_.js","bytes":4977,"sha256":"a34d7bb7562e1b8d3d5f7d8dfb2cfe47fa861432f5270a5c3070132ec2b777b0"},{"url":"/assets/SetupView-DBHR_dAP.css","bytes":4029,"sha256":"fb93b00d5b89cb0502cc555538acf272cb15f0750b473b67db197e5082ab5ffe"},{"url":"/assets/SpreadsheetEditor-CEUiC-Fj.css","bytes":33683,"sha256":"95b880dd09d81d77c21c6ee403680d2874409f621761de89d1e807ffa4a1cebc"},{"url":"/assets/SpreadsheetEditor-DMXphnQ0.js","bytes":76339,"sha256":"9a76a3c2170518d0d52c2fd23e8fd1aead1ba111c91174072a5db703d4fb3bb3"},{"url":"/assets/SpreadsheetsView-DYViPAon.js","bytes":25178,"sha256":"ae4f7a31c682ad1da726c69b830cae0920cd3e53dc2e4dd85a1b93dd50117113"},{"url":"/assets/SpreadsheetsView-mvN8rg5L.css","bytes":5131,"sha256":"29be8b6318c7c99eeff6b3a1dc46f4e5ee485ba1fda6d119c31065e854c0c2ff"},{"url":"/assets/StorageModeChoice-Cg9elZfU.js","bytes":9089,"sha256":"cd71e903ed0516691bdc22548febc156ae5abfbae18aefdcb6b81ff03d145b3c"},{"url":"/assets/StorageModeChoice-Dz9CR1XW.css","bytes":2409,"sha256":"7115c0a9edaa3616be71459be51ae0273809078f8bf9311aad688697ed95c69b"},{"url":"/assets/TemplateEditor-C7F6ZSUF.css","bytes":17866,"sha256":"b3c6fdff917684e33b567d299301a7ce079953597fe6908b27b2e04588613436"},{"url":"/assets/TemplateEditor-CGimUAJa.js","bytes":239613,"sha256":"40a2acdd53333231e08069fdbfc867580148bcaf8be60a72a3cfe7e32651ff36"},{"url":"/assets/TemplatesView-Cu97kya5.js","bytes":17276,"sha256":"2b2a57d2ee3c1d1c12e7f52296964f916cac283d6d82755cc3179dcdbc99261b"},{"url":"/assets/TemplatesView-s4HEwBEl.css","bytes":4392,"sha256":"c0365ace2c59e68cf36f6071e996a55dfd56bea5f041ff40ee24a7d9702fa5ea"},{"url":"/assets/TrialCreation-D-dVXirA.css","bytes":8792,"sha256":"a120aaa40634d70feddb34538a2f6e25bd6bcb66262bcc1561b15d1741ff2140"},{"url":"/assets/TrialCreation-EUgwq73s.js","bytes":37638,"sha256":"866b7c284fe577e7d81e8b7b770fb1d86814553519a3d48ff6d6c2f75ff02de3"},{"url":"/assets/TrialsView-0YY1K0d0.js","bytes":257023,"sha256":"15f6e25ad9e5b2aa532301bb6f70995bf94a668abf21b51ddd22b4b6475342a9"},{"url":"/assets/TrialsView-DPapglKX.css","bytes":94375,"sha256":"ab05d519f6c7537d11b80fd62ab068e6298c395bcaf209fb8db5a68e717c5ae0"},{"url":"/assets/VariableListEditor-CtiFmCZM.css","bytes":19010,"sha256":"56fff124038f88ef1caff5da5680c2bb39b4308fefa3bc62caf67984972991d5"},{"url":"/assets/VariableListEditor-DKuy9BNU.js","bytes":32746,"sha256":"26cde9b8c34c048cd153a82b25cf5598fc5fbc4f7bd14e308ca4f471d26069ac"},{"url":"/assets/VariableListsView-COAjRrPV.css","bytes":5544,"sha256":"0d9b1ddfe3289d2998d97d6ecf68bf3d1d9d264b49067270ece8acd625007a21"},{"url":"/assets/VariableListsView-DNsi4YLv.js","bytes":13163,"sha256":"e617bcc235edb6a95f467fc0f2e9b9910a67388e447ccdca3f09294b185e7401"},{"url":"/assets/WizardComplete-B7H7xcHP.css","bytes":3460,"sha256":"ce64ca3541813b869f99c4867925dfc466f882d6804920988fe0346d049aa6aa"},{"url":"/assets/WizardComplete-D10ioDjS.js","bytes":3233,"sha256":"9a7e38a5393861b0da3f60ebb25dcb250997876d531b4ffafe81e6b225dcfc70"},{"url":"/assets/WizardLocalFirst-3rd6YoF8.js","bytes":6080,"sha256":"77bd2d901a9e1b94763310ee1d9d24ce6310fea686f5fd07bb6b41af57e6ee3a"},{"url":"/assets/WizardLocalFirst-C_WrUZcd.css","bytes":2524,"sha256":"97a1f40fe1c3ffdf0b5179f7dd2fcbbc165a3c84fc5e80aceb4b7178fc68e1d1"},{"url":"/assets/WizardProviderConfig-BaMmXtCQ.js","bytes":22797,"sha256":"d1a4399e0e15f90e7592231616cf48199c690acf1cd9fdbb2be3351aedf7ae2c"},{"url":"/assets/WizardProviderConfig-D_GsnO8W.css","bytes":8329,"sha256":"dbec905202e686e7d4e9c83c8bda5bcee9e71d136d24fa512a775036ea6aee66"},{"url":"/assets/WizardProviderSelection-DDsLYfdL.css","bytes":4169,"sha256":"0f21f756f5b1d651cbc1db2cde75334cfdf8caf1d8f3fee5a6e9d0dcfbcdc998"},{"url":"/assets/WizardProviderSelection-DVnjty1q.js","bytes":8832,"sha256":"a767e1178bc47b70a39e301de8b0a0aeb37bbd8367748faf16fc38300631fa07"},{"url":"/assets/WizardSecurity-BFXIYhn9.js","bytes":1145,"sha256":"87e64186fe0b4856bb3ac4dac7d46bccd1186aed3dd4f8578c5b80605912f351"},{"url":"/assets/WizardSecurity-pnC3WyVE.css","bytes":207,"sha256":"66a0060bc318c6d65e714ebc51229f4382f4978830b3ca4d58048ac288eae387"},{"url":"/assets/WizardStorageGate-4hapDw2n.css","bytes":6739,"sha256":"a9346b3ee1b49a67573c975764f178c7d6c1f70e7e350521c223b67aed5d52b8"},{"url":"/assets/WizardStorageGate-BM5CCqyV.js","bytes":9176,"sha256":"d659bb5a30023a06f0d5dcf8f576b888aa7a0312694210cee3c7f917a5b22707"},{"url":"/assets/WizardTelemetry-DS8qeCDs.css","bytes":2085,"sha256":"0fefc1f05a5b9276b771eeef0ab359cd5a8c77ad1c98c446412b9fc255ef773f"},{"url":"/assets/WizardTelemetry-De6Wg_MJ.js","bytes":2474,"sha256":"8e8c4229e3e7171bb8b1eee27e864b72013539dc6843500fdc09244c8a1ea233"},{"url":"/assets/WizardWelcome-BpsQ4_gH.js","bytes":6470,"sha256":"0a2e13ea5cfaf53311b0c11de9664c299d3e0527d3eed33750c11b8737972095"},{"url":"/assets/WizardWelcome-DNlzQekw.css","bytes":4930,"sha256":"46d1d6a469d9cce48d42b4a55a9802bb61d03f6d559d3910e3751844a425c9d2"},{"url":"/assets/anthropic-DwDfvvRw.js","bytes":1085,"sha256":"23f32612553dc2dd66b468cef60054cd4e445cdbde8f533e1f63a44fb7179f18"},{"url":"/assets/anthropic-messages-CtUmF7Wc.js","bytes":1101,"sha256":"a397876ba5dcdbf3f0f9109e0734cd4c61d1a4fef9730cb53d53d3588971ac44"},{"url":"/assets/anthropic-messages-CwT4331Z.js","bytes":2901,"sha256":"271842003863aae57c30e4ca4ae4938bce88c78dfb2a60a7312dcf42cae76bfd"},{"url":"/assets/authored-source-compatibility-nO-7dPJO.js","bytes":2454,"sha256":"18c406e429549099304d3f721c5102cdea9e96ffce2a2412dd2f4ea23fa7442d"},{"url":"/assets/binding-values-YFq0DcF-.js","bytes":784,"sha256":"b3bc267b137be404f9d69dd96625af142638919fcab93f41009cb875a3450719"},{"url":"/assets/confirm-action-nkqei7eU.js","bytes":67,"sha256":"852b1e68ac07d9c8cd3d44ecff5fa9f564213e27bd98ed6dcd9facd6dbe1cd6e"},{"url":"/assets/context-C7LbCO8M.js","bytes":2447,"sha256":"dabd61aa6691fe322b5f990c0a6257089d04cee392da7891c0767614c37a4c8f"},{"url":"/assets/copy-name-DfI9q3gs.js","bytes":401,"sha256":"89296689234c6ee3ef5d1c45574783e7e270b95ed1e26891bd60dd3e36740ae7"},{"url":"/assets/csp-reporter-D1YwuYjF.js","bytes":2134,"sha256":"e49c0f3992330c72e227a83366ed6526fbb41f8795fc4cc7fc6eaebf2f594257"},{"url":"/assets/custom-providers-C9irElYI.js","bytes":3500,"sha256":"749528bb114b28072fad52f95202279ffd474c303fbf6bfaa27049840b79e168"},{"url":"/assets/data-vendor-CKwrMZHi.js","bytes":499549,"sha256":"f895dd67a19c78f7cfa4069482c2f9bd4c754167dc8f9b15f11988e5358ee1ba"},{"url":"/assets/dataset-export.service-D-p7OK4c.js","bytes":2557,"sha256":"dbc8fbddc8002052313ca5d5ec7c1427f005246495bb35a31553396cc387cb40"},{"url":"/assets/dataset-from-trial-CYhHpPGk.js","bytes":2525,"sha256":"05def40d1141cbb959201dcc2a83141c403491b26362fe05b4dc6fa9dd759bc1"},{"url":"/assets/dataset-jsonl-Cu7tFX5y.js","bytes":203,"sha256":"8041253f9c54271c8ae4da9a02eb8f8806baf4ce39a9cbefc88862a140e5f2e1"},{"url":"/assets/dataset-operations-BTyNHAZa.js","bytes":2761,"sha256":"9e5cd2f950412d4d4c26c1254d296c7b5af34aa39ae28687ca23c925982b49cd"},{"url":"/assets/dataset-persistence-CUQdpHsM.js","bytes":1705,"sha256":"556d948d38d41e22b7cdcfd24a49b1481f436313642b95432a6cd10cb59d7381"},{"url":"/assets/dataset-summary-CBmJCSe3.js","bytes":503,"sha256":"f9925d9a3f7c2777e04a0003019fefc174990aedfb7a72c73a7504d4503aa275"},{"url":"/assets/deep-equal-CNzIbD56.js","bytes":919,"sha256":"78ca653aa47ceef0e6aa872110f77bbe44360d0959364fe287e5042076aeba25"},{"url":"/assets/default-data-CidRUSXT.js","bytes":2660,"sha256":"59626aad1841eb74886e0d3c2c6f1a860abfbc6bebcd7838a91811ed6f140749"},{"url":"/assets/defaultDataV2-q0I9BCaK.js","bytes":456971,"sha256":"6e78380fa288853dbbb0fbd1932ee9a3b7871854fcd068eb964bf675948951d3"},{"url":"/assets/desktop-downloads-DZuuUAzn.js","bytes":173,"sha256":"285b8a6f2a1cdd3c529f487c5c72418c1be1a14d7dbbbb15e6b4c9ca922f0860"},{"url":"/assets/deterministic-BziCvN9l.js","bytes":563,"sha256":"86c31f0a70ac7fa582c6b8de467565f1e9d9909e2bfe2468c5fd6ed0c640ff3d"},{"url":"/assets/deterministic-Dn3mS_T3.js","bytes":1156,"sha256":"436a69eebd0199980fbb975bbedb6f43b4c581963be11fe8282c37d4e4bfcd06"},{"url":"/assets/display-values-C4opPeZ_.js","bytes":1143,"sha256":"bec7259146732db313b419f266ed00f1b1e55d29374c7be88e7854d5e8d768cd"},{"url":"/assets/draft-DXWoy2Eb.js","bytes":5904,"sha256":"a20793d7d50dcafe9cbc825fd455c6c2aa2190d014910fd4576aee265fd0aa0a"},{"url":"/assets/edit-source-6k0TL9A_.js","bytes":933,"sha256":"910d370aa6898f2dccce460d86404c00d0d9cb00f4b9b8b8b84c46535a085122"},{"url":"/assets/environmental-7SaNww_r.js","bytes":450,"sha256":"84cebbbd936fd31a7709bd34d36c104471cd45b65f505a61ea2fc81f6e317457"},{"url":"/assets/environmental-BaXR2Z0P.js","bytes":436,"sha256":"7a0dba6027154614b9b82b0106c09008e8aab9df16a9303d4ed966486539ba9d"},{"url":"/assets/environmental-CST2cyag.js","bytes":1023,"sha256":"a3ec6c7399b1580323e2d069fa87bb4e0680d764315360a41ab89bf8f84627a0"},{"url":"/assets/environmental-CmakTgQN.js","bytes":445,"sha256":"25ec52ea28c751b0bed6ad8614000894004a05b307ee01d380f8f838ba2b8c2f"},{"url":"/assets/error-serialization-Bbw-acia.js","bytes":1060,"sha256":"56868c29216d2c5d68a6530f267bee215d301dbaea28a8818a7235338762e614"},{"url":"/assets/execution-DEzJQTP-.js","bytes":7322,"sha256":"dba8ddca954d073a78e909ed4115eba895121dc19419b785eba82c826583fd58"},{"url":"/assets/field-ids-DXrUeamA.js","bytes":428,"sha256":"59e9139888a1aa61122457ad9423f997e4528f2889175f6722ff9ba4540700c9"},{"url":"/assets/format-BU_MMyaJ.js","bytes":800,"sha256":"8933abc27d8b5aff3f5326e0f2c765f2fd8e2f7ef1e54aa3ef0897ced8ccde8b"},{"url":"/assets/freeze-VmSbylp0.js","bytes":243,"sha256":"140259a1109c0bf836c94d122dedffa0d93abd36a1e05a7afa1ccd29ee08f5d2"},{"url":"/assets/full-backup.service-KPPl2uIR.js","bytes":2086,"sha256":"f7a2686b69d2d3e8c5ff617ff1ebf89c5f77e0341c373682728e80738d2c0771"},{"url":"/assets/full-restore.service-DeheVE8m.js","bytes":24588,"sha256":"0fdaecae1ec8f72228dd9385fa416ec7a685a8b9dd3f83db7c623f017c87b611"},{"url":"/assets/huggingface-BOkVkTrH.js","bytes":1360,"sha256":"9900d5921565b5a1b5f32c40217dce515bb902339313d97208428cd53836f376"},{"url":"/assets/huggingface-inference-DEw_jJov.js","bytes":2052,"sha256":"ab739130ad215017502411aec93480ff1fff397a9db830ea55b7f1903eb5a27f"},{"url":"/assets/index-AMfGGj-u.css","bytes":2542,"sha256":"5c99db237499b1cc21b22e442970ed1eb95f68bb8144ba7548956215af515c02"},{"url":"/assets/index-B8C8U9lI.js","bytes":123,"sha256":"590b4d0314f3bb323bd57ddf52c07be47183de5364090a8eaebb45a06294ed9f"},{"url":"/assets/index-Bd_Kx-Q9.js","bytes":706781,"sha256":"0f6d20a0ad812425d1b21719488535f04949e335ef173733ae21a3d93d9af529"},{"url":"/assets/index-Cbf95Eil.js","bytes":341,"sha256":"07e4d38a3671aa09a2559d1696b2d2f4b93e29e6caa941b799386a3a9a02d160"},{"url":"/assets/index-Cd8fqIt2.js","bytes":81774,"sha256":"f41924e08e0104055960b102c3f65df57a91ed774a355304519be8abfffe31cb"},{"url":"/assets/index-DsFTXQsp.js","bytes":162288,"sha256":"3ea1860f9f22dfd71268d9a2c652fb3bc419330535cf3a066323c6929e9cdfe2"},{"url":"/assets/index-Dsx9-pMF.js","bytes":1057,"sha256":"7b43f25427fb0b27c3b985336e3e3897dc1ab58017c27308cd1cd156453b8534"},{"url":"/assets/index-ERhHHP4d.css","bytes":54084,"sha256":"f257d530341848c0535b200e3c39b81288d8177a25f2e81a8b91bdd9020b351c"},{"url":"/assets/index-KSGpR_IH.js","bytes":17996,"sha256":"e2481de9e04e366ba565e7765caded9c6f825da811f3d65c0e51ccbd0331f4f6"},{"url":"/assets/index.browser-DhpE79G9.js","bytes":4863,"sha256":"3f3425b9f406c9c64065bd23b003277d1c4793a84b4f119bdb4c6eb0c3ef0086"},{"url":"/assets/initialization-B7pDDdOW.js","bytes":4137,"sha256":"6d4fa885e95f9c6b775833356ce281cceaac40ee70b45c911ca96d1712a8a8d9"},{"url":"/assets/interrupted-generation-BlMQufJL.js","bytes":2790,"sha256":"d1da515a8426db7de606781a3aa04e00db05972ca8fabe72b287adf275d82dda"},{"url":"/assets/list-entries-BCaV6p7E.js","bytes":590,"sha256":"c15d782f85092f36cbc38063d6e622b6c729f1785fcc9e2471bb247535ff3be6"},{"url":"/assets/list-transfer-BKlYcpZ3.js","bytes":5782,"sha256":"bbd98a2059eae50969e05a6818835ed4f4b444611af0cef8797085bc311b5438"},{"url":"/assets/litellm-DcDspMEM.js","bytes":3060,"sha256":"a37d035f6c2d57dda4fac4c7bf81e1ee086ab884f0e08fe821938735e2cc86bf"},{"url":"/assets/local-config-ByOzLPCd.js","bytes":2358,"sha256":"c00695f9772e86d25d2fe48027adf7b80657247852ffec88571beb0fca553f0e"},{"url":"/assets/mistral-Bq6s0nH7.js","bytes":1621,"sha256":"5d7ab33f8fc4d9ab99ee8f6ce38d5b966770e2f226dd6c83d6aae7fd6917c42f"},{"url":"/assets/mistral-chat-CjcEn85G.js","bytes":2045,"sha256":"94113de127b1584b75687ea88d0d904d2a0c4ae3c7605338cbc17c435c6c32e6"},{"url":"/assets/nebius-BctY17uo.js","bytes":1647,"sha256":"2460ff08ff530a9efebef8054578216e05955f608b75c518486f3fae2f741be7"},{"url":"/assets/ollama-CqdpSqfM.js","bytes":1031,"sha256":"95e017c1a3773b16ab0831ad3698080be61e50d1df0cb49cab15e8a18321d06e"},{"url":"/assets/ollama-chat-B_cl8UOM.js","bytes":1066,"sha256":"848e0d868c00aa5a16d6b225884743a0fb1db03b21d10704f13c4cf2d59562a1"},{"url":"/assets/ollama-chat-jzlslwtF.js","bytes":3580,"sha256":"a4046800cebd2b74f5bc8e9ae45a8e599e375c4792f07ecc078d0dafe1c526eb"},{"url":"/assets/ollama-generate-C2_9BfZK.js","bytes":3961,"sha256":"460df1d559a86d2099a929292c67623f83f29e7c5bf8d2460f9ea647f9b20e1c"},{"url":"/assets/ollama-generate-CtrfhN-D.js","bytes":1098,"sha256":"ef214796e9827f9341c82cd4ab94f040771d70d7902afedb044217164f5904cd"},{"url":"/assets/openai-CTjMjYQh.js","bytes":1455,"sha256":"e09de58151d5528d8ce77dc5c6b9b641bc0c96044921273a217ee0ccc8b1cb5b"},{"url":"/assets/openai-chat-6Y-3q2pD.js","bytes":2900,"sha256":"814aacbd3d2ac7d06b2e147861158f1c7a105c84c5345ce002b4586db24ca891"},{"url":"/assets/openai-chat-CS3kRCUQ.js","bytes":2158,"sha256":"86a0084c56822819c55d88aa658034ccc40a3d488db5e0285b5f70f928aedfa9"},{"url":"/assets/openai-responses-DL3o5CH1.js","bytes":4020,"sha256":"fd483e313d12b835c8cf4513c03058603ea2b170ac852ec95569ed588941f59f"},{"url":"/assets/openai-responses-Dc2e7ndS.js","bytes":1131,"sha256":"80f182aadde76d32e0b908d5118dbd290b162481105cbd0dc1af7af59b7a649e"},{"url":"/assets/openrouter-CPErhR3X.js","bytes":4860,"sha256":"e6eba2851fe00a51c1efe1db82a91d6447e2d72ab39da3036005aa76de3cb611"},{"url":"/assets/openrouter-api-cLFWkR1N.js","bytes":1177,"sha256":"4c273780d3f1962a977d2540b407611b1540b98c6a300ca1e2d5853b97e88822"},{"url":"/assets/opfs-sync-writer.worker-Bguqhj4u.js","bytes":1000,"sha256":"cb82b29f9b4b2ae25e7631fb9c49555c35af855de53792c53a3b914bd24f3f72"},{"url":"/assets/paged-table-reader-Cui7blz8.js","bytes":393,"sha256":"62f2cdf5789d993451cd457d068c3bf4f0d0f5c0317df9cf7c31c3c80444ee6f"},{"url":"/assets/papaparse.min-DjsMb7Yx.js","bytes":19392,"sha256":"2231230ccf3234c7cacc555e7b484fb5f088bd4a6a59b2b58e1e1ebdcd074ad3"},{"url":"/assets/parameter-summary-b-78_pS-.js","bytes":11336,"sha256":"6c2e455934069223235b5c9971a0d616576ce24b10f90d9bfc517ef83fd1d820"},{"url":"/assets/prompt-compile-Qh1L-ikd.js","bytes":1984,"sha256":"6c3f3c180cce8c005d47b6dc4169f58a62640c3ec8a21b2ec728baf11adaf434"},{"url":"/assets/provider-enablement-nrniG09W.js","bytes":873,"sha256":"4267f1f2948e1e5e5a0ed8f0edcfcf473656f7deb696c1712561f899901e71e1"},{"url":"/assets/pyodide.worker-UXA_A12b.js","bytes":13711,"sha256":"f2a326dd774bf8455e6df381b9182dcc950e980451eb05ddf6280cbe3fd80b53"},{"url":"/assets/repository-CnxhfSPH.js","bytes":1742,"sha256":"72d71d01ff43bea000e544623b3f0ff4770e1f2dd77f3cfe2c3b21aa46e542e7"},{"url":"/assets/repository-cgt-VWeZ.js","bytes":1158,"sha256":"e4ae764b88cc5fca899f5a565258e544b698a1dda058430666b696ada695a1ba"},{"url":"/assets/response-evidence-codec-DqWxAbaG.js","bytes":8724,"sha256":"9450a31d104cb483bbcb257c114208e74db292e9adfb9c1a68dcc7c26eac23cc"},{"url":"/assets/response-features-DxDKFRDu.js","bytes":1373,"sha256":"315e2ab6781c8ee9954de2e2de0c615c7016e1759bf1522e2233f44d4426c3ca"},{"url":"/assets/row-filters-DVNsrKUs.js","bytes":405,"sha256":"f0e85d49e328197830832f0f7a9dc7fb635806600dd0b7ba13099f10830e322f"},{"url":"/assets/run-estimate-DKY5ivMU.js","bytes":2517,"sha256":"46fbb33937bfd913cf5c7f1b72820468bc0bd4e424e76c2719d7e9d5b93aae04"},{"url":"/assets/save-file-l3u18tlL.js","bytes":2111,"sha256":"8740d3f37692306cb75c90f68fa9e1a316e9167cd7f9f1dd7d49817c2c485dd5"},{"url":"/assets/sql-wasm-C1U8OeUW.wasm","bytes":659806,"sha256":"0734155c83e493983d1f2ff5b09a4fab6e35a32e9449c7e4e545756439f62d73"},{"url":"/assets/tabular-export-CCS-vDO0.js","bytes":83328,"sha256":"bbae3f58fe14b55c4c77693528ffcf5f776ef3eeb7eb799f68070726bbecfe30"},{"url":"/assets/tauri-download-utilities-CRx6vnN_.js","bytes":2945,"sha256":"54931caa30a331bcc47cbe545f795c9f25fb5f215a4d7b0ba3daee16d037ceba"},{"url":"/assets/tauri-vendor-CP__BcEW.js","bytes":10816,"sha256":"38fcfb2777c16381a569a519391a725712914162b3fbc9b4a8185e27372c5460"},{"url":"/assets/templates-bt_nhxbQ.js","bytes":17115,"sha256":"9f4b2edd63fab0fb964e5077afbe8db06aa6f71c093745289af2e91d4f955f00"},{"url":"/assets/token-calculator-CmO4sECk.js","bytes":3032,"sha256":"6f742ff1b86ee7bed96d21d33ac95f76579e1481a234f11a40a0d22ae1139b30"},{"url":"/assets/token-counting-core-BeeAkvx0.js","bytes":2059,"sha256":"c8052b80fc6cfc99b77a4b1af98d9358137bdddc90c27b4a1d9e9a7cccb215dc"},{"url":"/assets/token-counting.worker-CL32tk3y.js","bytes":2037537,"sha256":"4eb4c6caa19e87792474a583c1ef0e8f8754c821cc4e44ae77901480066aca83"},{"url":"/assets/trial-bundle.service-U8udVbgz.js","bytes":20628,"sha256":"5551d64a8bae5868306bc9a7a5d69aeb4bf2dfe6ed2436128edca14bcd8ac8f1"},{"url":"/assets/trial-execution-lease-DJFPIiYI.js","bytes":699,"sha256":"da291f55a5e1adf240862f46db56a94b2cf8cdf78228785b6b1a4f5bd6115f31"},{"url":"/assets/trials-CXn8fnXX.js","bytes":17515,"sha256":"240a541c6bc1214e77715dd70e904957896e7c80408e697e0397200d3df13123"},{"url":"/assets/ui-vendor-BVzfaij3.js","bytes":986409,"sha256":"e99e83e4b5553778e93a0fb61af2b099430b2ceb685f1fa4779f2f926c20718d"},{"url":"/assets/useCrossTab-DpQfQVJp.js","bytes":671,"sha256":"7d728c0884580671fc4989dc8c875b9cf9653c97185bc03a1ef5acc2ce320e25"},{"url":"/assets/useHeatmapStyling-B4JF6BQx.js","bytes":19549,"sha256":"25b3f7838c240a3a71e1b8e005fdf53d836e816b9fac3982664489c0909e51a1"},{"url":"/assets/useLiveQuery-BU00zr_-.js","bytes":728,"sha256":"4af02295ca803c5263a854a4f7f92d698a403f2478d141c79a0d730e5d5450c0"},{"url":"/assets/useModels-8ZcHAhA6.js","bytes":1945,"sha256":"25c7518b32dd0b1e1c7693d37d8d54c3ac0890883150b1a3f7b0c0de8aac0d8b"},{"url":"/assets/usePlaygroundDraft-BhTxws_W.js","bytes":9224,"sha256":"9cb926211c25d6e114117d167ff82de30900ee7fda732bd22a4beb3608cceb0a"},{"url":"/assets/usePlaygroundDraft-D2kFkfbz.css","bytes":6941,"sha256":"2bff3340df02892a7c7da3edf2759a2cc62c3485141c6980eb2d8758cde9761b"},{"url":"/assets/useSpreadsheetPrompts-Dwaryq6z.js","bytes":3325,"sha256":"fe99ec22f8769868bc3c2cdc14a3b2f5f7f4788e061e993c538759793e82e2e6"},{"url":"/assets/useTemplateCommands-B8yFDfUh.js","bytes":1743,"sha256":"5e3a35e5bd5d652cc301edf1e61109eb8baa21af26b413065e1d008053d2432c"},{"url":"/assets/useTemplates-3qeo4DiB.js","bytes":3383,"sha256":"316be1935acdeeaf9a6bcb3408986c5628af498964a530f27a7de51eb2b89eb8"},{"url":"/assets/useThrottled-CiNjB2U9.js","bytes":244,"sha256":"ed1e91aef1de78d22586d12386c3fd657b15cc85dd31899fabb9904e4f0f0c4d"},{"url":"/assets/useTokenCount-D96uT3_K.js","bytes":3367,"sha256":"7647ea9278705af3423d1dd301fbeca2006d9577766d6510e2d454efb67030b9"},{"url":"/assets/useVariableListCommands-2lRiRqJN.js","bytes":10273,"sha256":"6fb0c8bca04a6cc99c67f72b24e4cb7075ab485628aac9ae15074c6410ae321e"},{"url":"/assets/useVariableLists-CrmZLwcL.js","bytes":1972,"sha256":"82ec30c4ebf56b60b68d781d1250c4ee1cc86e7170e8c604f4455335862b89ac"},{"url":"/assets/utils-vendor-CZWtWpZ-.js","bytes":42345,"sha256":"c3beb4db06a338c60f0166fad477219147edd734d1339aac5a3083db550b3152"},{"url":"/assets/vllm-server-B5wWYnjH.js","bytes":2045,"sha256":"8d05f4b8b851bf2411d3f66afe751bff6b821151c831391b845da6f612f6820d"},{"url":"/assets/vue-vendor-Du6N5Nak.js","bytes":108581,"sha256":"26f079c292f6cb9b8f32f9439a7cec32354a1ec91f115a0a607e7106a1602b63"},{"url":"/assets/vue-virtual-scroller-B6KXjDsJ.js","bytes":16628,"sha256":"c510364402a5023b38b6c3700724e74dcbd2caaa2e93370f104a19e59eef505a"},{"url":"/assets/vue-virtual-scroller-BCw0uU-l.css","bytes":1220,"sha256":"4d71315fd8c42dc3e7d0ba1e8cb831ad725c22c34cb76c8ff8dbce87d628abb4"},{"url":"/assets/webview-DSkDGi7j.js","bytes":16145,"sha256":"fb57e7b7607f6ee9bcd88be5f5af5fd27fb56d4cbbbbacd660014b565063c475"},{"url":"/assets/wizard-flow-C2dsB76B.js","bytes":2624,"sha256":"5390a67a65dff075219028bf0111ad6add5f4fbc107ce85e89a277080bfec8c5"},{"url":"/favicon-128x128.png","bytes":3706,"sha256":"bbbdeeb9b6966ec47cd61ff198fb0def1ea34d9a785aa8be877d0489fb319167"},{"url":"/favicon-32x32.png","bytes":1081,"sha256":"3c49bb0a85918d8c69f13a724c35395e0f28cbcf67f445ae38b50a3c71d07af2"},{"url":"/favicon.ico","bytes":16672,"sha256":"57222d5e378250fd4cfe1d63ea90269c2f1dfe6c1411998482868782d71a7708"},{"url":"/favicon.png","bytes":14488,"sha256":"98a188b69c38bb92f851f6acc230625f3872f75e4e2a1dbb6291bd40ff1f99b1"},{"url":"/favicon.svg","bytes":684,"sha256":"a9b3b819d4e9b63857d2303ec278c84afbd7957ee517160fad880f6de3206b7e"},{"url":"/icon-192.png","bytes":15066,"sha256":"a5ea9af435092fef44e73b3ccd9c406837e6761f52a7baaeeb61a70ba93d9735"},{"url":"/icon-256x256.png","bytes":19034,"sha256":"74472788a02991156831720912580413451f2d3dde2a3104b330d1dc7dc46fb8"},{"url":"/icon-512.png","bytes":16100,"sha256":"5f69f2d26d0c8945116ce3e93408eef4bec8014ed4e896aaa865df0dea14cc50"},{"url":"/index.html","bytes":2394,"sha256":"4e5599f06c69cbcbf3016c4c28e5341a9ba03724766772a3b6ac1e3328d8bd17"},{"url":"/manifest.json","bytes":1260,"sha256":"cf09d81ea03708d3f882f794c0eae4529378c6bda164a18006459102dc21f53a"},{"url":"/maskable-192.png","bytes":12217,"sha256":"f5a4eb0f2e68330466fb36aec9757a73e43ddd9a71cc1613af7c874ca423a339"},{"url":"/maskable-512.png","bytes":36502,"sha256":"fe2e9671e8283eeb07138502e2173a27dc10973119743b6bebed5069ae90742d"}]
const VENDOR_CORE_ASSETS = [{"url":"/vendor/pyodide/0.29.4/json_repair-0.63.4-py3-none-any.whl","bytes":51295,"sha256":"0f374f3eee21454aef0a5d72c06b8689b660a1788f80ab392639e3f7d5c5d458"},{"url":"/vendor/pyodide/0.29.4/manifest.json","bytes":2880,"sha256":"56a42868565c1862c7dadb3602ae003aacfacae3d3ed67962eb0a5f14273ea83"},{"url":"/vendor/pyodide/0.29.4/micropip-0.11.1-py3-none-any.whl","bytes":115486,"sha256":"a5569ea4002b9cdd6cf50eda0c14fb3fcb0da9d8c702feadcfd04459b4c3040a"},{"url":"/vendor/pyodide/0.29.4/pyodide-lock.json","bytes":4572,"sha256":"2ff40666b8389b574feb3569bb2c486590b0e6e32f27f533d1fa351480744b33"},{"url":"/vendor/pyodide/0.29.4/pyodide.asm.js","bytes":1080165,"sha256":"7bb324fa3ce56dd6815c30b38adf2dc81ad03cf0d410ef834bb9e697941af7e6"},{"url":"/vendor/pyodide/0.29.4/pyodide.asm.wasm","bytes":8647684,"sha256":"10090fe41e019ae669d512e1f747021a8db2aaab0f6dd6f85fa9368c55d681e3"},{"url":"/vendor/pyodide/0.29.4/pyodide.mjs","bytes":17616,"sha256":"8fdfed5eaf81bde14bcdeaeea11f2672675b2362248f8537446b6fda5e4a4751"},{"url":"/vendor/pyodide/0.29.4/python_stdlib.zip","bytes":2424002,"sha256":"92cb24faa546818f3ef4050fd5bd2b6487bd2042efed2113af141d035f30efb4"}]
const VENDOR_OPTIONAL_ASSETS = [{"url":"/vendor/nltk-data/corpora/names.zip","bytes":21326,"sha256":"0eec7e958b34982662b8f05824ae64642dea097b08057ade65c252191c5fe7ca"},{"url":"/vendor/nltk-data/corpora/nonbreaking_prefixes.zip","bytes":25437,"sha256":"62dd9fe11b21d201ca26cf2351595512965d5fe064f9d6ce1873c6231b46d869"},{"url":"/vendor/nltk-data/corpora/opinion_lexicon.zip","bytes":24947,"sha256":"7a5da68d53016c5d1fca38f7dd81844cff73466371f90968d1ef15c85b873193"},{"url":"/vendor/nltk-data/corpora/paradigms.zip","bytes":24902,"sha256":"5875c44cd547b6a8fdde48f8f798fe45bcad7cb232a93ee5fae17fed130c9870"},{"url":"/vendor/nltk-data/corpora/stopwords.zip","bytes":37733,"sha256":"48c0e52d8b52546e827f53761fb30300c0ab94f70660d28bd65ba0a86270946b"},{"url":"/vendor/nltk-data/corpora/swadesh.zip","bytes":22828,"sha256":"0b69919501a098f25d2abad9edb84689e1ed44915ca1c65c7832d2bf9d1de3b9"},{"url":"/vendor/nltk-data/grammars/basque_grammars.zip","bytes":4704,"sha256":"40ec8a0e92079f32a6900189e8551909506e727b19652f28641fcd825a374ec7"},{"url":"/vendor/nltk-data/grammars/book_grammars.zip","bytes":9103,"sha256":"cc63b32d680888c04b3c332218d645a9f9db8571ffe7229808391c889796ffbd"},{"url":"/vendor/nltk-data/grammars/large_grammars.zip","bytes":283747,"sha256":"5a81e5278757fafe6e8f19b16f6e4363783635ee332c5c238a30e190f735da59"},{"url":"/vendor/nltk-data/grammars/sample_grammars.zip","bytes":20293,"sha256":"8c3e4fecdc47ef1d262401eda08bde995cf4ed912a7934a32905263485240872"},{"url":"/vendor/nltk-data/grammars/spanish_grammars.zip","bytes":4047,"sha256":"4207035d8795d37000c06391d97b068ae470a43db697d96473018f392552b742"},{"url":"/vendor/nltk-data/help/tagsets_json.zip","bytes":13239,"sha256":"6b80fb9ed475e4e811fbd4429100313844988cf7a8ab36728bcc75cecc8220f0"},{"url":"/vendor/nltk-data/index.json","bytes":2988,"sha256":"75dac38e8d7bcbb73ebf83f907c00a7947f5ea622e39204c7eff075d508a44c1"},{"url":"/vendor/nltk-data/sentiment/vader_lexicon.zip","bytes":90486,"sha256":"8adba4294eef3964d820bf655e37e61bdc3a341994356af59b74fb3b4a36ce5c"},{"url":"/vendor/nltk-data/stemmers/rslp.zip","bytes":3805,"sha256":"f482f9666a2a76cdd4acab16b01a44b002550ebaac29906dbd5a1bbc281e4f8b"},{"url":"/vendor/nltk-data/taggers/universal_tagset.zip","bytes":19095,"sha256":"d490e1ae8f5625dcdfdda04be15c22a2aade8c2561a36a61edcdf0c7d6aa8352"},{"url":"/vendor/nltk-data/tokenizers/punkt_tab.zip","bytes":4319076,"sha256":"e57f64187974277726a3417ca6f181ec5403676c717672eef6a748a7b20e0106"},{"url":"/vendor/pyodide/0.29.4/beautifulsoup4-4.13.3-py3-none-any.whl","bytes":104396,"sha256":"d51d13768fd4cdf3fd4370f9d5b2b4f42a97c3a450eead1a6a691685cee69c99"},{"url":"/vendor/pyodide/0.29.4/lxml-6.0.2-cp313-cp313-pyemscripten_2025_0_wasm32.whl","bytes":1637504,"sha256":"726fd93726e98fb9472d6ded592bc1a564e7e1bf1895bd51fb86cd0b03aac43f"},{"url":"/vendor/pyodide/0.29.4/msgspec-0.19.0-cp313-cp313-pyemscripten_2025_0_wasm32.whl","bytes":129627,"sha256":"28f35d34d638eb6228a9e5b8a33f27477d11620d2c722c298d1df79bee36a8a4"},{"url":"/vendor/pyodide/0.29.4/nltk-3.9.1-py3-none-any.whl","bytes":1225564,"sha256":"85d7fd659d938a1a0b003d1c67d600f7bfb1dc5b98bf4cd27b7e67a82ee3dd5f"},{"url":"/vendor/pyodide/0.29.4/numpy-2.2.5-cp313-cp313-pyemscripten_2025_0_wasm32.whl","bytes":2823762,"sha256":"800c98edc0c864dfa49f07005680c699b4b42b84eae1f8cb19d35b3634e7f05c"},{"url":"/vendor/pyodide/0.29.4/orjson-3.10.16-cp313-cp313-pyemscripten_2025_0_wasm32.whl","bytes":134365,"sha256":"7ca4fbc865d41c417ab1d8252a55d360c850f62ff96d24d33cf2c6b1be6c1665"},{"url":"/vendor/pyodide/0.29.4/regex-2024.11.6-cp313-cp313-pyemscripten_2025_0_wasm32.whl","bytes":200280,"sha256":"bd05caf01bfb89d74aa3db160ebae3ae343a35540c98657f08167ba4c4ce325d"},{"url":"/vendor/pyodide/0.29.4/soupsieve-2.6-py3-none-any.whl","bytes":36185,"sha256":"127cca016cc103ef5e3ea165b02f2263f4b38f206a05ee05badc3e6c39f92ad1"},{"url":"/vendor/pyodide/0.29.4/sqlite3-1.0.0-cp313-cp313-pyemscripten_2025_0_wasm32.whl","bytes":560803,"sha256":"3d64fee45743c2d9662110709086b342a226389253b0ea7f531a92845b008fea"},{"url":"/vendor/pyodide/0.29.4/typing_extensions-4.15.0-py3-none-any.whl","bytes":44613,"sha256":"42190f892f6219350c50e107954f57cb6196acac818fece4a7d21689c94f71de"}]

const CACHE_PREFIX = 'auditomatic-pwa-'
const RELEASE_CACHE = `${CACHE_PREFIX}release-${RELEASE_ID}`
const VENDOR_CACHE = `${CACHE_PREFIX}vendor-${VENDOR_ID}`
const COMPLETE_MARKER = '/__auditomatic_offline_complete__'
const CORE_MARKER = '/__auditomatic_offline_core_complete__'
const OPTIONAL_MARKER = '/__auditomatic_offline_optional_complete__'
const LEGACY_CACHES = new Set([
  'auditomatic-release',
  'auditomatic-release-dev',
  'auditomatic-vendor'
])

const appInventory = new Map(APP_ASSETS.map(asset => [asset.url, asset]))
const vendorCoreInventory = new Map(VENDOR_CORE_ASSETS.map(asset => [asset.url, asset]))
const vendorOptionalInventory = new Map(VENDOR_OPTIONAL_ASSETS.map(asset => [asset.url, asset]))
const vendorInventory = new Map([...vendorCoreInventory, ...vendorOptionalInventory])

/**
 * Whether the optional vendor tier has been requested in this worker.
 *
 * Set by the PRECACHE_OPTIONAL message (an installed PWA at launch) and by the
 * fetch handler the instant any optional asset is fetched (a tab's first
 * numpy/nltk import). Each worker instance starts with it false; the cache it
 * points at persists independently, so readiness never depends on the flag
 * outliving the browser session.
 */
let fullVendorRequested = false
/** Coalesces concurrent optional-tier fills (install-trigger + fetch-trigger). */
let optionalFillPromise = null

function sameOriginPath(request) {
  const url = new URL(request.url)
  return url.origin === self.location.origin ? url.pathname : null
}

function bytesToHex(bytes) {
  return [...new Uint8Array(bytes)].map(value => value.toString(16).padStart(2, '0')).join('')
}

async function verifyResponse(response, asset) {
  if (!response.ok || response.type === 'opaque') {
    throw new Error(`${asset.url} responded ${response.status || response.type}`)
  }
  const bytes = await response.clone().arrayBuffer()
  if (bytes.byteLength !== asset.bytes) {
    throw new Error(`${asset.url} size mismatch: expected ${asset.bytes}, got ${bytes.byteLength}`)
  }
  const actual = bytesToHex(await crypto.subtle.digest('SHA-256', bytes))
  if (actual !== asset.sha256) throw new Error(`${asset.url} sha256 mismatch`)
}

async function fetchVerified(asset) {
  const response = await fetch(new Request(asset.url, {
    cache: 'reload',
    credentials: 'same-origin'
  }))
  await verifyResponse(response, asset)
  return response
}

async function cacheInventory(cacheName, inventory, identity, markerUrl) {
  const cache = await caches.open(cacheName)
  const marker = await cache.match(markerUrl)
  if (marker && (await marker.text()) === identity) {
    const entries = await Promise.all(inventory.map(async asset => {
      const response = await cache.match(asset.url)
      if (!response) return false
      try {
        await verifyResponse(response, asset)
        return true
      } catch {
        await cache.delete(asset.url)
        return false
      }
    }))
    if (entries.every(Boolean)) return
    await cache.delete(markerUrl)
  }

  const queue = [...inventory]
  const workers = Array.from({ length: Math.min(4, queue.length) }, async () => {
    while (queue.length > 0) {
      const asset = queue.shift()
      const existing = await cache.match(asset.url)
      if (existing) {
        try {
          await verifyResponse(existing, asset)
          continue
        } catch {
          await cache.delete(asset.url)
        }
      }
      const response = await fetchVerified(asset)
      await cache.put(asset.url, response)
    }
  })
  await Promise.all(workers)
  await cache.put(markerUrl, new Response(identity))
}

/**
 * Report whether every asset in `inventory` is present and valid, independent
 * of whether `markerUrl` was ever written. Truthfulness over speed: assets
 * cached on demand (the fetch handler path) must count toward "complete", and
 * a marker that lied once must not keep claiming completeness.
 */
async function cacheIsComplete(cacheName, inventory) {
  if (inventory.length === 0) return false
  const cache = await caches.open(cacheName)
  const entries = await Promise.all(inventory.map(async asset => {
    const response = await cache.match(asset.url)
    if (!response) return false
    try {
      await verifyResponse(response, asset)
      return true
    } catch {
      return false
    }
  }))
  return entries.every(Boolean)
}

async function offlineStatus() {
  const [appReady, coreReady, optionalReady] = await Promise.all([
    cacheIsComplete(RELEASE_CACHE, APP_ASSETS),
    cacheIsComplete(VENDOR_CACHE, VENDOR_CORE_ASSETS),
    cacheIsComplete(VENDOR_CACHE, VENDOR_OPTIONAL_ASSETS)
  ])
  return {
    type: 'OFFLINE_STATUS',
    buildId: BUILD_ID,
    releaseId: RELEASE_ID,
    vendorId: VENDOR_ID,
    appReady,
    coreReady,
    optionalReady,
    fullVendorRequested,
    // The boot contract is the shell plus the core runtime every parser needs.
    // The optional tier only gates "ready" once a power-user signal has asked
    // for it (PRECACHE_OPTIONAL or a fetch of an optional asset).
    ready: appReady && coreReady && (!fullVendorRequested || optionalReady)
  }
}

function reply(event, message) {
  if (event.ports && event.ports[0]) event.ports[0].postMessage(message)
  else if (event.source) event.source.postMessage(message)
}

/**
 * Fill the shell and the core runtime every visitor needs.
 *
 * `allSettled`, not `all`: the install/retry event's `waitUntil` only extends
 * the worker's lifetime until the awaited promise settles. Racing two
 * `cacheInventory` calls with `Promise.all` lets the loser's rejection settle
 * the `await` while the other call is still writing -- the worker can then be
 * terminated mid-write outside any extended lifetime, corrupting whichever
 * cache was still in flight. Waiting for both to finish first, success or
 * failure, keeps every cache write inside the event's lifetime and means only
 * the side that actually failed gets cleaned up.
 *
 * The OPTIONAL tier is deliberately NOT filled here: tabs must not download
 * every non-stdlib package just to visit. It fills on request only —
 * PRECACHE_OPTIONAL (installed PWA at launch) or the first fetch of an
 * optional asset (a parser importing numpy/nltk, an NLTK-data hydration).
 */
async function fillAppAndCore() {
  const [release, core] = await Promise.allSettled([
    cacheInventory(RELEASE_CACHE, APP_ASSETS, RELEASE_ID, COMPLETE_MARKER),
    cacheInventory(VENDOR_CACHE, VENDOR_CORE_ASSETS, VENDOR_ID, CORE_MARKER)
  ])
  if (release.status === 'rejected') await caches.delete(RELEASE_CACHE)
  if (core.status === 'rejected') await caches.delete(VENDOR_CACHE)
  if (release.status === 'rejected') throw release.reason
  if (core.status === 'rejected') throw core.reason
}

/**
 * Fill the optional tier, once, coalescing every concurrent trigger. A failure
 * leaves the existing partial entries and the marker unwritten so the next
 * signal retries; it must NOT delete the vendor cache, which already holds a
 * good core tier.
 */
function fillOptionalTier() {
  if (optionalFillPromise) return optionalFillPromise
  optionalFillPromise = cacheInventory(
    VENDOR_CACHE,
    VENDOR_OPTIONAL_ASSETS,
    VENDOR_ID,
    OPTIONAL_MARKER
  ).catch(() => {
    // Keep existing (verified) entries; the next trigger re-fills the rest.
  }).finally(() => {
    optionalFillPromise = null
  })
  return optionalFillPromise
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    if (APP_ASSETS.length === 0 || VENDOR_CORE_ASSETS.length === 0) {
      throw new Error('production offline inventory was not injected')
    }
    await fillAppAndCore()
  })())
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys()
    // Activation only happens through the coordinated ACTIVATE_RELEASE flow:
    // the update coordinator drains every tab's leases and waits for
    // controllerchange before any tab depends on the new release, so no
    // client can still need bytes from a prior auditomatic-pwa-* cache by the
    // time this runs. Keep only the current release/vendor caches plus
    // whatever isn't ours.
    const stale = keys.filter(key =>
      LEGACY_CACHES.has(key) ||
      (key.startsWith(CACHE_PREFIX) && key !== RELEASE_CACHE && key !== VENDOR_CACHE)
    )
    await Promise.all(stale.map(key => caches.delete(key)))
    await self.clients.claim()
  })())
})

self.addEventListener('message', event => {
  const data = event.data
  if (!data || typeof data !== 'object') return

  if (data.type === 'GET_OFFLINE_STATUS') {
    event.waitUntil(offlineStatus().then(status => reply(event, status)))
    return
  }

  // An installed PWA opts into the full parser inventory at launch. The reply
  // carries the status AFTER the fill, so the page can await one message for
  // "everything is ready offline".
  if (data.type === 'PRECACHE_OPTIONAL') {
    fullVendorRequested = true
    event.waitUntil((async () => {
      try {
        await fillOptionalTier()
        reply(event, await offlineStatus())
      } catch (error) {
        const status = await offlineStatus()
        reply(event, {
          ...status,
          error: error instanceof Error ? error.message : String(error)
        })
      }
    })())
    return
  }

  if (data.type === 'RETRY_OFFLINE_CACHE') {
    event.waitUntil((async () => {
      try {
        await fillAppAndCore()
        if (fullVendorRequested) await fillOptionalTier()
        reply(event, await offlineStatus())
      } catch (error) {
        reply(event, {
          type: 'OFFLINE_STATUS',
          buildId: BUILD_ID,
          releaseId: RELEASE_ID,
          vendorId: VENDOR_ID,
          ready: false,
          error: error instanceof Error ? error.message : String(error)
        })
      }
    })())
    return
  }

  if (data.type === 'ACTIVATE_RELEASE' && data.buildId === BUILD_ID) {
    event.waitUntil((async () => {
      const status = await offlineStatus()
      if (!status.ready) {
        reply(event, { ...status, error: 'release cache is incomplete' })
        return
      }
      reply(event, status)
      await self.skipWaiting()
    })())
  }
})

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return
  const path = sameOriginPath(event.request)
  if (!path) return

  if (event.request.mode === 'navigate') {
    // Only the app's own document. The router is hash-based, so the app is
    // always '/' (404.html sends strays to '/index.html'); every other page on
    // the site, such as /download/mac/, is a plain page and goes to the
    // network untouched. Answering those here served the app in their place:
    // a navigation fetch returns redirects unfollowed, so GitHub Pages' 301
    // from /download/mac to /download/mac/ arrived as a status-0
    // opaqueredirect, failed the `ok` check below, and got the cached shell.
    if (path !== '/' && path !== '/index.html') return
    event.respondWith((async () => {
      try {
        const response = await fetch(event.request)
        if (response.ok) return response
      } catch {
        // Use the immutable release fallback below.
      }
      const cached = await (await caches.open(RELEASE_CACHE)).match('/index.html')
      return cached || Response.error()
    })())
    return
  }

  const asset = appInventory.get(path) || vendorInventory.get(path)
  if (!asset) return
  const cacheName = vendorInventory.has(path) ? VENDOR_CACHE : RELEASE_CACHE
  event.respondWith((async () => {
    // Requesting an optional-tier asset IS the power-user signal: a parser
    // importing numpy/nltk, an NLTK-data hydration, a json_repair install.
    // Fill the whole optional tier in the background so offline all-packages
    // works after this one online use. Served lazily (online or from cache)
    // regardless, so the current request is never blocked on the 12MB fill.
    if (vendorOptionalInventory.has(path) && !fullVendorRequested) {
      fullVendorRequested = true
      void fillOptionalTier()
    }
    const cache = await caches.open(cacheName)
    const cached = await cache.match(asset.url)
    if (cached) return cached
    const response = await fetchVerified(asset)
    await cache.put(asset.url, response.clone())
    return response
  })())
})
