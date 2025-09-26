  /*
        一、土地增值税测算模块
        。土地增值税测算模块中的逻辑如下所示。

        输入：
        帐面价值（万元）、{评估价值、面积}（用于测算成本单价，万元、平方米，需要转换亩）
        。地方税收（用于反推测算评估单价）
        选择：
        增值税税率(0,3,5,9) %
        公式如下。
        增值税：评估价值/(1+适用税率) *适用税率;
        印花税：评估价值*0.05%
        城建税：增值税*0.07
        教育费及附加：评估价值*0.05
        买房印花税：评估价值*0.05%
        买房契税：（评估价值-增值税）*0.04
        可扣除项：账面价值+印花税+城建税+教育费及附加
        评估单价=评估价值/亩，地方税收 和 评估价值只能填一个
        增值额：评估价值-可扣除项-增值税
        土地增值税：
        （1）增值额 < 可扣除项 * 0.5：土地增值税=增值额*0.3
        （2）增值额 < 可扣除项：土地增值税=增值额*0.4-可扣除项*0.05
        （3）增值额 < 可扣除项 * 2：土地增值税=增值额*0.5-可扣除项*0.15
        （4）增值额 >= 可扣除项 * 2，土地增值税=增值额*0.6-可扣除项*0.35
        税收合计：增值税+土地增值税+印花税+城建税+教育费及附加+买房印花税+买房契税
        地方税收=增值税*0.5+土地增值税+印花税+城建税+买方印花税+买方契税
        上划成本=增值税*0.625
            * */

            //传入的参数需要判断非0，非空，为数字
            function getPgjzByDfss(dfss, sysl, zmjz) {
                //需要反推
                //固定公式 N = J/(1+sysl) * sysl

                //地方税收=增值税*0.5+印花税+城建税+买方印花税+买方契税+土地增值税
                //未减土增公式：N * 0.53 = dfss - J * 0.041
                //可扣除 ： zmjz + J * 0.0005 + N * 0.12
                //增值额 ： J - zmjz - J * 0.0005 - N * 1.12


                //土增第1种情况 增值额 < 可扣除项 * 0.5
                //N * 0.194 = dfss + zmjz * 0.3 - J * 0.34085
                //第一种情况最终公式：
                var pgjz_one = (dfss + zmjz * 0.3) * (1 + sysl) / (0.34085 * (1 + sysl) + 0.194 * sysl);
                var N = pgjz_one / (1 + sysl) * sysl;
                var zze = pgjz_one - zmjz - pgjz_one * 0.0005 - N * 1.12;
                var kkc = zmjz + pgjz_one * 0.0005 + N * 0.12;
                if (zze < kkc * 0.5) {
                    return ((pgjz_one * 1).toFixed(2)) * 1;
                }


                //土增第2种情况 增值额 < 可扣除项
                //N * 0.076 = dfss + zmjz * 0.45 - J * 0.440775
                //第二种情况最终公式：
                pgjz_one = (dfss + zmjz * 0.45) * (1 + sysl) / (0.440775 * (1 + sysl) + 0.076 * sysl);
                N = pgjz_one / (1 + sysl) * sysl;
                zze = pgjz_one - zmjz - pgjz_one * 0.0005 - N * 1.12;
                kkc = zmjz + pgjz_one * 0.0005 + N * 0.12;
                if (zze < kkc) {
                    return ((pgjz_one * 1).toFixed(2)) * 1;
                }

                //土增第3种情况 增值额 < 可扣除项 * 2
                //N * 0.452 = dfss + zmjz * 0.65 - J * 0.540675
                //第三种情况最终公式：
                pgjz_one = (dfss + zmjz * 0.65) * (1 + sysl) / (0.540675 * (1 + sysl) + 0.452 * sysl);
                N = pgjz_one / (1 + sysl) * sysl;
                zze = pgjz_one - zmjz - pgjz_one * 0.0005 - N * 1.12;
                kkc = zmjz + pgjz_one * 0.0005 + N * 0.12;
                if (zze < kkc * 2) {
                    return ((pgjz_one * 1).toFixed(2)) * 1;
                }

                //土增第4种情况 增值额 >= 可扣除项 * 2
                //N * 0.416 = dfss + zmjz * 0.95 - J * 0.637825
                //第四种情况最终公式：
                pgjz_one = (dfss + zmjz * 0.95) * (1 + sysl) / (0.637825 * (1 + sysl) + 0.416 * sysl);
                N = pgjz_one / (1 + sysl) * sysl;
                zze = pgjz_one - zmjz - pgjz_one * 0.0005 - N * 1.12;
                kkc = zmjz + pgjz_one * 0.0005 + N * 0.12;
                if (zze >= kkc * 2) {
                    return ((pgjz_one * 1).toFixed(2)) * 1;
                }
            }

            //增值税 = 评估价值/(1+适用税率) *适用税率
            function tdzzs_calculate_zzs(pgjz, sysl) {
                var result = pgjz / (1 + sysl) * sysl;
                return ((result * 1).toFixed(2)) * 1;
            }

            //印花税 = 评估价值 * 0.0005
            function tdzzs_calculate_yhs(pgjz) {
                var result = pgjz * 0.0005;
                return ((result * 1).toFixed(2)) * 1;
            }

            //城建税 = 增值税 * 0.07
            function tdzzs_calculate_cjs(pgjz, sysl) {
                var result = tdzzs_calculate_zzs(pgjz, sysl) * 0.07;
                return ((result * 1).toFixed(2)) * 1;
            }

            //教育费附加 = 增值税 * 0.05
            function tdzzs_calculate_jyffj(pgjz, sysl) {
                var result = tdzzs_calculate_zzs(pgjz, sysl) * 0.05;
                return ((result * 1).toFixed(2)) * 1;
            }

            //买方印花税 = 印花税
            function tdzzs_calculate_mfyhs(pgjz) {
                var result = tdzzs_calculate_yhs(pgjz);
                return ((result * 1).toFixed(2)) * 1;
            }

            //买方契税 = （评估价值-增值税）* 0.04
            function tdzzs_calculate_mfqs(pgjz, sysl) {
                var result = (pgjz - tdzzs_calculate_zzs(pgjz, sysl)) * 0.04;
                return ((result * 1).toFixed(2)) * 1;
            }

            //可扣除项 = 账面价值 + 印花税 + 城建税 + 教育费及附加
            function tdzzs_calculate_kkcx(zmjz, pgjz, sysl) {
                var result = zmjz
                    + tdzzs_calculate_yhs(pgjz)
                    + tdzzs_calculate_cjs(pgjz, sysl)
                    + tdzzs_calculate_jyffj(pgjz, sysl);
                return ((result * 1).toFixed(2)) * 1;
            }

            //评估单价 = 评估价值 / 亩
            function tdzzs_calculate_pgdj(pgjz, mj) {
                //换算亩
                var result = pgjz / (mj * 0.0015);
                return ((result * 1).toFixed(2)) * 1;
            }

            //增值额 = 评估价值-可扣除项-增值税
            function tdzzs_calculate_zze(zmjz, pgjz, sysl) {
                var result = pgjz - tdzzs_calculate_kkcx(zmjz, pgjz, sysl) - tdzzs_calculate_zzs(pgjz, sysl);
                return ((result * 1).toFixed(2)) * 1;
            }

            /*土地增值税：
        （1）增值额 < 可扣除项 * 0.5：土地增值税=增值额*0.3
        （2）增值额 < 可扣除项：土地增值税=增值额*0.4-可扣除项*0.05
        （3）增值额 < 可扣除项 * 2：土地增值税=增值额*0.5-可扣除项*0.15
        （4）增值额 >= 可扣除项 * 2，土地增值税=增值额*0.6-可扣除项*0.35*/
            function tdzzs_calculate_tdzzs(zmjz, pgjz, sysl) {
                var result = 0;
                if (tdzzs_calculate_zze(zmjz, pgjz, sysl) < tdzzs_calculate_kkcx(zmjz, pgjz, sysl) * 0.5) {
                    result = tdzzs_calculate_zze(zmjz, pgjz, sysl) * 0.3;
                } else if (tdzzs_calculate_zze(zmjz, pgjz, sysl) < tdzzs_calculate_kkcx(zmjz, pgjz, sysl)) {
                    result = tdzzs_calculate_zze(zmjz, pgjz, sysl) * 0.4
                        - tdzzs_calculate_kkcx(zmjz, pgjz, sysl) * 0.05;
                } else if (tdzzs_calculate_zze(zmjz, pgjz, sysl) < tdzzs_calculate_kkcx(zmjz, pgjz, sysl) * 2) {
                    result = tdzzs_calculate_zze(zmjz, pgjz, sysl) * 0.5
                        - tdzzs_calculate_kkcx(zmjz, pgjz, sysl) * 0.15;
                } else {
                    result = tdzzs_calculate_zze(zmjz, pgjz, sysl) * 0.6
                        - tdzzs_calculate_kkcx(zmjz, pgjz, sysl) * 0.35;
                }
                return ((result * 1).toFixed(2)) * 1;
            }

            //税收合计=增值税+土地增值税+印花税+城建税+教育费及附加+买房印花税+买房契税
            function tdzzs_calculate_sshj(zmjz, pgjz, sysl) {
                var result = tdzzs_calculate_zzs(pgjz, sysl)
                    + tdzzs_calculate_tdzzs(zmjz, pgjz, sysl)
                    + tdzzs_calculate_yhs(pgjz)
                    + tdzzs_calculate_cjs(pgjz, sysl)
                    + tdzzs_calculate_jyffj(pgjz, sysl)
                    + tdzzs_calculate_mfyhs(pgjz)
                    + tdzzs_calculate_mfqs(pgjz, sysl);
                return ((result * 1).toFixed(2)) * 1;
            }

            //地方税收=增值税*0.5+土地增值税+印花税+城建税+买方印花税+买方契税
            function tdzzs_calculate_dfss(zmjz, pgjz, sysl) {
                var result = tdzzs_calculate_zzs(pgjz, sysl) * 0.5
                    + tdzzs_calculate_tdzzs(zmjz, pgjz, sysl)
                    + tdzzs_calculate_yhs(pgjz)
                    + tdzzs_calculate_cjs(pgjz, sysl)
                    + tdzzs_calculate_mfyhs(pgjz)
                    + tdzzs_calculate_mfqs(pgjz, sysl);
                return ((result * 1).toFixed(2)) * 1;
            }

            //上划成本=增值税*0.625
            function tdzzs_calculate_shcb(pgjz, sysl) {
                var result = tdzzs_calculate_zzs(pgjz, sysl) * 0.625;
                return ((result * 1).toFixed(2)) * 1;
            }


            /*
            *二、花炮外销企业测算模块
        需求描述：根据输入的销售额（万元）计算各个花炮外销的金额。
        增值税：销售额*13%
        消费税：销售额*15%
        城建税：销售额*5%
        教育费附加：销售额*3%
        地方教育费附加：销售额*2%
        印花税：销售额*0.3/1000
        企业所得税：销售额*20%
            * */
            function hpwx_calculate_zzs(xse) {
                var result = xse * 0.13;
                return ((result * 1).toFixed(2)) * 1;
            }

            function hpwx_calculate_xfs(xse) {
                var result = xse * 0.15;
                return ((result * 1).toFixed(2)) * 1;
            }

            function hpwx_calculate_cjs(xse) {
                var result = xse * 0.05;
                return ((result * 1).toFixed(2)) * 1;
            }

            function hpwx_calculate_jyffj(xse) {
                var result = xse * 0.03;
                return ((result * 1).toFixed(2)) * 1;
            }

            function hpwx_calculate_dfjyffj(xse) {
                var result = xse * 0.02;
                return ((result * 1).toFixed(2)) * 1;
            }

            function hpwx_calculate_yhs(xse) {
                var result = hpwx_calculate_jyffj(xse) / 1000;
                return ((result * 1).toFixed(2)) * 1;
            }

            function hpwx_calculate_qysds(xse) {
                var result = xse * 0.2;
                return ((result * 1).toFixed(2)) * 1;
            }


            /*
            *三、花炮内销企业测算模块
        需求描述：根据输入的销售额计算各个花炮内销的金额，各个税种的金额按照生产销售模式的不同进行区分计算。
        输入：
        车次（辆）
        详细税种的计算方式如下所示。
        （1）生产销售模式为纯生产企业的计算方式
          增值税：车次数量 * 800
        消费税：车次数量 * 1500
        城建税：车次数量 * 57.5
        教育费附加：车次数量 * 34.5
        地方教育费附加：车次数量*23
        印花税：车次数量*2.25
        企业所得税：车次数量*50
        环保税：车次数量*500
        地方收入=增值税*0.5+城建税+教育费附加+地方教育附加+印花税+环保税+企业所得税*0.4
        地方财力=增值税*0.375+城建税+企业所得税*0.28+教育费附加+环保税*0.7+印花税+地方教育费附加
        （2）生产销售模式为生产企业的计算方式
        增值税：车次数量*195
        消费税：车次数量*750
        城建税：车次数量*23.63
        教育费附加：车次数量*14.18
        地方教育费附加：车次数量*9.45
        印花税：车次数量*1.125
        企业所得税：车次数量*25
        环保税：车次数量*500
        地方收入，地方财力同上，没有的税种，不计算即可
        （3）生产销售模式为批发公司的计算方式
        增值税：车次数量*1300
        城建税：车次数量*32.5
        教育费附加：车次数量*19.5
        地方教育费附加：车次数量*13
        印花税：车次数量*3.15
        企业所得税：车次数量*75
        地方收入，地方财力同上，没有的税种，不计算即可
            * */
            function hpnx_calculate_zzs_csc(cc) {
                var result = cc * 800;
                return ((result * 1).toFixed(2)) * 1;
            }

            function hpnx_calculate_xfs_csc(cc) {
                var result = cc * 1500;
                return ((result * 1).toFixed(2)) * 1;
            }

            function hpnx_calculate_cjs_csc(cc) {
                var result = cc * 57.5;
                return ((result * 1).toFixed(2)) * 1;
            }

            function hpnx_calculate_jyffj_csc(cc) {
                var result = cc * 34.5;
                return ((result * 1).toFixed(2)) * 1;
            }

            function hpnx_calculate_dfjyffj_csc(cc) {
                var result = cc * 23;
                return ((result * 1).toFixed(2)) * 1;
            }

            function hpnx_calculate_yhs_csc(cc) {
                var result = cc * 2.25;
                return ((result * 1).toFixed(2)) * 1;
            }

            function hpnx_calculate_qysds_csc(cc) {
                var result = cc * 50;
                return ((result * 1).toFixed(2)) * 1;
            }

            function hpnx_calculate_hbs_csc(cc) {
                var result = cc * 500;
                return ((result * 1).toFixed(2)) * 1;
            }

            //地方收入=增值税*0.5+城建税+教育费附加+地方教育附加+印花税+环保税+企业所得税*0.4
            function hpnx_calculate_dfsr_csc(cc) {
                var result = hpnx_calculate_zzs_csc(cc) * 0.5
                    + hpnx_calculate_cjs_csc(cc)
                    + hpnx_calculate_jyffj_csc(cc)
                    + hpnx_calculate_dfjyffj_csc(cc)
                    + hpnx_calculate_yhs_csc(cc)
                    + hpnx_calculate_hbs_csc(cc)
                    + hpnx_calculate_qysds_csc(cc) * 0.4;
                return ((result * 1).toFixed(2)) * 1;
            }

            //地方财力=增值税*0.375+城建税+教育费附加+地方教育费附加+印花税+环保税*0.7+企业所得税*0.28
            function hpnx_calculate_dfcl_csc(cc) {
                var result = hpnx_calculate_zzs_csc(cc) * 0.375
                    + hpnx_calculate_cjs_csc(cc)
                    + hpnx_calculate_jyffj_csc(cc)
                    + hpnx_calculate_dfjyffj_csc(cc)
                    + hpnx_calculate_yhs_csc(cc)
                    + hpnx_calculate_hbs_csc(cc) * 0.7
                    + hpnx_calculate_qysds_csc(cc) * 0.28;
                return ((result * 1).toFixed(2)) * 1;
            }


            function hpnx_calculate_zzs_qy(cc) {
                var result = cc * 195;
                return ((result * 1).toFixed(2)) * 1;
            }

            function hpnx_calculate_xfs_qy(cc) {
                var result = cc * 750;
                return ((result * 1).toFixed(2)) * 1;
            }

            function hpnx_calculate_cjs_qy(cc) {
                var result = cc * 23.63;
                return ((result * 1).toFixed(2)) * 1;
            }

            function hpnx_calculate_jyffj_qy(cc) {
                var result = cc * 23.63;
                return ((result * 1).toFixed(2)) * 1;
            }

            function hpnx_calculate_dfjyffj_qy(cc) {
                var result = cc * 9.45;
                return ((result * 1).toFixed(2)) * 1;
            }

            function hpnx_calculate_yhs_qy(cc) {
                var result = cc * 1.125;
                return ((result * 1).toFixed(2)) * 1;
            }

            function hpnx_calculate_qysds_qy(cc) {
                var result = cc * 25;
                return ((result * 1).toFixed(2)) * 1;
            }

            function hpnx_calculate_hbs_qy(cc) {
                var result = cc * 500;
                return ((result * 1).toFixed(2)) * 1;
            }

            //地方收入=增值税*0.5+城建税+教育费附加+地方教育附加+印花税+环保税+企业所得税*0.4
            function hpnx_calculate_dfsr_qy(cc) {
                var result = hpnx_calculate_zzs_qy(cc) * 0.5
                    + hpnx_calculate_cjs_qy(cc)
                    + hpnx_calculate_jyffj_qy(cc)
                    + hpnx_calculate_dfjyffj_qy(cc)
                    + hpnx_calculate_yhs_qy(cc)
                    + hpnx_calculate_hbs_qy(cc)
                    + hpnx_calculate_qysds_qy(cc) * 0.4;
                return ((result * 1).toFixed(2)) * 1;
            }

            //地方财力=增值税*0.375+城建税+教育费附加+地方教育费附加+印花税+环保税*0.7+企业所得税*0.28
            function hpnx_calculate_dfcl_qy(cc) {
                var result = hpnx_calculate_zzs_qy(cc) * 0.375
                    + hpnx_calculate_cjs_qy(cc)
                    + hpnx_calculate_jyffj_qy(cc)
                    + hpnx_calculate_dfjyffj_qy(cc)
                    + hpnx_calculate_yhs_qy(cc)
                    + hpnx_calculate_hbs_qy(cc) * 0.7
                    + hpnx_calculate_qysds_qy(cc) * 0.28;
                return ((result * 1).toFixed(2)) * 1;
            }


            function hpnx_calculate_zzs_pfgs(cc) {
                var result = cc * 1300;
                return ((result * 1).toFixed(2)) * 1;
            }

            function hpnx_calculate_cjs_pfgs(cc) {
                var result = cc * 32.5;
                return ((result * 1).toFixed(2)) * 1;
            }

            function hpnx_calculate_jyffj_pfgs(cc) {
                var result = cc * 19.5;
                return ((result * 1).toFixed(2)) * 1;
            }

            function hpnx_calculate_dfjyffj_pfgs(cc) {
                var result = cc * 13;
                return ((result * 1).toFixed(2)) * 1;
            }

            function hpnx_calculate_yhs_pfgs(cc) {
                var result = cc * 3.15;
                return ((result * 1).toFixed(2)) * 1;
            }

            function hpnx_calculate_qysds_pfgs(cc) {
                var result = cc * 3.15;
                return ((result * 1).toFixed(2)) * 1;
            }

            //地方收入=增值税*0.5+城建税+教育费附加+地方教育附加+印花税+环保税+企业所得税*0.4
            function hpnx_calculate_dfsr_pfgs(cc) {
                var result = hpnx_calculate_zzs_pfgs(cc) * 0.5
                    + hpnx_calculate_cjs_pfgs(cc)
                    + hpnx_calculate_jyffj_pfgs(cc)
                    + hpnx_calculate_dfjyffj_pfgs(cc)
                    + hpnx_calculate_yhs_pfgs(cc)
                    + hpnx_calculate_qysds_pfgs(cc) * 0.4;
                return ((result * 1).toFixed(2)) * 1;
            }

            //地方财力=增值税*0.375+城建税+教育费附加+地方教育费附加+印花税+环保税*0.7+企业所得税*0.28
            function hpnx_calculate_dfcl_pfgs(cc) {
                var result = hpnx_calculate_zzs_pfgs(cc) * 0.375
                    + hpnx_calculate_cjs_pfgs(cc)
                    + hpnx_calculate_jyffj_pfgs(cc)
                    + hpnx_calculate_dfjyffj_pfgs(cc)
                    + hpnx_calculate_yhs_pfgs(cc)
                    + hpnx_calculate_qysds_pfgs(cc) * 0.28;
                return ((result * 1).toFixed(2)) * 1;
            }