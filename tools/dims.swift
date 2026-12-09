import Foundation; import ImageIO
var out:[String]=[]
for l in try! String(contentsOfFile:CommandLine.arguments[1]).split(separator:"\n") {
 let u=URL(fileURLWithPath:"media/\(l).jpg")
 guard let s=CGImageSourceCreateWithURL(u as CFURL,nil), let pr=CGImageSourceCopyPropertiesAtIndex(s,0,nil) as? [String:Any], var w=pr["PixelWidth"] as? Int, var h=pr["PixelHeight"] as? Int else {continue}
 if let o=pr["Orientation"] as? Int, o>=5 { swap(&w,&h) }
 out.append("\"\(l)\":\(String(format:"%.3f",Double(w)/Double(h)))") }
print("/* shapes (width ÷ height) of gallery photos, so the photo strip can lay out before the photos arrive. Rebuild with tools when galleries change. */\nwindow.DIMS={"+out.joined(separator:",")+"};")
