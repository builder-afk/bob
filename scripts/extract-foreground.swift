import Foundation
import Vision
import CoreImage
import AppKit

let fileManager = FileManager.default
let woodDir = "assets/raw/wood"
let outDir = "assets/raw/extracted_vision_raw"

try? fileManager.createDirectory(atPath: outDir, withIntermediateDirectories: true, attributes: nil)

let items = try fileManager.contentsOfDirectory(atPath: woodDir).sorted()

for file in items {
    guard file.hasSuffix(".jpeg") || file.hasSuffix(".jpg") || file.hasSuffix(".png") else { continue }
    let inputPath = (woodDir as NSString).appendingPathComponent(file)
    let url = URL(fileURLWithPath: inputPath)
    guard let ciImage = CIImage(contentsOf: url) else {
        print("Failed to load \(file)")
        continue
    }

    let handler = VNImageRequestHandler(ciImage: ciImage, options: [:])
    let request = VNGenerateForegroundInstanceMaskRequest()

    do {
        try handler.perform([request])
        guard let result = request.results?.first else {
            print("No foreground in \(file)")
            continue
        }

        let mattedBuffer = try result.generateMaskedImage(ofInstances: result.allInstances, from: handler, croppedToInstancesExtent: true)
        let mattedCI = CIImage(cvPixelBuffer: mattedBuffer)
        let context = CIContext()
        guard let cgImage = context.createCGImage(mattedCI, from: mattedCI.extent) else {
            print("Failed CGImage for \(file)")
            continue
        }

        let baseName = (file as NSString).deletingPathExtension
        let outName = "\(baseName).png"
        let outPath = (outDir as NSString).appendingPathComponent(outName)

        let rep = NSBitmapImageRep(cgImage: cgImage)
        guard let pngData = rep.representation(using: .png, properties: [:]) else { continue }
        try pngData.write(to: URL(fileURLWithPath: outPath))
        print("Processed \(file) -> \(outName) (\(cgImage.width)x\(cgImage.height)) [instances: \(result.allInstances.count)]")
    } catch {
        print("Error on \(file): \(error)")
    }
}
print("Done batch extraction.")
