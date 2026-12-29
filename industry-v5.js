// V5.0 • 每个主题含一个术语及四个现场表达。@ 替换为主题。
window.industryV5 = [
['电气元器件',40,
'circuit breaker断路器|contactor接触器|thermal relay热继电器|control relay控制继电器|solid state relay固态继电器|safety relay安全继电器|fuse熔断器|fuse holder熔断器座|power supply电源|transformer变压器|terminal block接线端子排|ground bar接地排|bus bar母排|surge protector浪涌保护器|line filter电源滤波器|selector switch选择开关|push button按钮|emergency stop button急停按钮|indicator light指示灯|tower light信号塔灯|buzzer蜂鸣器|limit switch限位开关|proximity sensor接近传感器|photoelectric sensor光电传感器|pressure switch压力开关|temperature sensor温度传感器|rotary encoder旋转编码器|load cell称重传感器|current transformer电流互感器|cooling fan冷却风扇|capacitor电容器|resistor电阻器|diode二极管|rectifier整流器|isolation switch隔离开关|power meter电力仪表|control panel控制面板|junction box接线盒|relay socket继电器底座|signal converter信号转换器',
'Where is the @ mounted?@安装在哪里？|Check the part number on the @.核对@上的料号。|We need a spare @.我们需要一个备用的@。|Is the @ shown on this drawing?这张图上标出了@吗？'],
['PLC 编程与调试',30,
'input signal输入信号|output signal输出信号|start command启动命令|stop command停止命令|reset request复位请求|fault flag故障标志|status word状态字|control word控制字|step number步号|timer value定时器数值|counter value计数器数值|scan time扫描时间|task priority任务优先级|data type数据类型|array index数组下标|memory address存储地址|register value寄存器值|analog input模拟量输入|digital output数字量输出|filter time滤波时间|interlock condition互锁条件|transition condition转步条件|sequence state步序状态|mode selection模式选择|recipe number配方号|alarm bit报警位|watchdog limit看门狗限值|initial value初始值|return code返回码|program version程序版本',
'Please verify the @.请核实@。|Where can I see the @?在哪里能看到@？|The @ has changed.@发生了变化。|Compare the @ with the reference.将@与参考值进行比较。'],
['伺服与运动控制',30,
'target position目标位置|actual position实际位置|home offset原点偏移|following error跟随误差|position error位置偏差|speed limit速度上限|torque limit转矩上限|acceleration time加速时间|deceleration time减速时间|jerk limit加加速度上限|gear ratio齿轮比|cam profile凸轮曲线|master position主轴位置|slave position从轴位置|phase offset相位偏移|travel range行程范围|home position原点位置|settling time稳定时间|position tolerance位置公差|encoder resolution编码器分辨率|feedback value反馈值|synchronization error同步误差|peak torque峰值转矩|rated torque额定转矩|load ratio负载率|speed command速度指令|axis number轴号|motion profile运动曲线|stop position停止位置|cycle time周期时间',
'What is the @?@是什么？|Record the @ during the test.记录测试期间的@。|Is the @ correct for this axis?该轴的@正确吗？|The report shows the @.报告中列出了@。'],
['变频器与电机',20,
'output frequency输出频率|base frequency基准频率|carrier frequency载波频率|rated current额定电流|motor voltage电机电压|motor speed电机转速|motor temperature电机温度|bus voltage母线电压|output current输出电流|starting torque启动转矩|power factor功率因数|rated power额定功率|current limit电流上限|ramp time斜坡时间|motor rating电机额定参数|braking time制动时间|speed reference速度给定|minimum frequency最低频率|maximum frequency最高频率|rotation direction旋转方向',
'Can you confirm the @?能确认一下@吗？|The display shows the @.显示屏上显示了@。|Write down the @.记下@。|Does the @ match the specification?@符合规格吗？'],
['气动与机械结构',20,
'air cylinder气缸|solenoid valve电磁阀|vacuum generator真空发生器|suction cup吸盘|pressure regulator调压阀|air filter空气过滤器|air hose气管|check valve单向阀|flow control valve流量控制阀|pressure gauge压力表|conveyor belt输送带|timing belt同步带|drive shaft传动轴|guide rail导轨|linear bearing直线轴承|coupling联轴器|gearbox齿轮箱|roller滚筒|gripper夹爪|mounting bracket安装支架',
'Is the @ in place?@装到位了吗？|The @ needs inspection.@需要检查。|Show me the @ on the assembly drawing.请在装配图上指出@。|We replaced the @ yesterday.我们昨天更换了@。'],
['工业通信',20,
'network address网络地址|subnet mask子网掩码|default gateway默认网关|device name设备名称|station number站号|port number端口号|baud rate波特率|parity setting奇偶校验设置|response time响应时间|packet count数据包数量|error count错误计数|connection status连接状态|register address寄存器地址|function code功能码|byte order字节序|polling interval轮询间隔|timeout value超时值|node address节点地址|link speed链路速率|protocol version协议版本',
'What is the current @?当前的@是什么？|Check the @ on both devices.检查两台设备的@。|The log includes the @.日志里包含@。|Please send me the @.请把@发给我。'],
['设备报警与故障排查',40,
'motor overload电机过载|drive fault驱动器故障|encoder fault编码器故障|feedback loss反馈丢失|position deviation位置偏差|communication failure通信故障|connection timeout连接超时|network fault网络故障|address conflict地址冲突|power failure电源故障|phase loss缺相|phase imbalance相位不平衡|short circuit短路|ground fault接地故障|voltage drop电压下降|current spike电流尖峰|temperature rise温升|cooling failure冷却故障|air leak漏气|pressure drop压力下降|vacuum loss真空丢失|cylinder timeout气缸超时|sensor failure传感器故障|signal loss信号丢失|material shortage缺料|paper jam卡纸|belt slip皮带打滑|mechanical jam机械卡滞|alignment error对中误差|homing failure回原点失败|tracking error跟踪误差|speed deviation速度偏差|brake fault制动器故障|guard fault防护装置故障|safety circuit fault安全回路故障|program error程序错误|memory fault存储器故障|recipe mismatch配方不匹配|sequence timeout步序超时|synchronization failure同步失败',
'When did the @ first occur?@最早是什么时候出现的？|We are investigating the @.我们正在排查@。|Did the @ happen again?@又出现了吗？|What caused the @?是什么引起了@？'],
['设备安装与接线',20,
'power cable动力电缆|signal cable信号电缆|ground wire接地线|neutral wire中性线|cable shield电缆屏蔽层|cable tray电缆桥架|wire duct线槽|cable gland电缆密封接头|terminal strip端子排|wire label线号标识|connector插接件|motor cable电机电缆|encoder cable编码器电缆|network cable网线|control cabinet控制柜|mounting plate安装板|ground terminal接地端子|wiring harness线束|sensor cable传感器电缆|power connector电源接头',
'Where does the @ go?@装在哪里？|Is the @ clearly marked?@标识清楚吗？|The @ is missing from the drawing.图上漏掉了@。|Please take a picture of the @.请拍一张@的照片。'],
['客户沟通与技术支持',40,
'delivery date交货日期|installation schedule安装计划|service request服务请求|support ticket支持工单|fault report故障报告|alarm history报警历史|event log事件日志|screen recording屏幕录像|machine model设备型号|serial number序列号|software version软件版本|firmware version固件版本|parameter list参数清单|backup file备份文件|project file项目文件|electrical drawing电气图纸|wiring diagram接线图|parts list零件清单|replacement plan更换方案|shipping address收货地址|tracking number物流单号|purchase order采购订单|quotation报价单|warranty period保修期|service contract服务合同|maintenance schedule维护计划|production schedule生产计划|product size产品尺寸|package weight包装重量|packing pattern包装排列方式|line speed产线速度|production target生产目标|sample quantity样品数量|test result测试结果|customer feedback客户反馈|meeting time会议时间|site address现场地址|contact number联系电话|travel plan出差计划|repair estimate维修报价',
'Could you send me the @?能把@发给我吗？|Let me check the @ first.我先核对一下@。|We still need the @.我们还需要@。|Have you received the @?您收到@了吗？'],
['设备验收与培训',20,
'acceptance checklist验收清单|test procedure测试流程|test report测试报告|inspection record检查记录|training plan培训计划|operator manual操作手册|maintenance guide维护指南|safety checklist安全检查表|production record生产记录|quality standard质量标准|inspection plan检验计划|handover document交接文件|calibration record校准记录|training record培训记录|issue list问题清单|action plan行动计划|acceptance report验收报告|performance report性能报告|test schedule测试计划|final report最终报告',
'Please review the @.请审核@。|Who prepared the @?谁编制了@？|We updated the @ yesterday.我们昨天更新了@。|Is the @ ready for review?@准备好送审了吗？']
].map(([name,count,terms,frames],group)=>{
 const split=s=>s.split(/(?=[\u4e00-\u9fff])/u,1)[0];
 const rows=[];
 for(const item of terms.split('|')){
   const term=split(item),zh=item.slice(term.length);
   for(const frame of ['@中',...frames.split('|')]){
     let en=frame==='@中'?'@':frame.match(/^.*?[.?]/)[0],cn=frame.slice(en.length);
     rows.push({term,zh,en:en.replace('@',term),cn:frame==='@中'?zh:cn.replace('@',zh).trim(),id:group+'-'+rows.length})
   }
 }
 if(rows.length!==count*5)throw Error(name);
 return {name,rows}
});
