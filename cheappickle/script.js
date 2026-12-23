document.documentElement.classList.add('js');

const CDN = 'https://imgproxy.fourthwall.dev/';
const img = p => CDN + p;

const IMG = {
  hoodie1: img('AJXro-7YEZjWKesfOjhOqaw122HsLN1smE95cZk2gEU/w:1920/sm:1/enc/aCsQxZQvzorsaqer/YADpczcWqpq9Nwrp/Pd38ctaStg4p3nYb/XklNKkEwukAFxWFc/l-ik0Y-OT3A4WG72/l2cSFhlNmgKax7z7/ASS8vbW99ndeXyWL/GaAznopcjHsjRV3w/hILQzon7fl9ymwZG/pSEc_D_yICHoV6-3/pqlBNxAE7g5Fhdk9/OQOy1rxPXB1DewiR/sXWptTIpB1_hAKPo/h7wc8Q.jpg'),
  hoodie2: img('SavFmbIA_ltBkGG4hfMIYZkf1n3-8h8m1Ju583mo42A/w:1920/sm:1/enc/mv3xqEONAr6WGd4l/26oPQjZ0YMw6KBlF/IYxajCNilqEvpICy/sb9tRdrRGG3Qt1RA/rpW-LvZJbtW15fjk/GQMtJGqfPIcnEqzq/o9jQsOQG9B5td4Lx/6-7TdtvqFAY4ntnu/q17aAOlGaqVkrWZJ/1zPfCGWGFVJZTbHS/bZxkQSg4oZNMQuTB/zKY4Ok24t2Xyw6Ai/u0NZ4HUaLJPLLw5C/pr5bRQ.jpg'),
  hoodie3: img('LmC20O23V9w9I2xYEiyxRiUqpRJkA-LXa4Mo5p8mKKw/w:1920/sm:1/enc/13HWnB8ILPkgt4aU/ObPT5kBzi1YLOwUY/7veseok3eZpiI6kH/Wx_Bvh30hQ3y6S7n/jAZbPOD4rKt0bAAq/t5G4xrcfcenMxxyJ/1WScM7qpFbZaQ4dW/yh0TfFop28tNSUew/iIJ_nrLsw7q4206q/cZfnpRsf794kQUnO/apoxlYUT8Na8lESK/GSBkMlDy0z0f5sVf/Pa3PVbQxXDOkaBLy/CjaNOQ.jpg'),
  hoodie4: img('4MHcmSfWQyl3P57MeR_3bvWL477amvNJp_tlVDyo0Ls/w:1920/sm:1/enc/Bwm0ph9IpqQDl94o/9G3Eruhk7AvBVi78/rPjz_dMxyTMtf8bF/E4224VaH35Jlxg8q/s-Kz_4aOtSY8nRfV/dOJ3mmnm1So8RJZm/7HLQJinQ5WsQcXrU/sngxkh1LHVLXl3Sx/g13k8oVUGs57joQm/RlxoBHmqM7MYrNY0/ZzdH3BrY70bgu0cu/ablMefWuO1FUqO6e/slpyzoV2VlI37ilK/1efKBg.jpg'),
  hoodie5: img('V0MH2SBTf9TZQVmWjuG3sBMsK9XxD4Vmk4pPrRhCykg/w:1920/sm:1/enc/rRXbxs0n7svI5nRp/VT25i7qh3wnJC2sO/D2Aosc0r_lyamUsi/sbpexE_4C42MXJw9/go1bN9GOnnhFUSn8/65AA-8Lac1Fqf-9d/d2F9u-aoMSmcQdWh/yAKtk_9X7EFao0dp/lt9WNFJwEPPoxpLb/l3vODEqQLSkrmaRv/JjVLuSt1foGT-0H0/ICnm02vQ3Nxiehao/zSSgVOTzC82rpsMY/gTh2Nw.jpg'),
  tee1: img('guwf7QHiGgVjH77B6Wrv_N2irVCKtJwENt6hBihBOws/w:1920/sm:1/enc/p_O2mjVWny9HkULG/d2fu4zYUZ_S2_YnU/fVLy94_Fol3Xpa3d/fm2m_LQJatYhwP_N/W74ZusvUjcWVSRHV/P-CLgeTAyTq8nhbs/7Dk0b_XbyOg15_cT/ajO6-JTGoIybFC6O/dxDoUn4mgMSj8zPy/CcXr9O_VC1hK36KL/x-O5GSVGcWFOtGGx/K6QYNlnTZe6nOUT5/HqsZ_pn962AKUF4F/-vvTww.jpg'),
  tee3: img('k5zWkpkg71jv2IIVe-RjMj4BYQAQOsKKzrT-8-uAJFo/w:1920/sm:1/enc/F-KcN4-t7ajRKO1C/2yLprhYGyiPa3wdw/4PKDZ2UeqCTRPh7W/Vn6oRoaCABzaLg-h/qJdD_0KdP2ruMgeN/3RATg0XxxJkIw2sP/Z_ADULAxiD0kIYA4/zhITe5luw8DoMGg9/i-JWAmC1jKPf95DQ/ZWNsFhcAuibbOPTm/IoOZq0YBSNACTjHa/N_f0jDYzbM2ylXX0/-UiEYIzx0rbxgtcZ/AvWAyw.jpg'),
  tee4: img('3ZUa7wPIgHUTOP-ZuKOs_ntvBHo3zEe0KroLtt0et28/w:1920/sm:1/enc/R5JSt35A6oRfDrT-/mem39n1sq8S7NK4b/Y86QEL8aKdVyzNUa/bhZkNsyPVymBVe11/i_GevhKFKl1Ymg7C/jRjMwK6la4OAXxwa/i2sxkjWMIzvvJ7XB/DSxDoNb0zEJopPI3/pThYw9Lz38RDoBni/K-hBR3sUk_Il2zr4/t2WjKpEmX2lfpYB-/K7sly2HaSl50SqLR/udh10fO1sm7OefBd/QXASJA.jpg'),
  phood1: img('0w6z0kp0-tvD7Q5tcpdMx0IaZ_L1Hg152yYZPmXkAfY/w:1920/sm:1/enc/O37vWbSA-5CSBbcm/gOwAHQ9mC20kzFoC/tRROurZywiPVFDAE/f8CJpxo89gzfIkSs/Iv0j6rBjPjTpCMJA/1tofOVbUUaA4Yf-O/2JeZWbIuiLxM0oax/jxE4xiNnfFSAdqNR/i1z4GxrC01hDhGCZ/3uoUU2ogTx5EqSpV/V_eTrdGWHTC6SFoU/bEgzYv-TicG_5k6h/qrSgWR4cIAW39uSZ/Annqmg.jpg'),
  pshirt1: img('G3lAcvH43rbDsWXHSDV5pAZBJetrGle7prL1HXAz7EQ/w:1920/sm:1/enc/SjXV4modswSJr9Vt/D2YLyokJGz9Vnq73/Dh_psMrfy1LsMVT9/WJF18u24y6xAby2s/DaQ1EvEimjYF0cn1/pT43XaRCiqVtxefa/aPuqM572h_BKEI0x/OThBuihJUb9y4uwx/LxxXLKmG2pIVwWlZ/TUVgxYMyzYFQqLr_/Y4KPnrpfmEf4TZIl/1-Dd_moiCBnBRtU8/N67PztwMilzIk6H9/P69jjw.jpg'),
  beanie1: img('9yuIIjX6VCFaZhuY_7D43b2sFPz_XTfdbT0N2u6yRJc/w:1920/sm:1/enc/ULS-ueeZ-uftbm2i/dEOl2AUHRgJvlkRU/Z2KFQdsfKaYNre_A/pWc1euHZR-J2FxuP/Zaa1VW4V9ulTO6kR/TwWeILCBRvibtTGu/1EGk2jsVqdNtfHnD/_5xR9HKMYiYi-nvB/cCfwwbMSlB32c2el/HAg9d0P93km-ivKd/SCF7YJwSPBiGJhE0/F2M1fA71BTfc5dWu/4MjUESNNq9WSvLx5/2I5A9FV3mPneWI0a/9gZD8dEsl-E.jpg'),
  mugB: img('6BkQFl2wfNrjzu-vdlviWXTsqGDiRZrdQyPw_u7LLyE/w:1920/sm:1/enc/wNm1DWmNOlMDB0da/HPDYveP85iCbACkY/89hNEBXIBkgPSkiY/Ff1R0SWYSe7SKqPT/KE299qU2b-2yUqEQ/1UW9P8n-Wr5gQzg4/7x9eVwLEcExrXOoW/i4kPkJFlD7v0PXHX/FeVnO4FMyxXeaLDB/_Xhmra9OCsqGnp49/0B0uXjAkFmLXnBfJ/unnygQqhQ34QMyjs/MqQhIzI80TroYOQ8/uLLXRAYqHxIUe5qq/KxAB7uQKhp0.jpg'),
  caseC: img('LDDXY-kP4KNK7eHz1KesG4ZZPBzwFozfZG9zL5OPHFE/w:1920/sm:1/enc/w7gNZSBFxBo2tCud/HqkXtULhLdUAZcks/9rfiDqwMxuYr3aZ1/U0Afn4cRFG7U9Ciu/u5RQMOqTMp9ysFrF/Aqe91GblCqb-Qnej/I_G50uWK_i5fNm5F/x8wYV_gxAMA0gBLR/FrtIcw7NEJG_tHDH/DUY-0kO6dBehcFNu/HVrmB_8dWaDo_iU-/OVm2eKPebIkkVEKw/Op09ctR1jLrv0Qhe/VrmSR66ZwU4K1H_c/7bqSjvoSNc4.jpg'),
  stHalf: img('hodE0c5jtmwj3TVtI8RujkdzwdZ0NR1cbXSFCnPVDF8/w:1920/sm:1/enc/NPkwTfnebY9VAwlc/4aCdwGLLYerbkUhf/iYRXXkyPjg0D5p0G/HP5hb0QyKMUZB9og/hW-D6o506SEmhrPC/TS9FxAW9f0IMn74l/rHlGlgZsKgwTURTa/ecvPlwMVkXhYOAgY/N96izhGUgAWakS6H/vWhyba5IAExNixIq/mNc_Y7jDmdqWc7hh/pTIEhojSmPq6YxbA/4jrxbhuW2rQJLilZ/BJL94TEDWMveismn/2Z-SiOcLpYg.jpg'),
  stSad: img('YWWc72CICgb7x1pFHNPNyq7cYLhbQ6yzR3SZ_v6WcvU/w:1920/sm:1/enc/nWc47khukUQCcqDh/DZglht6ralHp5zbH/9Q5dkkP1VQIp-JjF/OjDzR_gBEVMjF8F2/oCRn3vWJn09EKRH3/zAxZNNMfmagfpmW1/yW2POLN_UQ7kSk__/SHrxxaNVHFzJ5HoI/BTjvFT0AlIe6AghK/n--slykoxUtWU5J9/isHSsnTtaT9peZz2/chQEz6jHaS5cKuib/1FFGaZFlkOjrQ11T/vYNO110HUq6wJpoD/b9onRT1mZrQ.jpg'),
  stHappy: img('MqXFl4PgGZb3q6cpGgWLfQNPwU7olcmsX0xzRoGZnmk/w:1920/sm:1/enc/i_4KpUh8cR084VCP/F0wvE8PtXKBGkj_l/s2PxA_Z_TH2G15E5/VI20uQTWHd6KsI5M/sU9pIVAFrmlBLKP5/N6q3-4D0GzSzyCwR/G09VkkxBxlhmx0NG/ftbkiI9fSgGw3Mu3/oyJHxEHAAWk9FkXJ/MZrej__htClAPrrf/t32XhoGYUTeVPB0s/3B_qwWZO8VGhXu5u/DIkjEFRpkN2avgoq/mTkNb1Z1XwvTz6-S/1VgDfr9HmuI.jpg'),
  stWow: img('GUERZVIx_-d48c71mqweV7YVec4iqpyCOHMG01Ic6_0/w:1920/sm:1/enc/Fkwk1q6atlJYMlWl/kr-2N-f6EXaP5hrh/c8X654_lagJj-tFj/qud7UGcyAUZKzXlD/lVrd2inQz_zL7Qz9/uUYCugxI59zUyvQC/5u9ScKGbJmFQGZdW/IMCUsmLwE8pXQAEO/STDw8LZ4beJ2AfeA/ya75UfJa0B97TTM6/JeSjE3anhfB8zThc/rOPqCwaN-BgwTS8s/xvq0HqDgh5TpzdNR/teYvLoUZ5UML7A9h/9nRnbK8Xqg4.jpg')
};

const PRODUCTS = [
  {
    n:'Embroidered CheapPickle Hoodie', p:42.99, c:'hoodies', note:'7 colors, S to 3XL',
    colors:[
      {name:'Vintage Black', hex:'#43413d', img:'AJXro-7YEZjWKesfOjhOqaw122HsLN1smE95cZk2gEU/w:1920/sm:1/enc/aCsQxZQvzorsaqer/YADpczcWqpq9Nwrp/Pd38ctaStg4p3nYb/XklNKkEwukAFxWFc/l-ik0Y-OT3A4WG72/l2cSFhlNmgKax7z7/ASS8vbW99ndeXyWL/GaAznopcjHsjRV3w/hILQzon7fl9ymwZG/pSEc_D_yICHoV6-3/pqlBNxAE7g5Fhdk9/OQOy1rxPXB1DewiR/sXWptTIpB1_hAKPo/h7wc8Q.jpg', hoverImg:'SavFmbIA_ltBkGG4hfMIYZkf1n3-8h8m1Ju583mo42A/w:1920/sm:1/enc/mv3xqEONAr6WGd4l/26oPQjZ0YMw6KBlF/IYxajCNilqEvpICy/sb9tRdrRGG3Qt1RA/rpW-LvZJbtW15fjk/GQMtJGqfPIcnEqzq/o9jQsOQG9B5td4Lx/6-7TdtvqFAY4ntnu/q17aAOlGaqVkrWZJ/1zPfCGWGFVJZTbHS/bZxkQSg4oZNMQuTB/zKY4Ok24t2Xyw6Ai/u0NZ4HUaLJPLLw5C/pr5bRQ.jpg'},
      {name:'Black', hex:'#080808', img:'yIVBZV-S8uQiK6paHRk4nJia_DYSZZq-iMT7PoC0bKw/w:1920/sm:1/enc/ojNN6B2syoAop1dy/v_L1LgfA-_imVUFT/b7W_P-yNO_sz9MXF/huQn1W1VlvnJsE2A/NCa_ET6QPRjTXIdI/iUfCZhbaH8ebNQv3/ZSaY6XqZHsoNZctK/jdWmHaW5F_xuhAQ4/EH3ymDrGA2vNj1Hg/48YxQwnfIOYk3RZM/RnzVuiRxHI1GbxOg/LXce8IWg-chyzEvJ/YxWfcDTWtJzSm-71/P2qLFaIkpPYIbTk1/-mWlLfjfsZY.jpg', hoverImg:'lPFb0IxhwdOcUS34eVXod7s0rdP06MkPcuCGJ4ZkaGg/w:1920/sm:1/enc/mzbMvwSV1YkgC447/AtxqHrA6MB4nLr9s/PMHq5U9aehAdWidu/zgdm0GpvFVvri-wc/ep04me3o2oQeE7lu/dpgIFgIs3yh2VQkG/kuQcq1W7UCg4XTZ3/p54Eeix5DUJLulF3/Kqovj8zyiuaPdXV0/_rRgHgK6iqepr9gw/dw2MkJ1kZCHZ8NFu/pYxtyh7K4oCqQMxM/4IPyknSSftAfNFBM/vz1OQLMTAIPvja9D/0W95iQEF9aI.jpg'},
      {name:'White', hex:'#fefefe', img:'ljtGILHOaZ9azRGXJnNcG507h2zxZtMTRjS-I3VuSA4/w:1920/sm:1/enc/iu02tbobLJN_P2U0/8fw_HiGCdVjfi0CP/BdD3xMptl91-qE-f/x41u5UPQcLQnzH-C/eoOfmbf4WRmTz3vX/dA9Kjb6pMRjVzZ84/kjJpqXwcUhalmtqr/akLOD5xKtuo10pbo/sHBHv0go8kLPzmCG/SQ9c2evS6iHBji2E/Y1jzpwN1eF29yEKU/yfHiGdNZd5InZKkc/lHQ_3a1VvsqYG_x2/HmK3cxVIv9-hefU8/Ac5jY8us_mU.jpg', hoverImg:'KAgPmm37eaSiPQ_fJNKl-xRkWJj-C1dlpyN3XTyVwds/w:1920/sm:1/enc/1L58yfDEPeYILhBE/9_AUsxFzlXwNuwUr/VQnC7-tloddm3HpH/HzWTodqjjANtcqds/Ap_3sJZCO7_MTNNb/1dPFrK50kdS0oqFq/BONOJkFZsbdPQ30K/T1IXpPWpea0R7xlR/WsVpncp7BXI_N4nk/wmfLBFvMYGIdDmdM/1oRrhcdLg4N8aFqF/7lZkW0Cz05FOfV4y/wbpg2ZVO1yg8EW2d/ggQavs5f9zU_08ko/tSmh7vfxKgU.jpg'},
      {name:'Bone', hex:'#f5e8ce', img:'hoNrCpevkatrhxuduQkRKmHMN0yCdg3lXXhnkbxBnqQ/w:1920/sm:1/enc/NUVFolTJLvVRM6Rf/ZEtxO6EWTXPTAgAE/BL9yCm0xikmIpnvS/aUpWsiCg5BmnTqFD/AY5qa7YY-ftH1q4j/aZ90ASukILk1f4HO/MeYpfY1iwcQzKXXO/tWDgILQyQtjUz0S2/TMQ-nLuD0I7-lkNO/GQfRf9CVeruuz1yy/m_hxGgey2YqKq0sX/SKrBr0jZu2JqCbGv/XuFgt9NOn1v1o85f/MKHTEk-Gv-Z7Cen0/ye4Az2ZaMbk.jpg', hoverImg:'5_GiWWlcDfDYVRkhue9veA820z52TcM_0rDGWive6Iw/w:1920/sm:1/enc/vlM-UCYxhtbjisfh/DcYnDX0Ayjc0UlJ3/DXePQwyI-iLSOeki/gynLR3qhGCQv5Vun/r-LczyKF3Dzth2Eq/nid4CMY9MZQVtxMT/VbixituXyYX731tu/2Nl4fW-pwcrOwSkN/JCkTyd5p2yxdf9DI/zT1QOoFne2NBian9/otFmSPLVmF9Aqbgs/BQ3muWGh6ymGNba6/frkB4qEbgdC6OgYn/F5YjHpBr2nICEUx8/sNxnWd_vKJM.jpg'},
      {name:'Navy Blazer', hex:'#292d3b', img:'coKgcuY9sVgN-n1pK4tenCDKcca3B0BA14WIALqHktU/w:1920/sm:1/enc/pnJw21f4Dzo0rm1A/kB3jZ9gcXoTlySsl/Grbn6ZlDP24W9onI/-aKpsIc_GdOmGHMQ/NeImIR20932bjZwu/cRAVPybAvlE3I_oO/m-Fkvup-Z-newKbd/AWQxS8htbHBWhdPJ/3bV--jjIk9dct9Oh/ng4w8gcS_Pugofso/9C-dQ3Jok6lB11s9/020HDaSz_MZhAh1q/qDqw2g7ylet_rmEP/d_yZlLG3ri_SnVf_/wzZ_uIusXz0.jpg', hoverImg:'1NfZmehTnw4e27mUggm3SdS4MGRUXhuHulTRVjmpQmo/w:1920/sm:1/enc/n_zOOAHc9JDFGHnd/x7EhaH_EpyAGbOAm/3xPvceuQ1H4Nno0_/n0-vel3h3YjebPAN/o6E-u2r4epqEcoJ5/LqrJbZOAdRVaCDLk/zhybFb9-xmelOb8Y/y6hVkhadl0HtGPZ3/42S_dXpwxblhsNKl/Nhh5nRvpEPsbNC7K/S0e7RyEJ5jeloMGO/8qIDnUCOUdOjjPrI/7m89z9fYszkX2Zox/6G46j8SE_408g_Oj/KzbXZ-lbwUk.jpg'},
      {name:'Forest Green', hex:'#335231', img:'Ddnm9s9hjruzFj3wLtqrmF8U7kSoRljbNfTgBxjh-LA/w:1920/sm:1/enc/KwIIEfXKKFV8kn9f/n8HyPtqB9fNyP6Ar/x8ho3L5s1m1o58EQ/yHC0vV5DNCDb7rvv/1J7l0OIw2eOsJg-W/pK-ng-3Fi1MPv0uP/TclaM8V3wq4FUvGE/cAfrSpdUfEpI0e9O/oeLVklodwJbMiyFp/OxFP0W6m3BO2DUFi/9OVlwXpkbB9Xj4V4/WF3zY_etCJ-5MghT/IQ5SckKOBPr5GL7o/S3kimEtn6l-NwRMg/vc0EcpN1uS8.jpg', hoverImg:'TX7eEwTIJvZShQ1f_cYn5jQEeTHkp5LF86oha-Oxp28/w:1920/sm:1/enc/eK0_lnZfgc7_0G8L/bzqWZG-diJo6ltzh/2VtQus71e86RUI6H/HMscgUmBAZK2aQtm/6AZOF5Y4G77e7h6e/AkFyfvF549vIl1zu/HmQPonKx9mYlN7RS/-hJULIxLFnXhHQmr/MyHj2pjqGxDbeBD2/XgK9sqz0idFAQkCO/roS-GoaMEcJAXOpg/rCwH0T2FQ4Mep4e3/S7ITU0cqzVQZYQIl/Bo0RufGwDm7ODHpN/-9Z5NzWx2Nw.jpg'},
      {name:'Sky Blue', hex:'#e0fdff', img:'aFGkdel0UA1udfwtELVgvCopRucHWeW1ibrEoUY9Kvw/w:1920/sm:1/enc/leKmfHy-9ENdLGQ-/Q8XvmvLTibDTTh2T/YSltluwZQuUWk5OR/q5EbhQ1iyNEOycUc/aytRFOmWjwJICMl0/T_nklsrwr0z8ephI/U0RDevKBnjvANZ_I/T-v4HWXylnG7BVTy/h8OgTE-Z2Kwf8xhV/OzHb7HrFhDSDmzfi/UTlsrrapQI2c2QQF/puvixPbevKB6_5sX/XF9o-X6PMp9NnMyY/hWrB6M55zIUCA9fo/-zp4Ccg6it0.jpg', hoverImg:'6MUZ4IRvIg3-eV9exOL4jyumnrthZF_6sziW0FkO5dQ/w:1920/sm:1/enc/zi-ELYLIeGzqTnL1/UUnAWA3Yhe0HanAA/2mvp48TpIPDZSVrM/JRJdviEWHz5-LBEC/m07UlaXsiRFOYv1j/PNqoKLjOcpelMdxx/HLCAuoBBklXwdxZ2/QhWOdlq6Z-5iZpDF/Kr2_3zEE1z57Kh6Q/XPJPVUGdLi44FBox/ss4Fhtfkjdknhp1L/H7r-oyv4PLrrdWnn/oyE8on7zAF_MPWOZ/wbRHAiUydYZE8j1O/MhJR4o32ey0.jpg'}
    ],
    sizes:['S','M','L','XL','2XL','3XL']
  },
  {
    n:'Oversized Embroidered Shirt', p:38, c:'tees', note:'4 faded colors, boxy fit',
    colors:[
      {name:'Faded Black', hex:'#424242', img:'guwf7QHiGgVjH77B6Wrv_N2irVCKtJwENt6hBihBOws/w:1920/sm:1/enc/p_O2mjVWny9HkULG/d2fu4zYUZ_S2_YnU/fVLy94_Fol3Xpa3d/fm2m_LQJatYhwP_N/W74ZusvUjcWVSRHV/P-CLgeTAyTq8nhbs/7Dk0b_XbyOg15_cT/ajO6-JTGoIybFC6O/dxDoUn4mgMSj8zPy/CcXr9O_VC1hK36KL/x-O5GSVGcWFOtGGx/K6QYNlnTZe6nOUT5/HqsZ_pn962AKUF4F/-vvTww.jpg', hoverImg:'zOrMZqIgReRBmRz76EAKM5p4IWS7kfZlPbr9Q5r3ixs/w:1920/sm:1/enc/I9BNQdc52BRt1sU2/05BQS-6ljVfMEwuK/NCgyi6MB_WpLU4em/wqMmXjrjAcLKLDCY/sR6x1W4MtZ5wxW2z/LCQl8qs-F6ZAkwGq/-xN5xOVEWNe4vXE7/W3KMXNFXYHCuCxJt/SXuTzoUgo3dq4BDj/oQFMd2JTI30yOvvD/4WVMiU8nHctWvd80/0jUk95P2BcjwmseJ/3r8Eg4chV2OBjv4f/1_2R3g.jpg'},
      {name:'Faded Bone', hex:'#f3ede4', img:'DnnicdgK6UZNN2WgJE7ZVLxzcR1D_pgw2ULBmVLaswU/w:1920/sm:1/enc/TM-G06PszkDczeTT/zceAgmsvr8za7Fhc/RlAB72D9wiQkw3ir/bvK0ZguIa9Ed3yg8/0F_6rOmzFgkJBi_l/QGklnf5-UIJu9w4Z/rMGGOpc0_QHO-dcy/EEp3pnhvGupevJBq/oOTv34nAuPQtGoPs/bc7cwE3tItSP7vaM/89eMUwsdNnEdX_gl/wLu0iGBCHdY51SRX/M-7go2hfLGYTUeoT/qvFodyfIoxquGECh/mCpABlf_kGQ.jpg', hoverImg:'x2f6u7nNP7_ULLyVU-zpZFpK3BwDQKAD1woAvs0DzI4/w:1920/sm:1/enc/0qgv_Bzkct_3Y6xK/5RGMVecuyLq84wEo/Ug4oRBHDLx5rmdlT/_VT9uhgwoPrK755g/DkswALmGxtaOvcjH/WLwCc9vhm7mt1pK5/JqsDOP24CDylTljF/pqGvj3mLNTxZ62qW/AdY6RIy7igO7ojpJ/Ak388W3O2jNXyqa1/ZKCPwebqIvTTS1cG/Ya4HNrwXihA1LSIe/Y259C9CSBG-Wo730/g_M17aGrQJouxDYy/zjcyJE_GUDs.jpg'},
      {name:'Faded Eucalyptus', hex:'#d1cbad', img:'2ilooTn9E1eLnilSJGuoLRLFd5y5pxl9fUKOOcmD5qE/w:1920/sm:1/enc/SH_ZH4QcIjT9WqwG/zJR49IpQXl6uWT8T/xR8K8gFiouP4EaHy/s4ZbtzrfyaqIqMOf/mdrmAu-2NczmkJNP/FwNBfrfzmkCg8jQg/DsNFfELXYwL_iPu-/PwvIKeJCtVNGbQp-/ZsTXDEga4Q99FxkF/W23ByBAJJOdG83hC/Z5jEUQyQ9EOpxPUy/fkVvAs6tt7n-Kihm/WD7ODRseJsRFwFNZ/HqwWRpd68Op4Qpus/sdpGB-bmY-c.jpg', hoverImg:'IDE2SSDWMIekU8LVACOcMy9VLmY45kf_1hf-gtdPpMw/w:1920/sm:1/enc/5muRP7NX5CDBKT8T/OjY5HY5Tl4AbgNgU/CbeQKClVZkvtWOrR/wH2W1zqTBVgx4CI5/m2I1Y67nESdGV1KK/HjXnrzQCA9mlghQz/LShBaYnimiw5o-bx/6KtsnRv_oHP4xapZ/5ES7apIXAzs7WgmF/g3bno6vdvrPbeXaG/KShrbvF2JODC5-AA/u5I3asQ8tXcU4s-Q/jt3kM_kLUVuoN1pX/3fogvvWzKNI0Jcla/EIqVlgz0Sqo.jpg'},
      {name:'Faded Khaki', hex:'#dbc4a2', img:'1d-a3NM0i82apF1qYBm4DMTkErGoVOMU5qWeuFun5VE/w:1920/sm:1/enc/mbiuQPWiv6YHHxaN/rPEki4jV4j5IC58o/yLoe_iHG8dIT1NHx/Q3fs2V5ltYq-KiuT/IDw98_rmIFtf5gtA/ms7WU-Vs35JBXti7/5BjQTnOVSa-JNdaZ/qah5AxL3pPWEwEy_/5y001A05Buw3OCdE/MMBFpm7A3ZsOeolE/XkLEfqMsEGFqKEvV/7bA0AfhwKm1D5h7v/BZHWzvPOG_WY0vm_/NuBd3AUjILvtVKSr/M2KoqWmNCnA.jpg', hoverImg:'TOeA1dy67RQlAJFf_qGp2y81XUB3ZWAJnHXOGYv1Roo/w:1920/sm:1/enc/re0QeAN-cVXubZhd/8kujJbUfKosI2fKV/9AE_cpLeBEug_6tN/yHMQYJ9NVjSv52Ny/T_VL0rQkF_QKBXya/NhJ8Ay66mSv8zuN9/i4JgWBqBGZTevJgC/HV0ypZuhyWQB6YSy/-6_EZYItCxrV11qb/kiMJ91GER6wZI0Cq/rAE9h3zxNGAQUT0u/B8VwLG4EHLIWS794/4VVGLH_24pmVAWPl/xLvlG-Vl3eAGcmtL/F__LuURWrg8.jpg'}
    ],
    sizes:['S','M','L','XL','2XL','3XL']
  },
  {
    n:'Pickle Hoodie', p:42.99, c:'hoodies', note:'8 colors',
    colors:[
      {name:'Black', hex:'#242424', img:'0w6z0kp0-tvD7Q5tcpdMx0IaZ_L1Hg152yYZPmXkAfY/w:1920/sm:1/enc/O37vWbSA-5CSBbcm/gOwAHQ9mC20kzFoC/tRROurZywiPVFDAE/f8CJpxo89gzfIkSs/Iv0j6rBjPjTpCMJA/1tofOVbUUaA4Yf-O/2JeZWbIuiLxM0oax/jxE4xiNnfFSAdqNR/i1z4GxrC01hDhGCZ/3uoUU2ogTx5EqSpV/V_eTrdGWHTC6SFoU/bEgzYv-TicG_5k6h/qrSgWR4cIAW39uSZ/Annqmg.jpg', hoverImg:'qa6gfppcEXtbEl0-uaGwCP5N2jU3Qhd1DPSiNTbsbB4/w:1920/sm:1/enc/jDeXgGVkW2CWhxgp/8DBrCGokfMaJKCGg/i_aP30O1pcv-Vdjo/BsJN0-Pme4314AZe/SgYDv3vaKKV52AIZ/0PY69NJWRR7pqxm8/G3wQXmOwYm8CUwfA/6nKD_r8DvRz9mmcy/xaqjUwSj9ek_z1mk/-xNMxD9UNtGfwAgV/zvgLJsSgKwfs4fE3/VVyfAfvtEDp6s3Vd/tw9wtxJ6PU2OTYHp/aoAmNw.jpg'},
      {name:'Charcoal Heather', hex:'#3a3937', img:'HExXDSsWVifmUQJ6s4d1mZmTMJn9TC9z6q8SGWqFoiQ/w:1920/sm:1/enc/WMQH6EKp7MIQDqRq/Gqtkbw6iedggvwDQ/HXDYYKQnk9guPRFR/GGMrIYhKkxwF07AS/V8JF4Kn0-keSvGHw/1oq_VAuSG7RDI3fv/akrZKE5eekYaILmb/UfWinU7oSsrtuDCM/pWnCA4FJxzQE0WJw/Ot_y9_0B2CYOGSd0/2WDSBAa-lfaZi_PQ/jDByQ-0FHi-I2KxK/2ZdrviZgqdukV7Op/Hwt2Sybi53HT9DJr/vXhjU76x1M0.jpg', hoverImg:'ea_APnc0YpIsD7VHK97UO9hLkiDJ3Mz7o_wyL1Vc8u4/w:1920/sm:1/enc/UTAzCMHdnZS36D5s/E8vlr9MVcqmeu9ME/TwHOpf5bclNDatlj/ehpxqQLoqDtA0_La/7Gl7UJkjcy1fhrOk/8edNmYdRJh2KRTGP/QnmljOVzmDMQeJl8/Y6zRXrg7L9bZCrrG/LWgC3b663oKePp5l/Fx-uaKcZ0cG3q3hp/SRyFiL3eEPg6D_Bo/e3exseJtG3TkeN6P/AtWAShZAQweF3gcK/lvtJh2Ev0U3Fl6TB/_O70b_y_otM.jpg'},
      {name:'Heather Grey', hex:'#babab8', img:'5wLHy-Nq3TIMkca7DxXkLCs2RDpdz5gLyv6hWVjBFjE/w:1920/sm:1/enc/rMunT4u_v3NbCEK6/yOsaYG8J3raM3xvO/K4B9PuMaZmOOk6wv/jYBhto5IyAt1jNkb/KipEFJoZe2qMuuKT/IsliODTpXyyJxPHk/K5XgNtwOyiQlc4GJ/cvnomXGDhCmfxtyC/co0I_t_UvuGSrjp_/g3FfPe0rBbzB3NX_/ybTE0H6qdYXjs_ck/j2xWOfUrPWSCtam2/3n2n7CiTzB4UE0nK/Cq_ydFWAvhrEO2Ah/aFfVc6BKSQ4.jpg', hoverImg:'uHkcHrOyfyAqliH32HrPQ_FTRiU2_JGlfHOSlZE_aEA/w:1920/sm:1/enc/zOq1-H_s9cr9hcZJ/W7Fe5aN14eRGC06K/CCeoTai2k-LMe7zD/wrV5euliXtu9I6fH/u9GNiRUW1kafqINB/mQIKtymEsmhBKwPb/YiLWUyvyOuO3yglm/n_VvwQ-o02ENahGm/4OS6fSsbDSsMhxXq/ZL7CfcLdv-kAcG3T/_Ny-PBtAZzIVFx47/E3uNFK_P_jYBbVl9/G9VVz84da-ilrk2h/XR0k44on0mTIBhqx/r9hyshq2aAA.jpg'},
      {name:'Navy', hex:'#2a3038', img:'GHpBB4E5UlY59fB5f-R4njuE67T7BeUbDVh5laHugwI/w:1920/sm:1/enc/oDFllYsu3-rr9iDC/Hj4Mi-fyPngHJ7Iw/ivOrcNqmWRpVgqde/xiVykePRp8Zz2aNI/jUVHHD6ZAKqpJ7oK/5AwZLzQKp7eLTbLM/NYuuPV6p5WtoUNvx/GxgoUAq6bJY1y0iE/ZgjyPH8PXur1B7rZ/dBzlE-1BRBcDv1Mh/oPD0J0Gz-_vsS0a5/sgYh6cKnBk1oNTDU/CP_ZSQYs23LXDANy/0CrnctUJJTAqaoA5/5fAxiUPAYz0.jpg', hoverImg:'G4qgHGTTs-wVPaWTgwHoK1nsGO6N9lZqi1-Y_i-wuN0/w:1920/sm:1/enc/bgEbj3Q_wAp4zb4k/dQyLIv5EajkYS6Rv/Gg3e2nUNlgAPswmn/Xxu9Uh-HoasiZBCM/lNCBEMZPg7ZlMMhW/qDxvNqZf30kS3HP2/_2trwdGPYMDV1c-9/kVGpKqQWrwrVnHZB/VaXI16TgTf9Kd93W/de37FaV931iYS6in/2WQGR0Qa4J7Yq3cq/QK1090bYM15tdYls/DR_x0wrzeVMiR6wE/X8OZCgxy7J6TiIZK/lg8HgD3llpQ.jpg'},
      {name:'Oatmeal Heather', hex:'#dcdad1', img:'Rc00SePzCtS_o0-tHZZSls7d3yIMKUMzJY0yE6ecPbA/w:1920/sm:1/enc/3EJc2q1QkcV_uopB/tDTL4lT5ZciL2Gr8/cetMXqjS7ghJp2Y5/CAPjEizqG_CE0sBU/5Y98anYBIApx5_1w/Ze4HxOwHjDBUPFaR/QM8AgLmZiySw2CXi/wvCP7pKOIdai9ZAu/X30zfJHbGjStV2SA/8Y5Ok1FHXU44EUwH/WruMgJw-l7nNOcF8/OXGv6WYdntIX_baW/Aa4hGWApp_swdERl/3g9OTz3oJ5bjyCXh/SBoHhD2tT1Q.jpg', hoverImg:'_H6opRq6zHfYtYy-cPGBUX2_p_ebtUvCtCPAhmiZU3c/w:1920/sm:1/enc/KG19BOryi6ZGWXLc/uNsL7nZ_HRiF59J2/K5p_46pyYjKES8zc/pbcfJRGToN13ikdt/zic28gb2WUcusmql/9ADMWn8nQqhQW0LZ/V1qOhQBQWtuvZ5s2/rv30EVDYBNfr1Zr4/ZNKv2pZZjXuUy-ue/noTin1bdE9pVMXXX/mnP-vslPtZnXA1uP/PxWkf537L1wh7DOI/NIHe2y91RhMDFiGl/czNY5FeX4Qx0iBso/KYWc4V_k_bw.jpg'},
      {name:'Red', hex:'#bc1f1e', img:'p42Cbxep5NKi4txkH0SIxa5hBbG0hYyHYRZvzaxnm-Y/w:1920/sm:1/enc/Esm1hzE-qibImCmo/ZymN9FoMWPkqlHxW/pibhMVKJON_Q_4OV/dDtf1uZFOIapbvit/bF5UmMqNAZrcBOv-/d2_INpM4edyl45tn/MOiVz-q7y9slUVpK/bkLop49LviOYTXPk/vgEkRPbATzMo45TY/7XPUKoGWkw9Akzxh/AFttHPE8HeUkSeck/LqTp-8xoxss8L10T/jYAV8eTLA8wLhqsq/-xfBv--sZ9MOwsfm/X6Do9wYp6mU.jpg', hoverImg:'8uA4z44m2JKiao4QHjgKBNemaVUPGwtc7o2ARt8YuvQ/w:1920/sm:1/enc/6XgsRSJnOgWoR3Fo/tnolEEvduor3yH1a/6AOmjqRsTUWpuEVB/QO8bR3lxlGk0nbE5/peGWNhd5Hs-o9SgX/mHR_WIeXOIkbbWlO/aCS-2oEkSautr27C/1W5IjpLihqWp8lc3/J4UkhxVsQ6Sxcx2M/Y1E71lLa5J490Hj2/yEkf6Y0GmMaBxdSk/rRgZTz2c-lVTH_8W/dg9KPFd8nanM1WUa/YCItNFPZSuKkQgrH/W3pGdIY_CRY.jpg'},
      {name:'Royal', hex:'#2c509c', img:'uPHe71iBgUPg-jSLdSSbppdjVyKO5JegdKnOOlIYlUI/w:1920/sm:1/enc/Aico6pcL5Yp43osR/skUfqbnjAI0aXqx2/NXPV7tU_u1H4WX8N/WiA6WCgJtjQ5yb7q/Gu6U_E_LJ5_6LU0-/8E8HGSxBnZeS5jc_/9mVusK5glpf3KDzx/Lem_p5Etu0p86VHe/blY47U3b6kkPAzq1/HezRSWaLA7uOh0ht/yWGXl2R9VvO7zn04/sVaQMCLTQ0JVWWOW/ri0Q87sHmydyGgbh/yBdLvkUQ6tDc0urH/PrV2TuJupDI.jpg', hoverImg:'q-MOEu6eUAwaRwuf-LpIlAplItsGii8EbEQrFZSP9QU/w:1920/sm:1/enc/CQuaIBSNnHi5CsMN/RYXPFqlRfQbgtCKm/mddSxhfxYu3Yk5Gz/EX6mA846czOD1rNb/auo3HwMQo1j3uPHg/NFHZGzaccSZt2tR7/-Mar7pBMU2hwCLrZ/N74HLJ4JGEzlT8RS/aq9wWgwsE_zyYGIl/yuxbHrCe6UT9tIpN/fKpZbXCEu53TBUYD/os2h6divPlj5LEl5/8WnnA3DxiXEfvTVC/IG9eii41v-rCLh6C/xSGPjsQ8ti4.jpg'},
      {name:'White', hex:'#ffffff', img:'wyzv2WgVRkSOovZZhPFaYASnqyhFsZ6HmsQ5LOh-yrg/w:1920/sm:1/enc/iHMdnYRtT7z_Gxwf/qJS70tUKm7dCbeDr/0danYWuLnelWnt89/zTwD-yY1XyCe6MPE/VwQ9k-bAC4nR7GrA/55D7uDRJs2yyMl4r/D6BBWpsgPOCAxWcO/f6uGrjLqq0gzAtbR/VgToHZV-ILzAgazt/VAzYIfQj_hJAwHFW/99nVkT2MGHCWjY2c/eiEVTGgBE8X1ji36/6OvG60yu58-0XR1v/sDwS_0hDXIHDmHxY/ljbZa5UJ-Ms.jpg', hoverImg:'JThTe3PnfEynLRWUZBZkzfZzz3_zKOEUN59cJT8H4Xw/w:1920/sm:1/enc/wlMeuANNmexSFCMU/-x9akOM77xgAovlv/E-OvsVLnjC04b3i0/zAnnDNgKUpvx9_uN/MtVBXqCue00Kx_cZ/ayvLkenKWxJS1fKJ/U1pbtXLA3rWIkAx5/oUvkjbWOcvjpdNFH/A67ATDggsGZCkxBF/nb2NyRPPBnDTxYHt/5Rggkg9w7IStHXbW/vwrVEa9p1CzKK8Tz/HwQC-UE6YFmpiqsQ/_PM47UZC1AzCqsAV/S6gnCY6ySZY.jpg'}
    ],
    sizes:['S','M','L','XL','2XL','3XL']
  },
  {
    n:'Pickle Shirt', p:25, c:'tees', note:'9 colors',
    colors:[
      {name:'Moss', hex:'#6b7053', img:'G3lAcvH43rbDsWXHSDV5pAZBJetrGle7prL1HXAz7EQ/w:1920/sm:1/enc/SjXV4modswSJr9Vt/D2YLyokJGz9Vnq73/Dh_psMrfy1LsMVT9/WJF18u24y6xAby2s/DaQ1EvEimjYF0cn1/pT43XaRCiqVtxefa/aPuqM572h_BKEI0x/OThBuihJUb9y4uwx/LxxXLKmG2pIVwWlZ/TUVgxYMyzYFQqLr_/Y4KPnrpfmEf4TZIl/1-Dd_moiCBnBRtU8/N67PztwMilzIk6H9/P69jjw.jpg', hoverImg:'6AaS5YqV9_8Z0yBI_x0gy52NO6WN5DiMmtDHjDRLuE4/w:1920/sm:1/enc/T2nb0--khT0TC-x4/g67Gmw63fKaUbG1K/dCwbHox_kBjBpLOd/3LeoKqSnifZvAcpO/-4srG7f8OyAhUKDd/9hy_-Lx5FwN4I6PL/wgKeGqm_amNP0AWh/sh0DETl6cpglvvyi/-bzdeb4diurgs3mG/LxrGDbstk8EfAoju/Os7IdZynHYkArz2Q/sNQaZ4BFU_pbO0CN/lcT3KldQgJzIORW5/gFcQ26z3gy3p81iE/t0kta3rfMbk.jpg'},
      {name:'Ivory', hex:'#fef1d0', img:'ZeRrXOW3_XLv9IFzsDhb_gmaVAOYG0jz3h3aqFyNXZ4/w:1920/sm:1/enc/-tjmvT9msgJk7YXL/8MC-7rB1Vm6DBOJm/amciCNu3ohak2HnC/14bxq15Cmerr86kX/ZTS8n5Owtvg3ImI4/q5x_xQYGhCBoAiki/USjy9e5fh5shAFq1/WR_SjeUPpNM3XbpC/6YpCuvXY07OD6vUZ/iAac4YtBtPm1tBqx/e5ymDGEbaZLL6SgY/QKoZ3emTMWq6SlIY/dG10uYQaIvbC5bpE/v4jIRg.jpg', hoverImg:'INKdyj19qOJ7A5jC-mpo0dn7jklZ3RB8hER1nngrpBU/w:1920/sm:1/enc/-NRar_3NSK_h7p8N/MszyD2FU_bLV93cY/LS774EBnOWa4-jjC/WMP5qzULx-DNsdCc/_9Gy0H6H8ah-RPS3/ONeRx8UpP62qUQjW/4GVxmzryBGIRwKkj/xj9csB8vgjHENuGp/1iirwkWiVKS2a-q_/9_tYmpnA-oUOVxz1/tcHHOAyzlGIjK56V/tijpMRGVzCz_qO51/tGMfEHywvyLA-ujo/HLt2APcR3XXQlUts/FpwVG4EJ0PM.jpg'},
      {name:'Bay', hex:'#b8bfab', img:'Kx84TskdxneEU8t90ENZVekzWxo4Nq8cdHCPmM8qQwY/w:1920/sm:1/enc/wufO9_Mxt98b6b4m/M8U3SR3yjOk3PkXB/a_V7JHA_5i7W6RmJ/6OcI9d0xTYTfUdWI/4Bt18xHQkzdN1GkR/yjnLdm-IHKaCKZjg/rAg49x-bHu46eY9Q/iOuq_GbYSivfvZBI/0P0M6pS6ogjZ7pyQ/CZWQ-9ZnG2xSODXN/HmSfgNsetLHfoCG5/D3jq04xjSuaW9B0I/6adKo3vZ5tc9jT86/h6131M3E5C18d_e2/wcXCM1OEPl8.jpg', hoverImg:'dV1CHg_KhEss9ParYK4TAx_0C0h63MtTFidb6thCeaA/w:1920/sm:1/enc/a6URHAtkENVbmcE8/vYWyUt5Tkhkq_RAJ/rzjwBTtzdR2vL2pC/6BbS6uwglW3NAB61/MTf7wRtpRtUowf97/B-KOGjsqrp1UMV5f/nxNQVLxjei_JAB4t/ZL-BqJTK20pBvp-d/Ez7nY9-xI-EFHmLT/GJiz3GR-UJEk9i0D/mgsjYF0OJAyp0Se7/IVFYuNH9nOstoxqn/9JPjfxKeUBko5Aug/J9opZotXovzY0omd/LrJ1v1OsMnM.jpg'},
      {name:'Flo Blue', hex:'#5669be', img:'RrviW4UTmZVNxlvjnsOo5CcTqN4hZqoCeYsIoTYjHjE/w:1920/sm:1/enc/AOyQWLuNDilN1PF5/E8tVYdGhx2uHa1DN/4MPdSBrwK0zH_zC-/a9HdXLLiilUmLmHb/Y4KUtnnB_UmH2xyn/EsWq5LYUre3J9hxB/d5SDEsCa7SUjlZ1S/wmyxn9-lbqfuPbvJ/PvswhPOe6T39Wy3f/w2EsgSps1FW2xImE/bbDjy7sGIHJM_UdM/7BlYG-uyWPYWnC3k/5hxTU4-OvxQcyGTY/2m_ksiD7hk4SDB4A/47VuOmzX_WI.jpg', hoverImg:'9CIKg4CEzcBkZnB3Ke1-MMnH_ps0Lrg92fwWzHh6Sjw/w:1920/sm:1/enc/Z8gKeW_ibt30gZcn/7m6Jy2xMHBdDOYnP/Pa4tHQDZTf_ocOb6/4iJlPsMXQ3C076U4/4R4b69zJf_mwnfFZ/02dD9A1Z3HXQz6S5/0IDmmIpc9N-x1eJ6/PqT5ycI8blOoE-26/FslIARnh-XhzCTDl/Ro4uM4Chad1BXFd0/nsoi8OqFQFuCzyh5/F_daP3C2v5QqeBdG/cd7SkCzGNooy2u53/kvXC3a9MTaDoIcB6/60lbCwz_S00.jpg'},
      {name:'Red', hex:'#bb1035', img:'ta5zMwVFOk8tWWoqfOHMBdT04d7QxH-T5_9bAZiC_rw/w:1920/sm:1/enc/4iW2U5ebIoukvOf6/s1JnfOp-K5_C4pAp/-bPX0OYK9l57Hb_3/X99pSQOdtBJr0z1c/-ruds-tz_56elNgV/l15Ynx5R3aLeCoVF/j061yVWxOeNwHYm2/zrdUVDUOA1lthsUa/Nk5yw4r7VjGygI0Z/VkA88bGIE330iRdh/r4iOWoJFd8ItQM8e/dH7XZzQcjdaDr3eO/_8VROAOPzGF5B1YQ/Pc9x3R8EPgxI7cfI/rUnwVE1PUFg.jpg', hoverImg:'4mEoFhlmwmQvHhi_eo03FePWzR9jFJDxDEts6iTF5us/w:1920/sm:1/enc/Mn4FOs2v18qPiEX9/V-_j3J8qeGjgzPBM/WemGSpNxAilcMU8Y/SPpxaC96RPV_6HwE/zVMTBzf2cVVvWSwo/KM18Qsk5weUkILlx/VgWZ8V_23XwCe1nF/32Q_8zpiSAwEj4f3/aeVKIaC_IhCYH10e/3o0XzeDVu5GOskh1/roXU5HP_u1Us0U0e/v0zCJhYHarXotGyE/puQpJC7p7pDKFzII/O7dHnR0Xusfb8Gq0/ZTIdxsz50bM.jpg'},
      {name:'Grey', hex:'#92928f', img:'AVatY2PKmsErTGOehdRT6FpiJziUBEfBuAhDmccPJew/w:1920/sm:1/enc/V3xnU12zLFK5TzeI/PvpqBbUZ6aLXBLgX/HuPYpgcAT5Zf-RJe/wN24sJSt8AVhGrbo/72cgoXcvtx9-7cNP/NBQF5c-Fkt_btt8y/UffYBP5YSUgm88E2/JVCgSFtDzDe9QM4s/wEO11s0TmSr1mEAy/O98EfgP3lybFsKq1/Rw__4peH_0PI-kQt/6ZmrGawmsv6za9tR/p46XRnrSIzqXOKz7/Fe-oCGyEmj2qimCe/WbfkrBhOiKI.jpg', hoverImg:'op00Ln4wdI6pq4U9PagmcmilCW1WV2YSjvKoNd4gaIU/w:1920/sm:1/enc/uJgxHL5PPed01x8p/iUBU0r61t18JeWkj/fG99jFFnhe_1jqga/tx91gU0qYkM7uECV/QKvE6sMHEoXk0E4M/4--9MwfOYC9ZJrmW/Cu1AGv_Y7mpIFNmS/uzoILF82rXXXbGRR/Cn4tYrV3ZZHKTI4O/JdXwRWI9x4unt_8L/AcFzYyqhX8ISPqX5/37tsADriTFjOKsLV/3GqLB9phoSTFSBFn/NAoJqhqkXXEYAgcT/rlOCgbUtVpM.jpg'},
      {name:'Pepper', hex:'#514f4c', img:'279w8JHhbQto1MonADcitlH8mgq_iLmqvMTdgmSPHF8/w:1920/sm:1/enc/bjpYdhFrkYaZxKTZ/wQabwaTKsNOhf__f/mj34tfbSdLVUvmrn/31qgTpYwjbI8h5GI/J-L90lQY_dBkQ6wr/IeoT6D0KRTUw3X7q/eSgPFaxUyInC5mEL/ID_990pVMr4RRFrp/tCfx0bbVI-xF82-3/bfvTGa_4vQOd5KPo/xsQ699AbL_fxi9gi/4LOlr6QATHKvXLv1/2SnRjRnp6Gn8vzpA/Q6Z8XzOd1dKwZXcU/-3NZrSJMQYw.jpg', hoverImg:'ezqPJUbkwY-fOi4EuCvvrHCxrYbiJmFz9-F4u-lPr7s/w:1920/sm:1/enc/U3uxTTbl5gDDZl6z/7EGxBvFiBj6fMviB/Z5qRfkOwytBuyrtO/OMrZIwVvpTDOyDcU/Jbnqek4n_hpGXhg7/o7qAXLytgaQ_-0Gw/EUYzGUO3tqzhrMuv/5cE1973iDLcqLgFK/DHfY9KpyzRtJudI7/1m4Iwma3ZFUv-he_/Hz55rCXj12w6x0a-/4SAYA8Xe4Gg6Lurz/kxf9ZRQcwubs-RgM/nxTLkFuKk2VjPAqz/QLVV6_xcAsg.jpg'},
      {name:'Black', hex:'#080808', img:'uqOfoZ-304hJ8xm0UkfpHJO6V6eSZWPLbqP2CmJGBwU/w:1920/sm:1/enc/QZO9oB-SwRu9BLuG/ndJNcXisYC_SBvaH/oe31dp8UdZnawkfM/mOHP3YOshNiqCDqC/HZKgmdaWu_FCGL5L/EriJgrFSMw95hvXL/TAWnsbyhky7vnRBr/O5PDaR4CVFilyzJP/FiOM8BVAeSWRhimY/nvn-rwfukc2FRATK/ZOske2IPYIlstbJr/yS9ERKZbCsewaqyW/db-1Ki1NMxOQCow-/hkEowQtODRDg17kh/OZLsxpjEKd0.jpg', hoverImg:'NC7VUe9i9ggWCITARymFkVSDXDom16EN_uO11g3JIuY/w:1920/sm:1/enc/rgqjd1_vYlH7oAtc/8VDwaoXK1EA7g_te/TlQTCyem_Es1kkHH/PEX1nsZmCViRFzmt/z0edFKqnPWz0sqsZ/mnjIJs-c07a5xoa0/2b4VByQ4TR1zlHsS/PZmyUGaQo3GmY8WU/E3xvYVnRnH3jOgcv/lgK298sGZc8yZOhg/BLOktKtreJb3uCPk/Hd28_r-Lbs33961U/-bCCEplA3cwjDdnS/LiPy1ovGwYU0x6F1/y-pNn3KGuVQ.jpg'},
      {name:'White', hex:'#ffffff', img:'PJM2AU3FNOAAQRrIan8sCyjI1o5HSVOKQeriRM6iaBM/w:1920/sm:1/enc/Irki0H2u8WnORvBQ/_R6UBYtMhsZjxwN_/pqfUBI5e_dsjKD8A/XoWW6FaGlIwbs1e9/CE3vug8L0hJ2DRoN/anSUWPMnX8Oc0FZQ/ZYS4rrOEovcWgr0t/iNUZnZM9XJF5TgF1/PK_tGPjA31cW1Shm/zZ9vWznR7snVTTiE/UaqioijnbB8uqGm8/LtLKY5CQCf89BQIX/n8RV0oH2mjRkjkhQ/5d5pbi2CWCk0e6I4/6fx49HzEcNM.jpg', hoverImg:'JgWQFfdnU1n-pDsJt8lmK_lAlxVIi4JVWJeYiglMj_s/w:1920/sm:1/enc/TaUHfXQQN3PtSTjI/aI6_h4sDSpW6xhaN/uaxB8wseo2dwTzw9/kOhqyaKkFYJNp-0e/OHUsJqXQTXKPZYDo/KJouAKXHIgufmpzY/W21nf6v1B8cztP0Q/Kh9pRNkBkkoVbbTU/DhBiR_8j1idgFbu0/Ni1UgRbikciTVeVF/d6viUknZbz5SiTkf/F4J7NLhlkUhw4pM0/auvbpPOXYA5cgvT6/t6vKGd5rt4bBMYGe/VHH2qDVF-Ec.jpg'}
    ],
    sizes:['S','M','L','XL','2XL','3XL','4XL']
  },
  {
    n:'Simple CheapPickle Shirt', p:28, c:'tees', note:'5 colors',
    colors:[
      {name:'White', hex:'#ffffff', img:'j1l6NzM7wFlcx3aJblEcVLMP-9tS47TGgggTcjl7imY/w:1920/sm:1/enc/Tl0p-KNIz_y9ic2X/e7Pl6FiXY9VWm7FS/IJxabvhK7lnY438A/lo1yyDZE6cx5xUmh/OJy1ssy3oakQ7RYu/bWS2Ewaoq0UxKfCa/9MSGIcrtBBvWaWc0/mhbgoLePbOcW44T-/s2Q5qjmv0v5gxwoQ/K8-HoL8fdhtH_ffH/m8LLYDRACydNzg6u/vddSoPDbsa44fEbx/QS_WPGzqb9nyckQv/hen8CA.jpg', hoverImg:'t4L4OoPupPfa8oBAT8kE6uy2uEEDiHLt1xwQbTNwxfo/w:1920/sm:1/enc/Sx4RkpULCG3DSFVQ/8h-k3H_5m5OW9O-Q/UMVP-hA6m9Q-A3Rj/53YYM4RniGvFdmvP/kukqdi3WObOB29QS/HmLDJeZVieOmLzf4/fbLldbkq_ipc952Y/K9BYcrE2ZuJq9qFH/LchyGXRcKz0c8fpp/5LTqWflyTNKyJC3T/RNPgB6PTYvI-Ec6J/PDoAz89nAj-t-huf/yjVyzfL1r-XyDl5y/I9RTOw.jpg'},
      {name:'Black', hex:'#0f0f0f', img:'96aMMNv2iDHcDCh7oN1srcYxnFoH0TvadC8b4y37qmI/w:1920/sm:1/enc/A_DfSdPqSXDK67Mu/4d-JyNF3wogCA_Kq/513geFNb8euGTdwk/FeTxlrA4xAoloboy/PnAU8fDvdZBxnPzE/9AnZTzmC_mOlpw8j/Kz6LO6CQA6yqeuYc/ZbpBAGGKoupqDqTE/z9yVXAPCoMI1-iYr/O-RZFl7iW6ctQtDV/xErS90h6a7S7HnfG/nwh0tyL_N-FgtJzX/_qzzXoQLikAr-2IU/i-d9Lt9lOg7msYSk/QEJtvVOiHxE.jpg', hoverImg:'df7fofhyMaIiX85BiWN-NKJQC6-EzGae0W8oDmi412g/w:1920/sm:1/enc/islFyAycOSpMjb6U/RTYab-52NTX9pMf6/aMU-dmKrAFKHLzWL/ptslbQTnyy2HLEtR/nlZMlIiDkUF4R4pG/PvV5l2TE7T_QNjSo/R4WmxrwtZFWFrFyn/AL1kyjZDH9p3rhwG/LbtL7Kr80j2UKe_x/yyxJMVzR5DyIasCV/jaR6lGoOACDcNFae/horJTbl-zaSyCdSg/VGLyDFcPRB8ac9zp/yW7lymdSrWZLBP56/8XBCzSnCUYA.jpg'},
      {name:'Charcoal', hex:'#686a64', img:'592qHSO2oLGE8t_UxPsBTtb4Ww-LnY7FV1nPe2Vr5nQ/w:1920/sm:1/enc/ETzdrZA78Qj-qfSz/XrX-xr8lNRxxbZaw/QJNKcRYM2ocUNndd/Pw5OI0Bzp-wdNKdE/kqjGgrxkDcvXu0IL/GnUXTGOire9MKbmD/w3OMHH9JKNaGeRcN/zfSdFJ--Jjq-JVRW/LCzTX6Yp5fypkWL_/iEPSYjV3dyqEyQPN/kGmmLCkdWQOC8mVj/h_em6Mh_UA3_NJDO/JExMlgAfm_rWGSYU/Gx8SYhLNoo_lpjzh/N_y0ASMuJsc.jpg', hoverImg:'UjKN4TySQJrmzLiDFNxOPYvg9R0Ekb5h99lpKcmhmM0/w:1920/sm:1/enc/ESGOyveSb18WKXkY/3XR7sYzN6aT5lumN/yemhHF7ulB7PfoAK/AC77lN1SDOmjBADq/ocCC8IQs7LZh6V60/5HwYVzzlYH0tPlaW/4OlUE3vDjww_XVoQ/WoTBrC4wEPcPuZiA/8KztnXciZoNLwPtt/irYZmmD7wVWsDTQp/rhCq3rSIEBkAKZQm/f7yAlLrWxxokmpLi/aKWt2_DW7GOIB52D/L8cu8PuOO81uIaBg/dScW-GGDFQA.jpg'},
      {name:'Natural', hex:'#fff8e6', img:'iP8QJm0cp-RD9J2iM1SL1ptFhRaygVGzGteRCG8-RzY/w:1920/sm:1/enc/MlOf9d9N1dyTt3Ix/tCtH0BV1YP958cFI/4dSk_zgknh_9kplK/SgI_kOv54Ap_r_ut/g2aC7vVBIIaNN-q3/IYKrvptLN1OjMy57/LuNx7q5Rex46imew/AePyS01H6rGuvl3C/6MEcQC1t7eelOFYi/9TpWt0n-Flgr7BBj/PJECHhAjAHp1ogNp/GqS87yyinWT52H1K/pbn6yotQ9-rENbnk/gVnFxE7DlsT19uWb/MR3-PoQbdFU.jpg', hoverImg:'EP5hz6bFqfdO9F5FCGzNcwOzWrNH8SLpxWKUSR8oqAA/w:1920/sm:1/enc/8jBmpTLff7bhNOR4/0VLKXkvrvT-j92Np/uPI9dMR7ZSWdcipQ/ppxKCOuiqpTx0EJN/2f7Legu5Wscapkgz/JZxxx3uNWUstorPe/AljSpqgo7SbpudUb/vG3oiR_KiY-N-IcH/Q17BoS_ZL0a6-qje/uSrqp3mIbrbDYQ_c/NsKJAsBmWpSc-eZr/PpS1d-k0HBBNf_Fw/fbt-zAwYryMsOOyN/8tV7pzZi66OeJD4U/R6iAs_YtUGs.jpg'},
      {name:'Navy', hex:'#141722', img:'Rj1iscHS6UY1rDTVNpHawKn2WBl3MvsjivR64uhtPNw/w:1920/sm:1/enc/10vpWcx85iwVZf4d/pxD_-Dh1IKAWLdMF/J9V5KbwJCj9ulSA0/yjnXgzAy8gp0Wkb-/OJ-O5E1kiHdafIF5/JqI2QVyxLrZhF_Tg/OdLPyFSkHzbfPCyv/v9E8Mp8xDTadb-zT/ISILmt8JBIeD81Ce/4mihgXz1X0zwv9Qq/ASItZnICDnJ1mgGn/99pueie7AW6V3CQV/ssXp66d55XVzojHZ/hdVcb22VVU-nuIhx/xI_Pk3JvFgg.jpg', hoverImg:'bhmkvOdL0ZqHNaqohLupoNlhDGnISykww2nJ3cwy-GI/w:1920/sm:1/enc/lHM7WEflqu8CfhTV/YxClNG5QE1IO2Htg/0rCFYWxSgWPmJAUf/pSCRHvUB4Q8AJKkR/LhAVzNLM-wafJuKN/j_ZGRbU_FCiqAbK-/pzlHqeowrQk7q-s0/FetHaa4eA6EjgVuS/qQ4hTpVlXLu3GMaS/c6_yLeVJxnT5xHAz/f1SVwAX4cFPnwGOx/Mwnmglpk9j2NWhXb/vIsI8rX-uNrv3WC6/-YdtZO4bJysg-sEM/RuXg7w6M7pg.jpg'}
    ],
    sizes:['S','M','L','XL','2XL','3XL']
  },
  {
    n:'Pickle Chilling Beanie', p:24, c:'hats', note:'One size',
    colors:[
      {name:'Black', hex:'#171816', img:'9yuIIjX6VCFaZhuY_7D43b2sFPz_XTfdbT0N2u6yRJc/w:1920/sm:1/enc/ULS-ueeZ-uftbm2i/dEOl2AUHRgJvlkRU/Z2KFQdsfKaYNre_A/pWc1euHZR-J2FxuP/Zaa1VW4V9ulTO6kR/TwWeILCBRvibtTGu/1EGk2jsVqdNtfHnD/_5xR9HKMYiYi-nvB/cCfwwbMSlB32c2el/HAg9d0P93km-ivKd/SCF7YJwSPBiGJhE0/F2M1fA71BTfc5dWu/4MjUESNNq9WSvLx5/2I5A9FV3mPneWI0a/9gZD8dEsl-E.jpg', hoverImg:'eWvbzzd8KfgDFTQQA_GKYmcc-bzgp9UN4LWalL2Ztsk/w:1920/sm:1/enc/co7YyMdrkqnkGmqq/VDSZIQ8au4hsCxB-/Nn5OHO6yG92Wgohz/FmrYdAoRTffGJ0go/Zd-RsvGYhprojx1H/wboTU-dIBkGW0eT6/9bdrXtjCh85jS0m3/9FOizviYELfwTke7/Kgr7xBgyS3BYwsN-/Ny72kvidrOVD-4AN/kf9aQMRTj8MmrK86/tnBah0NEF4KVv9sI/-X-ynl0Z8FCNR7tA/aubmWhjCJUIgJoG1/pZbqlENA7tw.jpg'}
    ],
    sizes:['One size']
  },
  {
    n:'Black CheapPickle Mug', p:14, c:'extras', note:'Mug',
    colors:[
      {name:'Black', hex:'#171717', img:'6BkQFl2wfNrjzu-vdlviWXTsqGDiRZrdQyPw_u7LLyE/w:1920/sm:1/enc/wNm1DWmNOlMDB0da/HPDYveP85iCbACkY/89hNEBXIBkgPSkiY/Ff1R0SWYSe7SKqPT/KE299qU2b-2yUqEQ/1UW9P8n-Wr5gQzg4/7x9eVwLEcExrXOoW/i4kPkJFlD7v0PXHX/FeVnO4FMyxXeaLDB/_Xhmra9OCsqGnp49/0B0uXjAkFmLXnBfJ/unnygQqhQ34QMyjs/MqQhIzI80TroYOQ8/uLLXRAYqHxIUe5qq/KxAB7uQKhp0.jpg', hoverImg:'TLD2gvcxdxu1DlTwkf6JP1_HXYnzzU86aAHj2tbwbc8/w:1920/sm:1/enc/JeolV7U4cNMxEyfU/Fszti9g0GssCRf0L/zyJDTImPAlOPAGDo/shJdeLGSZblwSmD8/PvcxBme9kLbXdEoX/8-4N43S_x3dGVTc7/FWL1X5yfpj2vfKao/FujqNlpa7HlTN8BS/p2rAmxi8AYCberzX/72N_DDKNc4_c1Mno/NpwFVIXtAESFxVEf/AslpBTfcHbnX-e9E/st8c7bKSi8iP8pgZ/tk2g95mthAsM6tJa/YMAJgrVr_l0.jpg'}
    ],
    sizes:['11oz','15oz']
  },
  {
    n:'White CheapPickle Mug', p:11, c:'extras', note:'Mug',
    colors:[
      {name:'White', hex:'#ffffff', img:'XbQgHkYtOO5mIVt2SQy6cnxi1lsZpN1YVjQRy1v1UTI/w:1920/sm:1/enc/e3ixDKCTxOheg9Fn/HNZnxwQdABkfBKYb/W3dFhG-PNk7rgED1/UYwScbu8MYwU3jL1/952RFuTe2UDdO4ne/CacqnsbrVznEY9dq/n74paSB8QmQcqF5A/fmsOx96MHcHs04Kc/KZuIGmUa7MQoEMYJ/iDoULtkBQv7BnnfP/wgpr5-V8Sfow0M_i/M3cQglBUe9wEw_5q/ZGd0QPDt956Sy2gF/3eC3YdOIBBNeLGqf/1wTFB6P-N4Y.jpg', hoverImg:'RnNEfb6nYF4-avF4Ybi9N44scsnlT1JWAQVf255_u3k/w:1920/sm:1/enc/mme7_fVNNjcUo4Es/Ajv26_MdrD-FWLx_/IBBB8g565E1_IoZK/nITt34MTl-_2kd_f/Ue7HsfRXOg8T8jI_/QtzuRNiE0rnXF2un/6A3Gg38OrKjxLbXR/3gE4f3d06aswgmaa/AuTEd9yFvqjK2Hia/QvrKMwejhoGOmltQ/iNTySlCqANh-kDLa/NgQUhSFOYUg4tz-E/q6gWVKZ7vjJj533J/eESBd3SMgKXx9OEf/xr7ge_r1Tqw.jpg'}
    ],
    sizes:['11oz','15oz','20 oz']
  },
  {
    n:'TOUGH iPhone Pickle Case', p:25.99, c:'cases', note:'Phone case', alt:true,
    colors:[
      {name:'Glossy', hex:'#ffffff', img:'S6LnPdTKOvF0W_RDTmgvvUKji_AKvvYCcuL3Tn5s484/w:1920/sm:1/enc/klSTBg7su-jDVbHs/4rheKxNjrFHU24It/uUWcm_svXaPrRyrh/M7n2FogozMfixAqj/IpYCH70J9Sq2h9xc/3srLINtpDqaHex5R/Ui5VmoQnuFALsUWv/Rsg-5ZvsLaqCR3dd/FlornlCmj0XeRl3L/mNysWJcVFlvXkQql/3D_HVATd_Ve_6AZ6/xbo3QP3aqDPNTrcz/oXoRoWArbWOjhrwv/U0C1OzoS3Bh9dDik/-Vezw-PVkgw.jpg', hoverImg:'Kci2vRHKGSgzw8j_mtzDdTa3GSXQUUC3P8cvhJwQSSk/w:1920/sm:1/enc/i3zoauygKrZNI-FR/rfGzodMBnbVwj9ND/372ca5dadB_aHiGq/LvPGjdgzUl_Tdnk2/0tWT71l6ER745MJK/QXjqsAokFCYdmM0-/qtcElRfjfxCmKGRX/JRoa87Vw7DqYh5-h/J4qB5SC09cIWLNUq/BGHQ2N1w69vcgHS6/VMCnAsZEIdKfoL3V/yalendxbNVDGzXji/3SEePpAq_7Xs7Mll/5V7DwT-Q1-6rHZn2/WDxveEfIxEg.jpg'}
    ],
    sizes:['iPhone 16 Pro Max','iPhone 16 Pro','iPhone 16 Plus','iPhone 16','iPhone 15 Pro Max','iPhone 15 Pro','iPhone 15 Plus','iPhone 15','iPhone 14 Pro Max','iPhone 14 Pro','iPhone 14 Plus','iPhone 14','iPhone 13 Pro Max','iPhone 13 Pro','iPhone 13','iPhone 13 mini','iPhone 12 Pro Max','iPhone 12 Pro','iPhone 12','iPhone 12 mini','iPhone 11 Pro Max','iPhone 11 Pro','iPhone 11']
  },
  {
    n:'Clear iPhone Pickle Case', p:24.99, c:'cases', note:'Phone case', alt:true,
    colors:[
      {name:'All-Over Print', hex:'#fefefe', img:'LDDXY-kP4KNK7eHz1KesG4ZZPBzwFozfZG9zL5OPHFE/w:1920/sm:1/enc/w7gNZSBFxBo2tCud/HqkXtULhLdUAZcks/9rfiDqwMxuYr3aZ1/U0Afn4cRFG7U9Ciu/u5RQMOqTMp9ysFrF/Aqe91GblCqb-Qnej/I_G50uWK_i5fNm5F/x8wYV_gxAMA0gBLR/FrtIcw7NEJG_tHDH/DUY-0kO6dBehcFNu/HVrmB_8dWaDo_iU-/OVm2eKPebIkkVEKw/Op09ctR1jLrv0Qhe/VrmSR66ZwU4K1H_c/7bqSjvoSNc4.jpg', hoverImg:'23Sj5-wPuUMIx55dvs0wFVIl89I11uPTCKmlfe3hEs0/w:1920/sm:1/enc/J_LwcsttC-dtbgCT/aTYGnAJKiDeZg8uj/nJkGXoWQI7ha06D_/DRKiUWD07odVcELQ/RRJ4w9-aMs-p4_TI/QeSyPz1Hqr_IqXT-/AqDE-jUj3N4NEvak/EndrXgQgp3R21qq9/2HQ5_pIFedTfP3h9/QHChhIgLRfrJ0C0b/ypTmxyRCeHXK9Xzw/Y5cZiwh0qw8YcN4b/oZ8htJQb985lDMIG/4GRKJHWPbY7IXKT9/0bIm-m4duUE.jpg'}
    ],
    sizes:['iPhone 16 Pro Max','iPhone 16 Pro','iPhone 16 Plus','iPhone 16','iPhone 15 Pro Max','iPhone 15 Pro','iPhone 15 Plus','iPhone 15','iPhone 14 Pro Max','iPhone 14 Pro','iPhone 14 Plus','iPhone 14','iPhone 13 Pro Max','iPhone 13 Pro','iPhone 13','iPhone 13 mini','iPhone 12 Pro Max','iPhone 12 Pro','iPhone 12','iPhone 12 mini','iPhone 11 Pro Max','iPhone 11 Pro','iPhone 11','iPhone SE','iPhone X/XS','iPhone XR','iPhone 7/8']
  },
  {
    n:'Picklepod Case', p:25, c:'cases', note:'Earbud case',
    colors:[
      {name:'All-Over Print', hex:'#ffffff', img:'UolpkiyS2regZILv7w8F8MVQJLcdfc24QxcwmE5AJ50/w:1920/sm:1/enc/M6sg7iDGJecxSl_k/BpvRv2ZgQLwPFFJh/bljbXLSEWNMmL-YO/HXKSobC4aEH2ZGMB/tU5gXvHiVcZ6XQUu/stMXAPYtbWg3tkeN/jDvMQXUvC2m5LsBe/Xnaz-rjsZmOYmST4/rKtv-ARduYWOZm1s/SiYOo-NmXU8nCtdX/NSsZJ4xX5KoYNVXZ/GpjtG85ZKdym8rHT/JX9bnr-UJq6cUyqj/qewvAF3ls5DnMFJd/L9H18R3jod4.jpg', hoverImg:'hMInxe9X7Cu6zvpGco2wk4AtXNuln7Jq_p6gzgDtDF8/w:1920/sm:1/enc/Jujw1hVwOmD3Lyzf/q9sdWaC2WtXQvfHW/9aBiHTR32Wrqb9H4/OKEB98EYAVk2CKmf/4ogQNnx37wLI-Fuo/Uy41FPvwkJIlHrEO/M1_ppYIvbWTiVKI1/wqW9tKWuPBbpn2A0/B2BgtjkVmBf8WezB/3-bknlJy5KzVtV7C/_C3W-7REr69zk4qZ/ObjEuh50Hb-zyubc/2pDQ5iaezpVC4ey9/VE9KN0H1Wt8AkznR/_zHQz-j-cs8.jpg'}
    ],
    sizes:['AirPods Pro Gen1','AirPods Gen1','AirPods Pro Gen2','AirPods Gen2','AirPods Gen3']
  },
  {
    n:'Ultimate CheapPickle Pins', p:13, c:'extras', note:'Pins',
    colors:[
      {name:'White', hex:'#ffffff', img:'YoM3Cy7Ek8hR7ailuqGvX_YN_v7FVN0Xh-hClxpC6Vs/w:1920/sm:1/enc/mxCeWutEprKu-GUb/bZJysb9MBMOP4Qq_/Tq2YXPaUxYInKyt0/grD3fgCZgU_ytX3y/pJlkKQt2YJEXzeqY/50yJ9ighRPYoeCDp/PH2ktZkqFM4OJGYe/9Rdi1voRB9DdFGVc/HobE1m_FdCgsjqxr/bxAuG25ERUFwNIJZ/bm9WGyCRegvdpAtE/8oIqVYgGyx1R0dqa/HAKTyjVYB_1fdBoR/m-CqZfBAkEwXTjU4/x2bUkguNK6c.jpg', hoverImg:'fw8xEUDAP8GtSc3mKBC1F-EpnmCt37L-Je2Oh7Y4SYo/w:1920/sm:1/enc/OJvzrj1GIPGnhopj/vprj5FkorKHJR9rz/gzuXCb_LK6uErfcS/qshDRIIpo-XlY1mC/2LiOnYflHIZLh3Lu/lRItKZsZcfahraZ1/EVhsW5dZm-qoY3DH/rW32uVm573jAHzwe/JmTHULaEtGMwxWQo/Mau42H8xWRjboLmq/8eufWv0TVcLJybB3/9lvbClqyhGDFm5gS/uImTYRIaT7yWb80g/Nu0z7WKhK7TitAjF/6J15IE3vk2E.jpg'}
    ],
    sizes:['1.25″','2.25″']
  },
  {
    n:'Pickle Sticker Sheet', p:10, c:'extras', note:'Stickers',
    colors:[
      {name:'White', hex:'#cfe04a', img:'zIkEndU2n6r2HN_Uwa_XTNFBsm60WnkruI6KDpoumwU/w:1920/sm:1/enc/aG5g4qBQLlkICwm3/k3pNp3jJ-lgYS02i/5Q7M4y75jwEJfpca/M5fvhKlk63xFHWOi/76SulmjgkOnaiggK/xbFLVCnyX_AdNHNg/HkjkGdqt9ILOoL6t/XI-7GBL6AeP1pTgy/i14Hu6KFpxat7mgx/751eZv6_ySuKY9D8/5x1veXJLg6qZic3D/n1X3wpFEu3CsphbC/PDJKFAi68XgFEB9T/VvGbWHigC6ZxQH99/Z5QwNkNbhNk.jpg', hoverImg:'_EEiTKcZw_qelujWByTd0-EI1m_iO759PbHoaChQ-ps/w:1920/sm:1/enc/Io-ZybeoV5DJ6DFT/pj4V2i1vAUy3ZLH5/g-ImS08PKs8w9vXP/ouF_Tc3hMlwsIeGp/p7nMgFmCn63TwtlN/XiIfTJjR59VfIIps/efcdrNCmEJgnhR4w/WGLDxqBQwpGB1Aco/mQevC-C0n4FIrJYB/ExQ6oyS-dcI4N40l/wFyMI4yTsWEW3qlN/qD9lrBE9qGktLFtl/cRV6xWWZYxmsupGs/QV6Q4PNjplg415m1/aIo6ySG0noc.jpg'}
    ],
    sizes:['5.83″ × 8.27″']
  }
];

const STICKERS = [
  {i:'stHalf', n:'Half a Pickle', x:4, y:12, r:-7},
  {i:'stSad', n:'Sad Pickle', x:28, y:40, r:5},
  {i:'stHappy', n:'Happy Pickle', x:52, y:10, r:-3},
  {i:'stWow', n:'Surprise Pickle', x:74, y:36, r:8}
];

const YT_CHANNEL_ID = 'UCI6iuVp86M118Pa2_0NcjOw';

const $ = (q, el = document) => el.querySelector(q);
const $$ = (q, el = document) => [...el.querySelectorAll(q)];
const url = () => '#';

document.querySelectorAll('[data-img]').forEach(el => el.src = IMG[el.dataset.img]);

/* smooth image swap helper */
function swapProductImage(imgEl, newSrc, altEl, newHoverSrc) {
  if (!imgEl || !newSrc) return;
  const finishSwap = () => {
    imgEl.src = newSrc;
    if (altEl && newHoverSrc) altEl.src = newHoverSrc;
    requestAnimationFrame(() => imgEl.classList.remove('swapping'));
  };
  if (imgEl.src === newSrc) return;
  imgEl.classList.add('swapping');
  const pre = new Image();
  let done = false;
  const timer = setTimeout(() => { if (!done) { done = true; finishSwap(); } }, 220);
  pre.onload = pre.onerror = () => {
    if (!done) {
      done = true;
      clearTimeout(timer);
      finishSwap();
    }
  };
  pre.src = newSrc;
  if (newHoverSrc) {
    const preHover = new Image();
    preHover.src = newHoverSrc;
  }
}

/* toast & cart state */
const cart = [];
const cartBadge = $('#cartBadge');
const toastEl = $('#toast');
let toastTimer;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

function addToCart(item) {
  cart.push(item);
  cartBadge.hidden = false;
  cartBadge.textContent = cart.length;
  cartBadge.classList.remove('bump');
  void cartBadge.offsetWidth;
  cartBadge.classList.add('bump');
  showToast(`Added ${item.n} (${item.color} · ${item.size})`);
}

/* prevent placeholder # jump for shopify links */
document.addEventListener('click', e => {
  const link = e.target.closest('a[data-shop-link]');
  if (!link) return;
  e.preventDefault();
  if (link.id === 'cartBtn') {
    if (!cart.length) {
      showToast('Your cart is empty — pick a color & size on any card!');
    } else {
      const last = cart[cart.length - 1];
      showToast(`Cart: ${cart.length} item${cart.length > 1 ? 's' : ''} (latest: ${last.n} · ${last.color} · ${last.size})`);
    }
  } else if (link.id === 'featureBuy') {
    const color = $('#featurePickers .swatch[aria-pressed="true"]')?.dataset.color || PRODUCTS[0].colors[0].name;
    const size = $('#featurePickers .size-btn[aria-pressed="true"]')?.dataset.size || 'L';
    addToCart({n:PRODUCTS[0].n, color, size, p:PRODUCTS[0].p});
  } else if (!link.closest('.card')) {
    showToast('Shopify store links are set to # preview mode');
  }
});

/* product cards with Color (image-switching) & Size selectors */
const grid = $('#grid');
grid.innerHTML = PRODUCTS.map((p, idx) => {
  const defaultColor = p.colors[0];
  const defaultSize = p.sizes.length > 6 ? p.sizes[0] : (p.sizes[Math.min(1, p.sizes.length - 1)] || p.sizes[0]);
  const sizeControl = p.sizes.length > 6
    ? `<select class="size-select" aria-label="Choose model for ${p.n}">${p.sizes.map(sz => `<option value="${sz}">${sz}</option>`).join('')}</select>`
    : `<div class="sizes" role="group" aria-label="Choose size for ${p.n}">
        ${p.sizes.map(sz => `<button type="button" class="size-btn" aria-pressed="${sz === defaultSize}" data-size="${sz}">${sz}</button>`).join('')}
      </div>`;

  return `
  <article class="card reveal" data-cat="${p.c}" data-idx="${idx}" style="--delay:${(idx % 4) * 55}ms">
    <a class="card-media" href="${url()}" data-shop-link>
      <img class="main-img" src="${img(defaultColor.img)}" alt="${p.n} in ${defaultColor.name}" loading="lazy">
      ${defaultColor.hoverImg ? `<img class="alt" src="${img(defaultColor.hoverImg)}" alt="" loading="lazy">` : ''}
      <span class="card-color-dot"><i style="background:${defaultColor.hex}"></i><span>${defaultColor.name}</span></span>
      <span class="card-cta">Add to cart</span>
    </a>
    <div class="card-info">
      <div class="card-top">
        <h3><a href="${url()}" data-shop-link>${p.n}</a></h3>
        <span class="price">$${p.p.toFixed(2)}</span>
      </div>
      <p class="card-note">${p.note}${p.alt ? ` &middot; <a href="${url()}" data-shop-link>Samsung version</a>` : ''}</p>
      <div class="card-options">
        <div class="opt-group">
          <span class="opt-label">Color: <b data-color-label>${defaultColor.name}</b></span>
          <div class="swatches" role="group" aria-label="Choose color for ${p.n}">
            ${p.colors.map((c, ci) => `
              <button type="button" class="swatch" style="--sw:${c.hex}" title="${c.name}" aria-label="${c.name}" aria-pressed="${ci === 0}" data-color-idx="${ci}" data-color="${c.name}" data-hex="${c.hex}"></button>
            `).join('')}
          </div>
        </div>
        <div class="opt-group">
          <span class="opt-label">${p.sizes.length > 6 ? 'Model' : 'Size'}: <b data-size-label>${defaultSize}</b></span>
          ${sizeControl}
        </div>
        <button type="button" class="card-add">Add &middot; $${p.p.toFixed(2)}</button>
      </div>
    </div>
  </article>`;
}).join('');

grid.addEventListener('click', e => {
  const card = e.target.closest('.card');
  if (!card) return;
  const p = PRODUCTS[Number(card.dataset.idx)];

  const swatch = e.target.closest('.swatch');
  if (swatch) {
    const cObj = p.colors[Number(swatch.dataset.colorIdx)];
    $$('.swatch', card).forEach(s => s.setAttribute('aria-pressed', s === swatch));
    $('[data-color-label]', card).textContent = cObj.name;
    const dot = $('.card-color-dot', card);
    if (dot) {
      $('i', dot).style.background = cObj.hex;
      $('span', dot).textContent = cObj.name;
    }
    const mainImg = $('.card-media .main-img', card);
    const altImg = $('.card-media .alt', card);
    if (cObj.img) {
      mainImg.alt = `${p.n} in ${cObj.name}`;
      swapProductImage(mainImg, img(cObj.img), altImg, cObj.hoverImg ? img(cObj.hoverImg) : '');
    }
    return;
  }

  const sizeBtn = e.target.closest('.size-btn');
  if (sizeBtn) {
    $$('.size-btn', card).forEach(b => b.setAttribute('aria-pressed', b === sizeBtn));
    $('[data-size-label]', card).textContent = sizeBtn.dataset.size;
    return;
  }

  const addTrigger = e.target.closest('.card-add, .card-cta, .card-media, h3 a');
  if (addTrigger) {
    e.preventDefault();
    const color = $('.swatch[aria-pressed="true"]', card)?.dataset.color || p.colors[0].name;
    const selectEl = $('.size-select', card);
    const size = selectEl ? selectEl.value : ($('.size-btn[aria-pressed="true"]', card)?.dataset.size || p.sizes[0]);
    addToCart({n:p.n, color, size, p:p.p});

    const addBtn = $('.card-add', card);
    addBtn.classList.add('added');
    addBtn.textContent = `Added (${color} · ${size}) ✓`;
    clearTimeout(addBtn._t);
    addBtn._t = setTimeout(() => {
      addBtn.classList.remove('added');
      addBtn.innerHTML = `Add &middot; $${p.p.toFixed(2)}`;
    }, 1500);
  }
});

grid.addEventListener('change', e => {
  const selectEl = e.target.closest('.size-select');
  if (!selectEl) return;
  const card = selectEl.closest('.card');
  if (card) $('[data-size-label]', card).textContent = selectEl.value;
});

/* feature hoodie pickers (switches #galleryMain image too!) */
const featurePickers = $('#featurePickers');
const fp = PRODUCTS[0];
featurePickers.innerHTML = `
  <div class="opt-group">
    <span class="opt-label">Color: <b id="featColorName">${fp.colors[0].name}</b></span>
    <div class="swatches">
      ${fp.colors.map((c, ci) => `<button type="button" class="swatch" style="--sw:${c.hex}" title="${c.name}" aria-label="${c.name}" aria-pressed="${ci === 0}" data-color-idx="${ci}" data-color="${c.name}"></button>`).join('')}
    </div>
  </div>
  <div class="opt-group">
    <span class="opt-label">Size: <b id="featSizeName">L</b></span>
    <div class="sizes">
      ${fp.sizes.map(sz => `<button type="button" class="size-btn" aria-pressed="${sz === 'L'}" data-size="${sz}">${sz}</button>`).join('')}
    </div>
  </div>`;

const main = $('#galleryMain');
const thumbs = $('#thumbs');

featurePickers.addEventListener('click', e => {
  const sw = e.target.closest('.swatch');
  if (sw) {
    const cObj = fp.colors[Number(sw.dataset.colorIdx)];
    $$('.swatch', featurePickers).forEach(s => s.setAttribute('aria-pressed', s === sw));
    $('#featColorName').textContent = cObj.name;
    if (cObj?.img) {
      main.classList.add('switching');
      setTimeout(() => {
        main.src = img(cObj.img);
        main.alt = `Embroidered CheapPickle hoodie in ${cObj.name}`;
        main.classList.remove('switching');
      }, 130);
    }
  }
  const sz = e.target.closest('.size-btn');
  if (sz) {
    $$('.size-btn', featurePickers).forEach(b => b.setAttribute('aria-pressed', b === sz));
    $('#featSizeName').textContent = sz.dataset.size;
  }
});

/* filter with animated card pop */
function filter(cat) {
  $$('.tab').forEach(t => t.setAttribute('aria-pressed', t.dataset.f === cat));
  let visibleIndex = 0;
  $$('.card').forEach(c => {
    const show = cat === 'all' || c.dataset.cat === cat;
    c.hidden = !show;
    c.classList.remove('filter-pop');
    if (show) {
      c.classList.add('is-visible');
      c.style.setProperty('--stagger', `${Math.min(visibleIndex * 45, 360)}ms`);
      void c.offsetWidth;
      c.classList.add('filter-pop');
      visibleIndex++;
    }
  });
}
$$('.tab').forEach(t => t.addEventListener('click', () => filter(t.dataset.f)));
$$('[data-jump]').forEach(a => a.addEventListener('click', () => filter(a.dataset.jump)));

/* hoodie gallery with transition */
['hoodie1','hoodie2','hoodie3','hoodie4','hoodie5'].forEach((k, n) => {
  const b = document.createElement('button');
  b.setAttribute('aria-label', 'Hoodie photo ' + (n + 1));
  b.setAttribute('aria-pressed', n === 0);
  b.innerHTML = `<img src="${IMG[k]}" alt="" loading="lazy">`;
  b.onclick = () => {
    if (main.src === IMG[k]) return;
    main.classList.add('switching');
    setTimeout(() => {
      main.src = IMG[k];
      main.classList.remove('switching');
    }, 130);
    $$('button', thumbs).forEach(x => x.setAttribute('aria-pressed', x === b));
  };
  thumbs.appendChild(b);
});

/* draggable stickers */
const board = $('#board');
STICKERS.forEach((s, idx) => {
  const el = document.createElement('div');
  el.className = 'sticker reveal';
  el.style.cssText = `--x:${s.x}%;--y:${s.y / 2 + 6}%;rotate:${s.r}deg;--bob-delay:${idx * 0.7}s;--delay:${idx * 80}ms`;
  el.innerHTML = `<img src="${IMG[s.i]}" alt="${s.n} holographic sticker" draggable="false">
    <a href="${url()}" data-shop-link>${s.n} <b>$7</b></a>`;
  board.appendChild(el);

  let dx, dy;
  el.addEventListener('pointerdown', e => {
    if (e.target.closest('a') || matchMedia('(max-width:680px)').matches) return;
    dx = e.clientX - el.offsetLeft;
    dy = e.clientY - el.offsetTop;
    board.appendChild(el);
    el.setPointerCapture(e.pointerId);
    el.classList.add('drag');
  });
  el.addEventListener('pointermove', e => {
    if (!el.classList.contains('drag')) return;
    const x = Math.max(0, Math.min(e.clientX - dx, board.clientWidth - el.offsetWidth));
    const y = Math.max(0, Math.min(e.clientY - dy, board.clientHeight - el.offsetHeight));
    el.style.left = x + 'px';
    el.style.top = y + 'px';
  });
  ['pointerup','pointercancel'].forEach(ev => el.addEventListener(ev, () => el.classList.remove('drag')));
});

/* Recent YouTube uploads: live RSS updater + modal player */
const ytGrid = $('#ytGrid');
const ytStatus = $('#ytStatus');
const ytModal = $('#ytModal');
const ytFrame = $('#ytFrame');
const ytModalTitle = $('#ytModalTitle');
const ytExternal = $('#ytExternal');

function extractYouTubeId(link = '', guid = '') {
  const m1 = link.match(/(?:v=|\/shorts\/|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  if (m1) return m1[1];
  const m2 = guid.match(/([A-Za-z0-9_-]{11})$/);
  return m2 ? m2[1] : '';
}

function formatDateLabel(pubDate) {
  const d = new Date(pubDate);
  if (Number.isNaN(d.getTime())) return 'Recent upload';
  const days = Math.floor((Date.now() - d.getTime()) / 86400000);
  if (days <= 0) return 'Uploaded today';
  if (days === 1) return '1 day ago';
  if (days < 14) return `${days} days ago`;
  return d.toLocaleDateString('en-US', {month:'short', day:'numeric', year:'numeric'});
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}

function renderYouTubeCards(items) {
  ytGrid.innerHTML = items.map((v, i) => `
    <a class="yt reveal is-visible" href="${escapeHtml(v.url)}" data-yt-id="${escapeHtml(v.id)}" data-yt-title="${escapeHtml(v.title)}" style="--delay:${i * 90}ms" target="_blank" rel="noopener">
      <span class="thumb">
        <img src="https://i.ytimg.com/vi/${escapeHtml(v.id)}/mqdefault.jpg" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${escapeHtml(v.id)}/hqdefault.jpg'" alt="${escapeHtml(v.title)}" loading="lazy">
        <span class="yt-badge">${escapeHtml(v.badge)}</span>
        <span class="play" aria-hidden="true"></span>
      </span>
      <span class="yt-body">
        <strong>${escapeHtml(v.title)}</strong>
        <span class="yt-meta"><span>${escapeHtml(v.meta)}</span><span>Watch &rarr;</span></span>
      </span>
    </a>`).join('');
}

async function loadLatestYouTube() {
  const rssUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${YT_CHANNEL_ID}`;
  const endpoint = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 4500);
  try {
    const res = await fetch(endpoint, {signal: ctrl.signal});
    if (!res.ok) throw new Error('Feed error');
    const data = await res.json();
    if (data.status !== 'ok' || !Array.isArray(data.items) || !data.items.length) throw new Error('Empty feed');
    const latest = data.items.slice(0, 3).map(item => {
      const id = extractYouTubeId(item.link, item.guid);
      const isShort = /\/shorts\//i.test(item.link || '');
      return {
        id,
        title: item.title || 'CheapPickle Upload',
        url: item.link || `https://www.youtube.com/watch?v=${id}`,
        badge: isShort ? 'Short' : 'New Video',
        meta: formatDateLabel(item.pubDate)
      };
    }).filter(v => v.id);
    if (latest.length) {
      renderYouTubeCards(latest);
      if (ytStatus) ytStatus.textContent = 'Synced live from @CheapPickle';
    }
  } catch {
    /* keep instant fallback cards cleanly */
  } finally {
    clearTimeout(timer);
  }
}

ytGrid.addEventListener('click', e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  const card = e.target.closest('.yt[data-yt-id]');
  if (!card) return;
  e.preventDefault();
  const id = card.dataset.ytId;
  ytModalTitle.textContent = card.dataset.ytTitle || 'CheapPickle Video';
  ytExternal.href = card.href;
  ytFrame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
  ytModal.hidden = false;
  document.body.style.overflow = 'hidden';
});

function closeYouTubeModal() {
  ytModal.hidden = true;
  ytFrame.src = '';
  document.body.style.overflow = '';
}
ytModal.addEventListener('click', e => {
  if (e.target.closest('[data-close-modal]')) closeYouTubeModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !ytModal.hidden) closeYouTubeModal();
});

loadLatestYouTube();

/* scroll reveal & header state */
const siteHeader = $('#siteHeader');
window.addEventListener('scroll', () => {
  siteHeader.classList.toggle('scrolled', window.scrollY > 12);
}, {passive:true});

const revealEls = $$('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, {threshold:0.08, rootMargin:'0px 0px -30px 0px'});
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('is-visible'));
}

/* mobile menu */
const menu = $('#menuBtn'), nav = $('#nav');
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
});
nav.addEventListener('click', e => {
  if (e.target.tagName === 'A') { nav.classList.remove('open'); menu.setAttribute('aria-expanded', false); }
});
