<?php

declare(strict_types=1);

namespace App\Compatibility;

use WebLoader\Compiler;

class CssLoader extends \WebLoader\Nette\CssLoader
{
	public function __construct(Compiler $compiler, $tempPath)
	{
		// Nette 3 component bases no longer define a constructor.
		$this->setCompiler($compiler);
		$this->setTempPath($tempPath);
	}
}
